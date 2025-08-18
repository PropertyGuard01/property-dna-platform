import { sql } from "drizzle-orm";
import { pgTable, text, varchar, uuid, timestamp, integer, decimal, boolean, jsonb, pgEnum } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enable extensions
export const enableExtensions = sql`
  CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
  CREATE EXTENSION IF NOT EXISTS "pgcrypto";
  CREATE EXTENSION IF NOT EXISTS "vector";
`;

// Enums
export const documentKindEnum = pgEnum('document_kind', ['policy', 'certificate', 'contract', 'deed', 'maintenance', 'inspection', 'other']);
export const documentSourceEnum = pgEnum('document_source', ['owner_upload', 'supplier_verified', 'developer_pack']);
export const propertyTypeEnum = pgEnum('property_type', ['residential', 'commercial', 'industrial', 'retail']);
export const auditActionEnum = pgEnum('audit_action', ['create', 'update', 'delete', 'upload', 'verify', 'analyze']);
export const userTypeEnum = pgEnum('user_type', ['property_manager', 'homeowner', 'investor', 'contractor', 'developer', 'insurance_agent']);

// Organizations
export const organizations = pgTable("organizations", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  billing_email: text("billing_email"),
  settings: jsonb("settings").default('{}').notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

// Users
export const users = pgTable("users", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  first_name: text("first_name").notNull(),
  last_name: text("last_name").notNull(),
  user_type: userTypeEnum("user_type").notNull(),
  role: text("role").default("user").notNull(),
  company: text("company"),
  phone_number: text("phone_number"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

// Properties
export const properties = pgTable("properties", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  dna_id: text("dna_id").notNull().unique(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  property_type: propertyTypeEnum("property_type").notNull(),
  country: varchar("country", { length: 2 }).notNull(),
  municipality: text("municipality").notNull(),
  parcel_id: text("parcel_id").notNull(),
  unit: text("unit"),
  deed_number: text("deed_number"),
  metadata: jsonb("metadata"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

// Documents
export const documents = pgTable("documents", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  property_id: uuid("property_id").references(() => properties.id),
  kind: documentKindEnum("kind").notNull(),
  storage_key: text("storage_key").notNull(),
  sha256: text("sha256").notNull(),
  bytes: integer("bytes").notNull(),
  content_type: text("content_type").notNull(),
  source: documentSourceEnum("source").notNull(),
  uploaded_by: uuid("uploaded_by").references(() => users.id),
  verified_by: uuid("verified_by").references(() => users.id),
  issued_at: timestamp("issued_at"),
  expires_at: timestamp("expires_at"),
  metadata: jsonb("metadata"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

// Policies
export const policies = pgTable("policies", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  document_id: uuid("document_id").references(() => documents.id).notNull(),
  property_id: uuid("property_id").references(() => properties.id),
  policy_number: text("policy_number"),
  provider: text("provider"),
  coverage_type: text("coverage_type"),
  coverage_amount: decimal("coverage_amount"),
  premium: decimal("premium"),
  effective_date: timestamp("effective_date"),
  expiry_date: timestamp("expiry_date"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

// Policy Findings
export const policyFindings = pgTable("policy_findings", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  policy_id: uuid("policy_id").references(() => policies.id).notNull(),
  finding_type: text("finding_type").notNull(), // evidence, exclusion, maintenance, endorsement
  title: text("title").notNull(),
  description: text("description"),
  severity: text("severity"), // low, medium, high, critical
  page_number: integer("page_number"),
  confidence: decimal("confidence", { precision: 3, scale: 2 }),
  embedding: text("embedding"), // vector embedding as text
  created_at: timestamp("created_at").defaultNow().notNull(),
});

// Maintenance Items
export const maintenanceItems = pgTable("maintenance_items", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  property_id: uuid("property_id").references(() => properties.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  frequency: text("frequency"), // monthly, quarterly, annually
  last_completed: timestamp("last_completed"),
  next_due: timestamp("next_due"),
  priority: text("priority").default("medium"),
  assigned_to: text("assigned_to"),
  metadata: jsonb("metadata"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

// Reminders
export const reminders = pgTable("reminders", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  user_id: uuid("user_id").references(() => users.id).notNull(),
  maintenance_item_id: uuid("maintenance_item_id").references(() => maintenanceItems.id),
  policy_id: uuid("policy_id").references(() => policies.id),
  title: text("title").notNull(),
  message: text("message"),
  due_date: timestamp("due_date").notNull(),
  sent_at: timestamp("sent_at"),
  acknowledged_at: timestamp("acknowledged_at"),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

// Vendors
export const vendors = pgTable("vendors", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company"),
  specialties: text("specialties").array(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

// Vendor Property Links
export const vendorPropertyLinks = pgTable("vendor_property_links", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  vendor_id: uuid("vendor_id").references(() => vendors.id).notNull(),
  property_id: uuid("property_id").references(() => properties.id).notNull(),
  access_token: text("access_token").notNull(),
  allowed_kinds: text("allowed_kinds").array(),
  expires_at: timestamp("expires_at").notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

// Audit Log
export const auditLog = pgTable("audit_log", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  actor_user_id: uuid("actor_user_id").references(() => users.id),
  action: auditActionEnum("action").notNull(),
  target_type: text("target_type").notNull(),
  target_id: uuid("target_id"),
  payload: jsonb("payload"),
  ip_address: text("ip_address"),
  user_agent: text("user_agent"),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

// Billing Ledger
export const billingLedger = pgTable("billing_ledger", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  billing_period: text("billing_period").notNull(), // YYYY-MM
  item_type: text("item_type").notNull(), // storage, membership, overage
  amount_zar: decimal("amount_zar", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("ZAR"),
  metadata: jsonb("metadata"),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

// Usage Counters
export const usageCounters = pgTable("usage_counters", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  org_id: uuid("org_id").references(() => organizations.id).notNull(),
  counter_type: text("counter_type").notNull(), // documents_uploaded, storage_bytes, api_calls
  period: text("period").notNull(), // YYYY-MM
  count: integer("count").default(0).notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

// Relations
export const organizationsRelations = relations(organizations, ({ many }) => ({
  users: many(users),
  properties: many(properties),
  documents: many(documents),
  vendors: many(vendors),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [users.org_id],
    references: [organizations.id],
  }),
  uploadedDocuments: many(documents, { relationName: "uploaded_by" }),
  verifiedDocuments: many(documents, { relationName: "verified_by" }),
  reminders: many(reminders),
}));

export const propertiesRelations = relations(properties, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [properties.org_id],
    references: [organizations.id],
  }),
  documents: many(documents),
  policies: many(policies),
  maintenanceItems: many(maintenanceItems),
  vendorLinks: many(vendorPropertyLinks),
}));

export const documentsRelations = relations(documents, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [documents.org_id],
    references: [organizations.id],
  }),
  property: one(properties, {
    fields: [documents.property_id],
    references: [properties.id],
  }),
  uploadedBy: one(users, {
    fields: [documents.uploaded_by],
    references: [users.id],
    relationName: "uploaded_by",
  }),
  verifiedBy: one(users, {
    fields: [documents.verified_by],
    references: [users.id],
    relationName: "verified_by",
  }),
  policies: many(policies),
}));

export const policiesRelations = relations(policies, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [policies.org_id],
    references: [organizations.id],
  }),
  document: one(documents, {
    fields: [policies.document_id],
    references: [documents.id],
  }),
  property: one(properties, {
    fields: [policies.property_id],
    references: [properties.id],
  }),
  findings: many(policyFindings),
  reminders: many(reminders),
}));

export const policyFindingsRelations = relations(policyFindings, ({ one }) => ({
  organization: one(organizations, {
    fields: [policyFindings.org_id],
    references: [organizations.id],
  }),
  policy: one(policies, {
    fields: [policyFindings.policy_id],
    references: [policies.id],
  }),
}));

export const maintenanceItemsRelations = relations(maintenanceItems, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [maintenanceItems.org_id],
    references: [organizations.id],
  }),
  property: one(properties, {
    fields: [maintenanceItems.property_id],
    references: [properties.id],
  }),
  reminders: many(reminders),
}));

export const remindersRelations = relations(reminders, ({ one }) => ({
  organization: one(organizations, {
    fields: [reminders.org_id],
    references: [organizations.id],
  }),
  user: one(users, {
    fields: [reminders.user_id],
    references: [users.id],
  }),
  maintenanceItem: one(maintenanceItems, {
    fields: [reminders.maintenance_item_id],
    references: [maintenanceItems.id],
  }),
  policy: one(policies, {
    fields: [reminders.policy_id],
    references: [policies.id],
  }),
}));

export const vendorsRelations = relations(vendors, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [vendors.org_id],
    references: [organizations.id],
  }),
  propertyLinks: many(vendorPropertyLinks),
}));

