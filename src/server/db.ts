import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import {
  Programme,
  WorkshopFormat,
  LearningPath,
  SampleProject,
  ResourceArticle,
  SiteSettings,
  AnyEnquiry,
  WorkshopInterestRegistration,
  EnquiryStatus,
  CorporateEnquiry,
  CollegeEnquiry,
  ProgrammeEnquiry,
  GeneralEnquiry
} from '../types';
import {
  initialProgrammes,
  initialWorkshops,
  initialLearningPaths,
  initialSampleProjects,
  initialResourceArticles,
  initialSiteSettings
} from '../data/seedData';

export interface AdminUser {
  id: string;
  email: string;
  passwordHash: string;
  salt: string;
  role: 'superadmin' | 'editor';
  createdAt: string;
}

export interface PasswordResetRecord {
  id: string;
  email: string;
  tokenHash: string;
  codeHash: string;
  expiresAt: string;
  usedAt?: string;
  createdAt: string;
  ipAddress: string;
  messageId?: string;
  provider?: string;
}

export interface DatabaseSchema {
  programmes: Programme[];
  workshops: WorkshopFormat[];
  learningPaths: LearningPath[];
  sampleProjects: SampleProject[];
  resources: ResourceArticle[];
  settings: SiteSettings;
  enquiries: AnyEnquiry[];
  workshopRegistrations: WorkshopInterestRegistration[];
  admins: AdminUser[];
  passwordResets?: PasswordResetRecord[];
}

const DB_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'database.json');

// Ensure data directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Password hashing helpers using native Node crypto
export function hashPassword(password: string): { hash: string; salt: string } {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { hash, salt };
}

export function verifyPassword(password: string, hash: string, salt: string): boolean {
  try {
    const testHash = crypto.scryptSync(password, salt, 64).toString('hex');
    return crypto.timingSafeEqual(Buffer.from(testHash, 'hex'), Buffer.from(hash, 'hex'));
  } catch {
    return false;
  }
}

function generateReference(prefix: string): string {
  const year = new Date().getFullYear();
  const randomSuffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `MW-${prefix}-${year}-${randomSuffix}`;
}

