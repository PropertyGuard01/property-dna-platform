import { 
  users, 
  organizations, 
  properties, 
  documents, 
  policies, 
  policyFindings, 
  maintenanceItems, 
  vendors, 
  vendorPropertyLinks, 
  auditLog, 
  billingLedger, 
  usageCounters,
  type User, 
  type InsertUser, 
  type Organization, 
  type InsertOrganization,
  type Property, 
  type InsertProperty,
  type Document, 
  type InsertDocument,
  type Policy, 
  type InsertPolicy,
  type PolicyFinding,
  type MaintenanceItem, 
  type InsertMaintenanceItem,
  type Vendor, 
  type InsertVendor,
  type VendorPropertyLink,
  type AuditLog,
  type BillingLedger,
  type UsageCounter
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Organizations
  getOrganization(id: string): Promise<Organization | undefined>;
  getOrganizationBySlug(slug: string): Promise<Organization | undefined>;
  createOrganization(org: InsertOrganization): Promise<Organization>;
  
  // Properties
  getProperty(id: string, orgId: string): Promise<Property | undefined>;
  getPropertiesByOrg(orgId: string): Promise<Property[]>;
  createProperty(property: InsertProperty): Promise<Property>;
  
  // Documents
  getDocument(id: string, orgId: string): Promise<Document | undefined>;
  getDocumentsByProperty(propertyId: string, orgId: string): Promise<Document[]>;
  getDocumentsByOrg(orgId: string): Promise<Document[]>;
  createDocument(document: InsertDocument): Promise<Document>;
  updateDocument(id: string, updates: Partial<Document>, orgId: string): Promise<Document | undefined>;
  
  // Policies
  getPolicy(id: string, orgId: string): Promise<Policy | undefined>;
  getPoliciesByProperty(propertyId: string, orgId: string): Promise<Policy[]>;
  createPolicy(policy: InsertPolicy): Promise<Policy>;
  
  // Policy Findings
  getPolicyFindings(policyId: string, orgId: string): Promise<PolicyFinding[]>;
  createPolicyFinding(finding: Omit<PolicyFinding, 'id' | 'created_at'>): Promise<PolicyFinding>;
  
  // Maintenance Items
  getMaintenanceItems(propertyId: string, orgId: string): Promise<MaintenanceItem[]>;
  createMaintenanceItem(item: InsertMaintenanceItem): Promise<MaintenanceItem>;
  
  // Vendors
  getVendor(id: string, orgId: string): Promise<Vendor | undefined>;
  getVendorsByOrg(orgId: string): Promise<Vendor[]>;
  createVendor(vendor: InsertVendor): Promise<Vendor>;
  
  // Vendor Property Links
  createVendorPropertyLink(link: Omit<VendorPropertyLink, 'id' | 'created_at'>): Promise<VendorPropertyLink>;
  getVendorPropertyLink(token: string): Promise<VendorPropertyLink | undefined>;
  
  // Audit Log
  createAuditLog(log: Omit<AuditLog, 'id' | 'created_at'>): Promise<AuditLog>;
  
  // Billing
  createBillingEntry(entry: Omit<BillingLedger, 'id' | 'created_at'>): Promise<BillingLedger>;
  
  // Usage Counters
  incrementUsageCounter(orgId: string, counterType: string, period: string, increment: number): Promise<UsageCounter>;
  
  // Dashboard Stats
  getDashboardStats(orgId: string): Promise<{
    totalProperties: number;
    activePolicies: number;
    pendingReviews: number;
    storageUsed: string;
  }>;
  
  // Recent Activity
  getRecentActivity(orgId: string, limit: number): Promise<AuditLog[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getOrganization(id: string): Promise<Organization | undefined> {
    const [org] = await db.select().from(organizations).where(eq(organizations.id, id));
    return org || undefined;
  }

  async getOrganizationBySlug(slug: string): Promise<Organization | undefined> {
    const [org] = await db.select().from(organizations).where(eq(organizations.slug, slug));
    return org || undefined;
  }

  async createOrganization(insertOrg: InsertOrganization): Promise<Organization> {
    const [org] = await db
      .insert(organizations)
      .values(insertOrg)
      .returning();
    return org;
  }

  async getProperty(id: string, orgId: string): Promise<Property | undefined> {
    const [property] = await db
      .select()
      .from(properties)
      .where(and(eq(properties.id, id), eq(properties.org_id, orgId)));
    return property || undefined;
  }

  async getPropertiesByOrg(orgId: string): Promise<Property[]> {
    return await db
      .select()
      .from(properties)
      .where(eq(properties.org_id, orgId))
      .orderBy(desc(properties.created_at));
  }

  async createProperty(insertProperty: InsertProperty): Promise<Property> {
    const [property] = await db
      .insert(properties)
      .values(insertProperty)
      .returning();
    return property;
  }

  async getDocument(id: string, orgId: string): Promise<Document | undefined> {
    const [document] = await db
      .select()
      .from(documents)
      .where(and(eq(documents.id, id), eq(documents.org_id, orgId)));
    return document || undefined;
  }

  async getDocumentsByProperty(propertyId: string, orgId: string): Promise<Document[]> {
    return await db
      .select()
      .from(documents)
      .where(and(eq(documents.property_id, propertyId), eq(documents.org_id, orgId)))
      .orderBy(desc(documents.created_at));
  }

  async getDocumentsByOrg(orgId: string): Promise<Document[]> {
    return await db
      .select()
      .from(documents)
      .where(eq(documents.org_id, orgId))
      .orderBy(desc(documents.created_at));
  }

  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const [document] = await db
      .insert(documents)
      .values(insertDocument)
      .returning();
    return document;
  }

  async updateDocument(id: string, updates: Partial<Document>, orgId: string): Promise<Document | undefined> {
    const [document] = await db
      .update(documents)
      .set({ ...updates, updated_at: new Date() })
      .where(and(eq(documents.id, id), eq(documents.org_id, orgId)))
      .returning();
    return document || undefined;
  }

  async getPolicy(id: string, orgId: string): Promise<Policy | undefined> {
    const [policy] = await db
      .select()
      .from(policies)
      .where(and(eq(policies.id, id), eq(policies.org_id, orgId)));
    return policy || undefined;
  }

  async getPoliciesByProperty(propertyId: string, orgId: string): Promise<Policy[]> {
    return await db
      .select()
      .from(policies)
      .where(and(eq(policies.property_id, propertyId), eq(policies.org_id, orgId)))
      .orderBy(desc(policies.created_at));
  }

  async createPolicy(insertPolicy: InsertPolicy): Promise<Policy> {
    const [policy] = await db
      .insert(policies)
      .values(insertPolicy)
      .returning();
    return policy;
  }

  async getPolicyFindings(policyId: string, orgId: string): Promise<PolicyFinding[]> {
    return await db
      .select()
      .from(policyFindings)
      .where(and(eq(policyFindings.policy_id, policyId), eq(policyFindings.org_id, orgId)))
      .orderBy(desc(policyFindings.created_at));
  }

  async createPolicyFinding(finding: Omit<PolicyFinding, 'id' | 'created_at'>): Promise<PolicyFinding> {
    const [policyFinding] = await db
      .insert(policyFindings)
      .values(finding)
      .returning();
    return policyFinding;
  }

  async getMaintenanceItems(propertyId: string, orgId: string): Promise<MaintenanceItem[]> {
    return await db
      .select()
      .from(maintenanceItems)
      .where(and(eq(maintenanceItems.property_id, propertyId), eq(maintenanceItems.org_id, orgId)))
      .orderBy(desc(maintenanceItems.created_at));
  }

  async createMaintenanceItem(insertItem: InsertMaintenanceItem): Promise<MaintenanceItem> {
    const [item] = await db
      .insert(maintenanceItems)
      .values(insertItem)
      .returning();
    return item;
  }

  async getVendor(id: string, orgId: string): Promise<Vendor | undefined> {
    const [vendor] = await db
      .select()
      .from(vendors)
      .where(and(eq(vendors.id, id), eq(vendors.org_id, orgId)));
    return vendor || undefined;
  }

  async getVendorsByOrg(orgId: string): Promise<Vendor[]> {
    return await db
      .select()
      .from(vendors)
      .where(eq(vendors.org_id, orgId))
      .orderBy(desc(vendors.created_at));
  }

  async createVendor(insertVendor: InsertVendor): Promise<Vendor> {
    const [vendor] = await db
      .insert(vendors)
      .values(insertVendor)
      .returning();
    return vendor;
  }

  async createVendorPropertyLink(link: Omit<VendorPropertyLink, 'id' | 'created_at'>): Promise<VendorPropertyLink> {
    const [vendorLink] = await db
      .insert(vendorPropertyLinks)
      .values(link)
      .returning();
    return vendorLink;
  }

  async getVendorPropertyLink(token: string): Promise<VendorPropertyLink | undefined> {
    const [link] = await db
      .select()
      .from(vendorPropertyLinks)
      .where(eq(vendorPropertyLinks.access_token, token));
    return link || undefined;
  }

  async createAuditLog(log: Omit<AuditLog, 'id' | 'created_at'>): Promise<AuditLog> {
    const [auditEntry] = await db
      .insert(auditLog)
      .values(log)
      .returning();
    return auditEntry;
  }

  async createBillingEntry(entry: Omit<BillingLedger, 'id' | 'created_at'>): Promise<BillingLedger> {
    const [billingEntry] = await db
      .insert(billingLedger)
      .values(entry)
      .returning();
    return billingEntry;
  }

  async incrementUsageCounter(orgId: string, counterType: string, period: string, increment: number = 1): Promise<UsageCounter> {
    const [counter] = await db
      .insert(usageCounters)
      .values({
        org_id: orgId,
        counter_type: counterType,
        period,
        count: increment,
      })
      .onConflictDoUpdate({
        target: [usageCounters.org_id, usageCounters.counter_type, usageCounters.period],
        set: {
          count: sql`${usageCounters.count} + ${increment}`,
          updated_at: new Date(),
        },
      })
      .returning();
    return counter;
  }

  async getDashboardStats(orgId: string): Promise<{
    totalProperties: number;
    activePolicies: number;
    pendingReviews: number;
    storageUsed: string;
  }> {
    const [propertiesCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(properties)
      .where(eq(properties.org_id, orgId));

    const [policiesCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(policies)
      .where(eq(policies.org_id, orgId));

    const [pendingCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(documents)
      .where(and(
        eq(documents.org_id, orgId),
        eq(documents.verified_by, sql`NULL`)
      ));

    const [storageResult] = await db
      .select({ total: sql<number>`coalesce(sum(bytes), 0)` })
      .from(documents)
      .where(eq(documents.org_id, orgId));

    const storageBytes = storageResult?.total || 0;
    const storageUsed = storageBytes > 1024 * 1024 * 1024 
      ? `${(storageBytes / (1024 * 1024 * 1024)).toFixed(1)}GB`
      : `${(storageBytes / (1024 * 1024)).toFixed(1)}MB`;

    return {
      totalProperties: propertiesCount?.count || 0,
      activePolicies: policiesCount?.count || 0,
      pendingReviews: pendingCount?.count || 0,
      storageUsed,
    };
  }

  async getRecentActivity(orgId: string, limit: number = 10): Promise<AuditLog[]> {
    return await db
      .select()
      .from(auditLog)
      .where(eq(auditLog.org_id, orgId))
      .orderBy(desc(auditLog.created_at))
      .limit(limit);
  }
}

export const storage = new DatabaseStorage();
