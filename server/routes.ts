import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { makeDnaId } from "./utils/dna";
import { auditMiddleware } from "./utils/audit";
import { z } from "zod";
import { insertPropertySchema, insertDocumentSchema, insertPolicySchema, insertVendorSchema, insertMaintenanceItemSchema } from "@shared/schema";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { ObjectStorageService } from "./objectStorage";
import OpenAI from "openai";

// JWT secret
const JWT_SECRET = process.env.JWT_SECRET || "development-secret-change-in-production";

// OpenAI client - the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_KEY || "development-key"
});

// Middleware to extract org context and set session
const orgContextMiddleware = async (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    req.userId = decoded.userId;
    req.orgId = decoded.orgId;
    
    // Set PostgreSQL session context for RLS
    // Note: This would be implemented with actual database session in production
    
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes (public)
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { 
        firstName, 
        lastName, 
        email, 
        password, 
        userType, 
        company,
        phoneNumber 
      } = req.body;

      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ error: 'User already exists with this email' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create organization for the user
      const orgName = company || `${firstName} ${lastName}'s Organization`;
      const orgSlug = orgName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
      
      const organization = await storage.createOrganization({
        name: orgName,
        slug: `${orgSlug}-${crypto.randomBytes(4).toString('hex')}`,
        billing_email: email,
        settings: { user_type: userType }
      });

      // Create user
      const user = await storage.createUser({
        org_id: organization.id,
        username: email, // Use email as username for simplicity
        email,
        password: hashedPassword,
        first_name: firstName,
        last_name: lastName,
        user_type: userType,
        role: 'admin', // First user in org is admin
        company: company || null,
        phone_number: phoneNumber || null
      });

      // Generate token
      const token = jwt.sign(
        { userId: user.id, orgId: user.org_id },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.status(201).json({
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.first_name,
          lastName: user.last_name,
          userType: user.user_type,
          role: user.role,
        },
        organization: {
          id: organization.id,
          name: organization.name,
          slug: organization.slug
        }
      });
    } catch (error) {
      console.error('Signup error:', error);
      res.status(500).json({ error: 'Failed to create account' });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      
      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      
      const token = jwt.sign(
        { userId: user.id, orgId: user.org_id },
        JWT_SECRET,
        { expiresIn: '7d' }
      );
      
      const org = await storage.getOrganization(user.org_id);
      
      res.json({
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.first_name,
          lastName: user.last_name,
          userType: user.user_type,
          role: user.role,
        },
        organization: org,
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Protected routes
  app.use('/api', orgContextMiddleware);

  // Dashboard stats
  app.get("/api/dashboard/stats", async (req: any, res) => {
    try {
      const stats = await storage.getDashboardStats(req.orgId);
      res.json(stats);
    } catch (error) {
      console.error('Dashboard stats error:', error);
      res.status(500).json({ error: 'Failed to fetch dashboard stats' });
    }
  });

  // Recent activity
  app.get("/api/dashboard/activity", async (req: any, res) => {
    try {
      const activity = await storage.getRecentActivity(req.orgId, 10);
      res.json(activity);
    } catch (error) {
      console.error('Recent activity error:', error);
      res.status(500).json({ error: 'Failed to fetch recent activity' });
    }
  });

  // Properties
  app.get("/api/properties", async (req: any, res) => {
    try {
      const properties = await storage.getPropertiesByOrg(req.orgId);
      res.json(properties);
    } catch (error) {
      console.error('Get properties error:', error);
      res.status(500).json({ error: 'Failed to fetch properties' });
    }
  });

  app.post("/api/properties", 
    auditMiddleware('create', 'property'),
    async (req: any, res) => {
      try {
        const data = insertPropertySchema.parse({
          ...req.body,
          org_id: req.orgId,
        });

        // Generate DNA ID
        const dnaId = makeDnaId(
          data.country,
          data.municipality,
          data.parcel_id,
          data.unit,
          data.deed_number
        );

        const property = await storage.createProperty({
          ...data,
          dna_id: dnaId,
        });

        // Increment usage counter
        const period = new Date().toISOString().slice(0, 7); // YYYY-MM
        await storage.incrementUsageCounter(req.orgId, 'properties_created', period, 1);

        res.status(201).json(property);
      } catch (error) {
        console.error('Create property error:', error);
        if (error instanceof z.ZodError) {
          return res.status(400).json({ error: 'Validation error', details: error.errors });
        }
        res.status(500).json({ error: 'Failed to create property' });
      }
    }
  );

  app.get("/api/properties/:id", async (req: any, res) => {
    try {
      const property = await storage.getProperty(req.params.id, req.orgId);
      if (!property) {
        return res.status(404).json({ error: 'Property not found' });
      }
      res.json(property);
    } catch (error) {
      console.error('Get property error:', error);
      res.status(500).json({ error: 'Failed to fetch property' });
    }
  });

  // Documents
  app.get("/api/documents", async (req: any, res) => {
    try {
      const documents = await storage.getDocumentsByOrg(req.orgId);
      res.json(documents);
    } catch (error) {
      console.error('Get documents error:', error);
      res.status(500).json({ error: 'Failed to fetch documents' });
    }
  });

  app.post("/api/documents/sign", async (req: any, res) => {
    try {
      const { contentType, sha256, bytes } = req.body;
      
      if (!contentType || !sha256 || !bytes) {
        return res.status(400).json({ error: 'Missing required fields: contentType, sha256, bytes' });
      }

      const objectStorageService = new ObjectStorageService();
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      
      // Generate storage key
      const timestamp = Date.now();
      const storageKey = `${req.orgId}/uploads/${timestamp}-${crypto.randomUUID()}`;

      res.json({
        url: uploadURL,
        storageKey,
        contentType,
        sha256,
        bytes,
      });
    } catch (error) {
      console.error('Sign upload error:', error);
      res.status(500).json({ error: 'Failed to generate signed upload URL' });
    }
  });

  app.post("/api/documents", 
    auditMiddleware('create', 'document'),
    async (req: any, res) => {
      try {
        const data = insertDocumentSchema.parse({
          ...req.body,
          org_id: req.orgId,
          uploaded_by: req.userId,
          source: 'owner_upload',
        });

        const document = await storage.createDocument(data);

        // Increment usage counters
        const period = new Date().toISOString().slice(0, 7);
        await storage.incrementUsageCounter(req.orgId, 'documents_uploaded', period, 1);
        await storage.incrementUsageCounter(req.orgId, 'storage_bytes', period, data.bytes);

        res.status(201).json(document);
      } catch (error) {
        console.error('Create document error:', error);
        if (error instanceof z.ZodError) {
          return res.status(400).json({ error: 'Validation error', details: error.errors });
        }
        res.status(500).json({ error: 'Failed to create document' });
      }
    }
  );

  // Policies
  app.post("/api/policies", 
    auditMiddleware('create', 'policy'),
    async (req: any, res) => {
      try {
        const data = insertPolicySchema.parse({
          ...req.body,
          org_id: req.orgId,
        });

        const policy = await storage.createPolicy(data);
        res.status(201).json(policy);
      } catch (error) {
        console.error('Create policy error:', error);
        if (error instanceof z.ZodError) {
          return res.status(400).json({ error: 'Validation error', details: error.errors });
        }
        res.status(500).json({ error: 'Failed to create policy' });
      }
    }
  );

  app.post("/api/policies/:id/analyze", 
    auditMiddleware('analyze', 'policy'),
    async (req: any, res) => {
      try {
        const policy = await storage.getPolicy(req.params.id, req.orgId);
        if (!policy) {
          return res.status(404).json({ error: 'Policy not found' });
        }

        // Stub implementation for OCR and analysis
        // In production, this would extract text from the document and analyze it
        const analysisPrompt = `
          Analyze this insurance policy document and extract key findings.
          Please identify:
          1. Evidence of coverage
          2. Exclusions and limitations
          3. Maintenance requirements
          4. Endorsements and amendments
          
          Format the response as JSON with findings array containing objects with:
          - finding_type: "evidence" | "exclusion" | "maintenance" | "endorsement"
          - title: string
          - description: string
          - severity: "low" | "medium" | "high" | "critical"
          - confidence: number (0-1)
        `;

        const response = await openai.chat.completions.create({
          model: "gpt-4o",
          messages: [
            {
              role: "system",
              content: "You are an insurance policy analysis expert. Analyze policy documents and extract structured findings."
            },
            {
              role: "user",
              content: analysisPrompt
            }
          ],
          response_format: { type: "json_object" },
        });

        const analysis = JSON.parse(response.choices[0].message.content || '{"findings": []}');
        
        // Store findings in database
        const findings = [];
        for (const finding of analysis.findings || []) {
          const policyFinding = await storage.createPolicyFinding({
            org_id: req.orgId,
            policy_id: policy.id,
            finding_type: finding.finding_type,
            title: finding.title,
            description: finding.description,
            severity: finding.severity,
            confidence: finding.confidence?.toString(),
            page_number: null,
            embedding: null,
          });
          findings.push(policyFinding);
        }

        res.json({ analysis, findings });
      } catch (error) {
        console.error('Policy analysis error:', error);
        res.status(500).json({ error: 'Failed to analyze policy' });
      }
    }
  );

  // Maintenance
  app.post("/api/maintenance/bootstrap", 
    auditMiddleware('create', 'maintenance'),
    async (req: any, res) => {
      try {
        const { propertyId } = req.body;
        
        if (!propertyId) {
          return res.status(400).json({ error: 'Property ID is required' });
        }

        // Standard maintenance items based on property type
        const standardItems = [
          {
            title: "HVAC System Inspection",
            description: "Quarterly inspection and maintenance of heating, ventilation, and air conditioning systems",
            frequency: "quarterly",
            priority: "high",
          },
          {
            title: "Fire Safety Equipment Check",
            description: "Monthly testing of fire alarms, extinguishers, and emergency lighting",
            frequency: "monthly",
            priority: "critical",
          },
          {
            title: "Electrical System Inspection",
            description: "Annual inspection of electrical panels, wiring, and safety systems",
            frequency: "annually",
            priority: "high",
          },
          {
            title: "Plumbing Maintenance",
            description: "Bi-annual inspection of plumbing systems, pipes, and fixtures",
            frequency: "bi-annually",
            priority: "medium",
          },
          {
            title: "Building Exterior Inspection",
            description: "Annual inspection of roof, walls, windows, and structural elements",
            frequency: "annually",
            priority: "medium",
          },
        ];

        const createdItems = [];
        for (const item of standardItems) {
          const maintenanceItem = await storage.createMaintenanceItem({
            org_id: req.orgId,
            property_id: propertyId,
            ...item,
            next_due: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
            assigned_to: null,
            metadata: { source: "standard_pack" },
          });
          createdItems.push(maintenanceItem);
        }

        res.json({ items: createdItems });
      } catch (error) {
        console.error('Bootstrap maintenance error:', error);
        res.status(500).json({ error: 'Failed to bootstrap maintenance items' });
      }
    }
  );

  // Vendors
  app.get("/api/vendors", async (req: any, res) => {
    try {
      const vendors = await storage.getVendorsByOrg(req.orgId);
      res.json(vendors);
    } catch (error) {
      console.error('Get vendors error:', error);
      res.status(500).json({ error: 'Failed to fetch vendors' });
    }
  });

  app.post("/api/vendors/invite", 
    auditMiddleware('create', 'vendor'),
    async (req: any, res) => {
      try {
        const { name, email, company, propertyId, allowedKinds } = req.body;
        
        // Create vendor
        const vendor = await storage.createVendor({
          org_id: req.orgId,
          name,
          email,
          company,
          phone: null,
          specialties: [],
        });

        // Create scoped access token
        const accessToken = crypto.randomBytes(32).toString('hex');
        const expiresAt = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000); // 90 days

        const vendorLink = await storage.createVendorPropertyLink({
          org_id: req.orgId,
          vendor_id: vendor.id,
          property_id: propertyId,
          access_token: accessToken,
          allowed_kinds: allowedKinds || ['certificate', 'inspection'],
          expires_at: expiresAt,
        });

        // In production, send email invitation here
        console.log(`Vendor invitation sent to ${email} with token: ${accessToken}`);

        res.status(201).json({ vendor, vendorLink });
      } catch (error) {
        console.error('Invite vendor error:', error);
        res.status(500).json({ error: 'Failed to invite vendor' });
      }
    }
  );

  // Reports
  app.get("/api/reports/insurance-pack", async (req: any, res) => {
    try {
      const { propertyId } = req.query;
      
      if (!propertyId) {
        return res.status(400).json({ error: 'Property ID is required' });
      }

      // Get property and related documents
      const property = await storage.getProperty(propertyId as string, req.orgId);
      if (!property) {
        return res.status(404).json({ error: 'Property not found' });
      }

      const documents = await storage.getDocumentsByProperty(propertyId as string, req.orgId);
      const policies = await storage.getPoliciesByProperty(propertyId as string, req.orgId);

      // Generate notarized export with provenance tracking
      const exportData = {
        property,
        documents: documents.map(doc => ({
          ...doc,
          provenance: {
            sha256: doc.sha256,
            upload_timestamp: doc.created_at,
            source: doc.source,
            verified: !!doc.verified_by,
          },
        })),
        policies,
        export_timestamp: new Date().toISOString(),
        export_hash: crypto.createHash('sha256')
          .update(JSON.stringify({ property, documents, policies }))
          .digest('hex'),
      };

      res.json(exportData);
    } catch (error) {
      console.error('Insurance pack export error:', error);
      res.status(500).json({ error: 'Failed to generate insurance pack' });
    }
  });

  // Internal cron endpoint for billing
  app.post("/internal/cron/billing", async (req, res) => {
    try {
      // This would be called by Railway cron
      const period = new Date().toISOString().slice(0, 7); // Current month YYYY-MM
      
      // In production, this would:
      // 1. Pull R2 usage stats
      // 2. Calculate costs based on pricing.yaml
      // 3. Apply markup for owners
      // 4. Bill suppliers for membership + overage
      // 5. Write to billing_ledger
      
      console.log(`Billing job executed for period: ${period}`);
      res.json({ status: 'completed', period });
    } catch (error) {
      console.error('Billing cron error:', error);
      res.status(500).json({ error: 'Billing job failed' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