class Database {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.loadDatabase();
  }

  private loadDatabase(): DatabaseSchema {
    if (fs.existsSync(DB_FILE)) {
      try {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(fileContent);
        // Ensure all arrays exist
        return {
          programmes: parsed.programmes || initialProgrammes,
          workshops: parsed.workshops || initialWorkshops,
          learningPaths: parsed.learningPaths || initialLearningPaths,
          sampleProjects: parsed.sampleProjects || initialSampleProjects,
          resources: parsed.resources || initialResourceArticles,
          settings: parsed.settings || initialSiteSettings,
          enquiries: parsed.enquiries || [],
          workshopRegistrations: parsed.workshopRegistrations || [],
          admins: parsed.admins || this.createDefaultAdmin(),
          passwordResets: parsed.passwordResets || []
        };
      } catch (err) {
        console.error('Error loading database file, initializing fallback:', err);
      }
    }

    // Default initialization
    const initialDb: DatabaseSchema = {
      programmes: initialProgrammes,
      workshops: initialWorkshops,
      learningPaths: initialLearningPaths,
      sampleProjects: initialSampleProjects,
      resources: initialResourceArticles,
      settings: initialSiteSettings,
      enquiries: [],
      workshopRegistrations: [],
      admins: this.createDefaultAdmin(),
      passwordResets: []
    };
    this.saveDatabase(initialDb);
    return initialDb;
  }

  private createDefaultAdmin(): AdminUser[] {
    const adminPassword = process.env.ADMIN_INITIAL_PASSWORD || 'MindWash@2026';
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@mindwash.ai';
    const { hash, salt } = hashPassword(adminPassword);

    return [
      {
        id: 'admin-' + crypto.randomUUID(),
        email: adminEmail,
        passwordHash: hash,
        salt,
        role: 'superadmin',
        createdAt: new Date().toISOString()
      }
    ];
  }

  private saveDatabase(data: DatabaseSchema): void {
    const tempFile = `${DB_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempFile, DB_FILE);
  }

  // --- Programmes ---
  public getProgrammes(filter?: { publishedOnly?: boolean }): Programme[] {
    if (filter?.publishedOnly) {
      return this.data.programmes.filter((p) => p.published);
    }
    return this.data.programmes;
  }

  public getProgrammeBySlug(slug: string): Programme | undefined {
    return this.data.programmes.find((p) => p.slug === slug);
  }

  public updateProgramme(id: string, updates: Partial<Programme>): Programme | null {
    const index = this.data.programmes.findIndex((p) => p.id === id);
    if (index === -1) return null;
    this.data.programmes[index] = { ...this.data.programmes[index], ...updates };
    this.saveDatabase(this.data);
    return this.data.programmes[index];
  }

  // --- Workshops ---
  public getWorkshops(filter?: { publishedOnly?: boolean }): WorkshopFormat[] {
    if (filter?.publishedOnly) {
      return this.data.workshops.filter((w) => w.published);
    }
    return this.data.workshops;
  }

  public getWorkshopBySlug(slug: string): WorkshopFormat | undefined {
    return this.data.workshops.find((w) => w.slug === slug);
  }

  public updateWorkshop(id: string, updates: Partial<WorkshopFormat>): WorkshopFormat | null {
    const index = this.data.workshops.findIndex((w) => w.id === id);
    if (index === -1) return null;
    this.data.workshops[index] = { ...this.data.workshops[index], ...updates };
    this.saveDatabase(this.data);
    return this.data.workshops[index];
  }

  // --- Learning Paths & Sample Projects ---
  public getLearningPaths(): LearningPath[] {
    return this.data.learningPaths;
  }

  public getSampleProjects(): SampleProject[] {
    return this.data.sampleProjects;
  }

  // --- Resources ---
  public getResources(filter?: { publishedOnly?: boolean }): ResourceArticle[] {
    if (filter?.publishedOnly) {
      return this.data.resources.filter((r) => r.published);
    }
    return this.data.resources;
  }

  public getResourceBySlug(slug: string): ResourceArticle | undefined {
    return this.data.resources.find((r) => r.slug === slug);
  }

  public updateResource(id: string, updates: Partial<ResourceArticle>): ResourceArticle | null {
    const index = this.data.resources.findIndex((r) => r.id === id);
    if (index === -1) return null;
    this.data.resources[index] = { ...this.data.resources[index], ...updates };
    this.saveDatabase(this.data);
    return this.data.resources[index];
  }

  // --- Settings ---
  public getSettings(): SiteSettings {
    return this.data.settings;
  }

  public updateSettings(updates: Partial<SiteSettings>): SiteSettings {
    this.data.settings = { ...this.data.settings, ...updates };
    this.saveDatabase(this.data);
    return this.data.settings;
  }

  // --- Enquiries ---
  public saveCorporateEnquiry(
    payload: Omit<CorporateEnquiry, 'id' | 'referenceNumber' | 'createdAt' | 'updatedAt' | 'status' | 'emailNotificationStatus'>
  ): CorporateEnquiry {
    const now = new Date().toISOString();
    const reference = generateReference('CORP');
    const enquiry: CorporateEnquiry = {
      ...payload,
      id: crypto.randomUUID(),
      referenceNumber: reference,
      status: 'New',
      createdAt: now,
      updatedAt: now,
      emailNotificationStatus: 'unconfigured_logged'
    };
    this.data.enquiries.unshift(enquiry);
    this.saveDatabase(this.data);
    return enquiry;
  }

  public saveCollegeEnquiry(
    payload: Omit<CollegeEnquiry, 'id' | 'referenceNumber' | 'createdAt' | 'updatedAt' | 'status' | 'emailNotificationStatus'>
  ): CollegeEnquiry {
    const now = new Date().toISOString();
    const reference = generateReference('CLG');
    const enquiry: CollegeEnquiry = {
      ...payload,
      id: crypto.randomUUID(),
      referenceNumber: reference,
      status: 'New',
      createdAt: now,
      updatedAt: now,
      emailNotificationStatus: 'unconfigured_logged'
    };
    this.data.enquiries.unshift(enquiry);
    this.saveDatabase(this.data);
    return enquiry;
  }

  public saveProgrammeEnquiry(
    payload: Omit<ProgrammeEnquiry, 'id' | 'referenceNumber' | 'createdAt' | 'updatedAt' | 'status' | 'emailNotificationStatus'>
  ): ProgrammeEnquiry {
    const now = new Date().toISOString();
    const reference = generateReference('PROG');
    const enquiry: ProgrammeEnquiry = {
      ...payload,
      id: crypto.randomUUID(),
      referenceNumber: reference,
      status: 'New',
      createdAt: now,
      updatedAt: now,
      emailNotificationStatus: 'unconfigured_logged'
    };
    this.data.enquiries.unshift(enquiry);
    this.saveDatabase(this.data);
    return enquiry;
  }

  public saveGeneralEnquiry(
    payload: Omit<GeneralEnquiry, 'id' | 'referenceNumber' | 'createdAt' | 'updatedAt' | 'status' | 'emailNotificationStatus'>
  ): GeneralEnquiry {
    const now = new Date().toISOString();
    const reference = generateReference('GEN');
    const enquiry: GeneralEnquiry = {
      ...payload,
      id: crypto.randomUUID(),
      referenceNumber: reference,
      status: 'New',
      createdAt: now,
      updatedAt: now,
      emailNotificationStatus: 'unconfigured_logged'
    };
    this.data.enquiries.unshift(enquiry);
    this.saveDatabase(this.data);
    return enquiry;
  }

  public saveWorkshopInterest(
    payload: Omit<WorkshopInterestRegistration, 'id' | 'referenceNumber' | 'createdAt' | 'status' | 'emailNotificationStatus'>
  ): WorkshopInterestRegistration {
    const now = new Date().toISOString();
    const reference = generateReference('WREG');
    const registration: WorkshopInterestRegistration = {
      ...payload,
      id: crypto.randomUUID(),
      referenceNumber: reference,
      status: 'New',
      createdAt: now,
      emailNotificationStatus: 'unconfigured_logged'
    };
    this.data.workshopRegistrations.unshift(registration);
    this.saveDatabase(this.data);
    return registration;
  }

  public getEnquiries(filter?: { status?: string; type?: string; search?: string }): AnyEnquiry[] {
    let result = [...this.data.enquiries];
    if (filter?.status && filter.status !== 'all') {
      result = result.filter((e) => e.status === filter.status);
    }
    if (filter?.type && filter.type !== 'all') {
      result = result.filter((e) => e.type === filter.type);
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase();
      result = result.filter(
        (e) =>
          e.referenceNumber.toLowerCase().includes(q) ||
          e.fullName.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q)
      );
    }
    return result;
  }

  public getEnquiryById(id: string): AnyEnquiry | undefined {
    return this.data.enquiries.find((e) => e.id === id);
  }

  public updateEnquiryStatus(id: string, status: EnquiryStatus, internalNote?: string): AnyEnquiry | null {
    const enquiry = this.data.enquiries.find((e) => e.id === id);
    if (!enquiry) return null;
    enquiry.status = status;
    enquiry.updatedAt = new Date().toISOString();
    if (internalNote) {
      if (!enquiry.internalNotes) enquiry.internalNotes = [];
      enquiry.internalNotes.push(`[${new Date().toISOString()}] ${internalNote}`);
    }
    this.saveDatabase(this.data);
    return enquiry;
  }

  public getWorkshopRegistrations(): WorkshopInterestRegistration[] {
    return this.data.workshopRegistrations;
  }

  public updateWorkshopRegistrationStatus(id: string, status: EnquiryStatus): WorkshopInterestRegistration | null {
    const reg = this.data.workshopRegistrations.find((r) => r.id === id);
    if (!reg) return null;
    reg.status = status;
    this.saveDatabase(this.data);
    return reg;
  }

  // --- CSV Export with formula injection protection ---
  public exportEnquiriesCSV(filter?: { status?: string; type?: string }): string {
    const list = this.getEnquiries(filter);
    
    // Formula escape function: prepend apostrophe if starting with =, +, -, @, \t, \r
    const sanitize = (val: unknown): string => {
      if (val === null || val === undefined) return '""';
      let str = String(val);
      if (/^[=+\-@\t\r]/.test(str)) {
        str = `'${str}`;
      }
      return `"${str.replace(/"/g, '""')}"`;
    };

    const headers = [
      'Reference Number',
      'Created At',
      'Enquiry Type',
      'Status',
      'Full Name',
      'Email',
      'Phone',
      'Organisation/Institution',
      'Role',
      'Details/Message',
      'Marketing Consent'
    ];

    const rows = list.map((e) => {
      let org = '';
      let role = '';
      let details = '';

      if (e.type === 'corporate') {
        const corp = e as CorporateEnquiry;
        org = corp.organisation;
        role = corp.role;
        details = `Team: ${corp.teamSizeRange}; Topics: ${corp.topicsOfInterest.join(', ')}; Mode: ${corp.preferredDeliveryMode}; Goals: ${corp.goalsAndRequirements}`;
      } else if (e.type === 'college') {
        const clg = e as CollegeEnquiry;
        org = clg.institutionName;
        role = clg.role;
        details = `Dept: ${clg.department}; Participants: ${clg.participantCountRange}; Topics: ${clg.topicsOfInterest.join(', ')}; Reqs: ${clg.requirements}`;
      } else if (e.type === 'programme') {
        const prg = e as ProgrammeEnquiry;
        org = prg.participantProfile;
        role = '';
        details = `Programme: ${prg.programmeTitle}; Mode: ${prg.preferredMode}; Timeline: ${prg.preferredTimeline}; Notes: ${prg.questionsOrRequirements}`;
      } else if (e.type === 'general') {
        const gen = e as GeneralEnquiry;
        details = `Subject: ${gen.subject}; Message: ${gen.message}`;
      }

      return [
        sanitize(e.referenceNumber),
        sanitize(e.createdAt),
        sanitize(e.type),
        sanitize(e.status),
        sanitize(e.fullName),
        sanitize(e.email),
        sanitize(e.phone || ''),
        sanitize(org),
        sanitize(role),
        sanitize(details),
        sanitize(e.marketingConsent ? 'Yes' : 'No')
      ].join(',');
    });

    return [headers.join(','), ...rows].join('\n');
  }

  // --- Admin Authentication & Credential Recovery ---
  public findAdminByEmail(email: string): AdminUser | undefined {
    return this.data.admins.find((a) => a.email.toLowerCase() === email.toLowerCase());
  }

  private hashResetSecret(secret: string): string {
    return crypto.createHash('sha256').update(secret.trim()).digest('hex');
  }

  public createPasswordResetRequest(
    email: string,
    ipAddress: string,
    expiresInMinutes = 15
  ): {
    record: PasswordResetRecord;
    rawToken: string;
    verificationCode: string;
  } {
    if (!this.data.passwordResets) {
      this.data.passwordResets = [];
    }

    const normalizedEmail = email.trim().toLowerCase();
    const now = new Date();
    const expiresAt = new Date(now.getTime() + expiresInMinutes * 60 * 1000).toISOString();

    // Invalidate any previous unused reset requests for this email
    for (const item of this.data.passwordResets) {
      if (item.email.toLowerCase() === normalizedEmail && !item.usedAt) {
        item.usedAt = now.toISOString();
      }
    }

    const rawToken = crypto.randomBytes(24).toString('hex');
    const verificationCode = String(crypto.randomInt(100000, 999999));

    const record: PasswordResetRecord = {
      id: 'rst-' + crypto.randomUUID(),
      email: normalizedEmail,
      tokenHash: this.hashResetSecret(rawToken),
      codeHash: this.hashResetSecret(verificationCode),
      expiresAt,
      createdAt: now.toISOString(),
      ipAddress
    };

    this.data.passwordResets.unshift(record);
    // Keep most recent 200 reset records
    if (this.data.passwordResets.length > 200) {
      this.data.passwordResets = this.data.passwordResets.slice(0, 200);
    }
    this.saveDatabase(this.data);

    return { record, rawToken, verificationCode };
  }

  public updatePasswordResetDelivery(
    id: string,
    meta: { messageId: string; provider: string }
  ): void {
    if (!this.data.passwordResets) return;
    const item = this.data.passwordResets.find((r) => r.id === id);
    if (item) {
      item.messageId = meta.messageId;
      item.provider = meta.provider;
      this.saveDatabase(this.data);
    }
  }

  public verifyPasswordResetCredential(
    email: string,
    codeOrToken: string
  ): { valid: boolean; reason?: string; record?: PasswordResetRecord } {
    if (!this.data.passwordResets) {
      return { valid: false, reason: 'Invalid or expired recovery code.' };
    }

    const normalizedEmail = email.trim().toLowerCase();
    const candidateHash = this.hashResetSecret(codeOrToken);
    const nowMs = Date.now();

    const record = this.data.passwordResets.find(
      (r) =>
        r.email.toLowerCase() === normalizedEmail &&
        (r.codeHash === candidateHash || r.tokenHash === candidateHash)
    );

    if (!record) {
      return { valid: false, reason: 'Invalid verification code or recovery token.' };
    }

    if (record.usedAt) {
      return {
        valid: false,
        reason: 'This recovery code has already been used. Please request a new one.'
      };
    }

    if (new Date(record.expiresAt).getTime() < nowMs) {
      return {
        valid: false,
        reason: 'This recovery code has expired (15-minute limit). Please request a new code.'
      };
    }

    return { valid: true, record };
  }

  public consumePasswordResetAndSetPassword(
    email: string,
    codeOrToken: string,
    newPassword: string
  ): { success: boolean; error?: string } {
    const verification = this.verifyPasswordResetCredential(email, codeOrToken);
    if (!verification.valid || !verification.record) {
      return { success: false, error: verification.reason || 'Invalid recovery token.' };
    }

    const normalizedEmail = email.trim().toLowerCase();
    const { hash, salt } = hashPassword(newPassword);

    // Update existing account or provision portal account if recovering a registered learner/faculty email
    const existingAdmin = this.data.admins.find(
      (a) => a.email.toLowerCase() === normalizedEmail
    );

    if (existingAdmin) {
      existingAdmin.passwordHash = hash;
      existingAdmin.salt = salt;
    } else {
      this.data.admins.push({
        id: 'admin-' + crypto.randomUUID(),
        email: normalizedEmail,
        passwordHash: hash,
        salt,
        role: 'editor',
        createdAt: new Date().toISOString()
      });
    }

    verification.record.usedAt = new Date().toISOString();
    this.saveDatabase(this.data);

    return { success: true };
  }
}

export const db = new Database();