export const vendorPropertyLinksRelations = relations(vendorPropertyLinks, ({ one }) => ({
  organization: one(organizations, {
    fields: [vendorPropertyLinks.org_id],
    references: [organizations.id],
  }),
  vendor: one(vendors, {
    fields: [vendorPropertyLinks.vendor_id],
    references: [vendors.id],
  }),
  property: one(properties, {
    fields: [vendorPropertyLinks.property_id],
    references: [properties.id],
  }),
}));

// Insert schemas
export const insertOrganizationSchema = createInsertSchema(organizations).pick({
  name: true,
  slug: true,
  billing_email: true,
});

export const insertUserSchema = createInsertSchema(users).pick({
  org_id: true,
  username: true,
  email: true,
  password: true,
  role: true,
});

export const insertPropertySchema = createInsertSchema(properties).pick({
  org_id: true,
  name: true,
  address: true,
  property_type: true,
  country: true,
  municipality: true,
  parcel_id: true,
  unit: true,
  deed_number: true,
  metadata: true,
});

export const insertDocumentSchema = createInsertSchema(documents).pick({
  org_id: true,
  property_id: true,
  kind: true,
  storage_key: true,
  sha256: true,
  bytes: true,
  content_type: true,
  source: true,
  uploaded_by: true,
  issued_at: true,
  expires_at: true,
  metadata: true,
});

export const insertPolicySchema = createInsertSchema(policies).pick({
  org_id: true,
  document_id: true,
  property_id: true,
  policy_number: true,
  provider: true,
  coverage_type: true,
  coverage_amount: true,
  premium: true,
  effective_date: true,
  expiry_date: true,
});

export const insertVendorSchema = createInsertSchema(vendors).pick({
  org_id: true,
  name: true,
  email: true,
  phone: true,
  company: true,
  specialties: true,
});

export const insertMaintenanceItemSchema = createInsertSchema(maintenanceItems).pick({
  org_id: true,
  property_id: true,
  title: true,
  description: true,
  frequency: true,
  next_due: true,
  priority: true,
  assigned_to: true,
  metadata: true,
});

// Types
export type InsertOrganization = z.infer<typeof insertOrganizationSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertProperty = z.infer<typeof insertPropertySchema>;
export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type InsertPolicy = z.infer<typeof insertPolicySchema>;
export type InsertVendor = z.infer<typeof insertVendorSchema>;
export type InsertMaintenanceItem = z.infer<typeof insertMaintenanceItemSchema>;

export type Organization = typeof organizations.$inferSelect;
export type User = typeof users.$inferSelect;
export type Property = typeof properties.$inferSelect;
export type Document = typeof documents.$inferSelect;
export type Policy = typeof policies.$inferSelect;
export type PolicyFinding = typeof policyFindings.$inferSelect;
export type MaintenanceItem = typeof maintenanceItems.$inferSelect;
export type Reminder = typeof reminders.$inferSelect;
export type Vendor = typeof vendors.$inferSelect;
export type VendorPropertyLink = typeof vendorPropertyLinks.$inferSelect;
export type AuditLog = typeof auditLog.$inferSelect;
export type BillingLedger = typeof billingLedger.$inferSelect;
export type UsageCounter = typeof usageCounters.$inferSelect;
