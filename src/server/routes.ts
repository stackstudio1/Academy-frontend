import { Router, Request, Response } from 'express';
import { db, verifyPassword } from './db';
import {
  COOKIE_NAME,
  createSessionToken,
  requireAdminAuth,
  AuthenticatedRequest,
  checkLoginRateLimit,
  recordFailedLogin,
  recordSuccessfulLogin
} from './auth';
import { EnquiryStatus } from '../types';
import {
  sendPasswordResetEmail,
  sendPasswordChangedConfirmationEmail
} from './emailService';

export const apiRouter = Router();

// Submission rate limiter for public forms
const submissionTimestamps = new Map<string, number[]>();
function checkSubmissionRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000; // 10 minutes
  const timestamps = (submissionTimestamps.get(ip) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= 10) {
    return false;
  }
  timestamps.push(now);
  submissionTimestamps.set(ip, timestamps);
  return true;
}

// Helper email validation
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Clean string helper
function cleanString(val: unknown, maxLen = 1000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

// -------------------------------------------------------------
// PUBLIC DATA ENDPOINTS
// -------------------------------------------------------------

apiRouter.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

apiRouter.get('/programmes', (_req: Request, res: Response) => {
  const programmes = db.getProgrammes({ publishedOnly: true });
  res.json({ data: programmes });
});

apiRouter.get('/programmes/:slug', (req: Request, res: Response) => {
  const programme = db.getProgrammeBySlug(req.params.slug);
  if (!programme || !programme.published) {
    res.status(404).json({ error: 'Programme not found or not published' });
    return;
  }
  res.json({ data: programme });
});

apiRouter.get('/workshops', (_req: Request, res: Response) => {
  const workshops = db.getWorkshops({ publishedOnly: true });
  res.json({ data: workshops });
});

apiRouter.get('/workshops/:slug', (req: Request, res: Response) => {
  const workshop = db.getWorkshopBySlug(req.params.slug);
  if (!workshop || !workshop.published) {
    res.status(404).json({ error: 'Workshop format not found or not published' });
    return;
  }
  res.json({ data: workshop });
});

apiRouter.get('/resources', (_req: Request, res: Response) => {
  const resources = db.getResources({ publishedOnly: true });
  res.json({ data: resources });
});

apiRouter.get('/resources/:slug', (req: Request, res: Response) => {
  const resource = db.getResourceBySlug(req.params.slug);
  if (!resource || !resource.published) {
    res.status(404).json({ error: 'Resource article not found or not published' });
    return;
  }
  res.json({ data: resource });
});

apiRouter.get('/learning-paths', (_req: Request, res: Response) => {
  res.json({ data: db.getLearningPaths() });
});

apiRouter.get('/projects', (_req: Request, res: Response) => {
  res.json({ data: db.getSampleProjects() });
});

apiRouter.get('/settings', (_req: Request, res: Response) => {
  res.json({ data: db.getSettings() });
});

// -------------------------------------------------------------
// FORM SUBMISSION ENDPOINTS (Validated, Honeypot-guarded, Persisted)
// -------------------------------------------------------------

// 1. Corporate Training Enquiry
apiRouter.post('/enquiries/corporate', (req: Request, res: Response) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';

  if (!checkSubmissionRateLimit(ip)) {
    res.status(429).json({ error: 'Too many submissions. Please wait a few minutes before trying again.' });
    return;
  }

  // Honeypot check
  if (req.body.website_hp) {
    res.status(200).json({ success: true, message: 'Enquiry received.' });
    return;
  }

  const fullName = cleanString(req.body.fullName, 120);
  const email = cleanString(req.body.email, 160);
  const phone = cleanString(req.body.phone, 40);
  const organisation = cleanString(req.body.organisation, 200);
  const role = cleanString(req.body.role, 120);
  const teamSizeRange = cleanString(req.body.teamSizeRange, 80);
  const topicsOfInterest = Array.isArray(req.body.topicsOfInterest)
    ? req.body.topicsOfInterest.map((t: unknown) => cleanString(t, 100)).filter(Boolean)
    : [];
  const currentSkillLevel = cleanString(req.body.currentSkillLevel, 80);
  const preferredDeliveryMode = cleanString(req.body.preferredDeliveryMode, 50) as 'Online' | 'Onsite' | 'Hybrid';
  const location = cleanString(req.body.location, 160);
  const preferredTimeframe = cleanString(req.body.preferredTimeframe, 120);
  const goalsAndRequirements = cleanString(req.body.goalsAndRequirements, 3000);
  const budgetRange = cleanString(req.body.budgetRange, 100);
  const marketingConsent = Boolean(req.body.marketingConsent);

  if (!fullName || !email || !organisation || !goalsAndRequirements) {
    res.status(400).json({ error: 'Please provide full name, work email, organisation name, and your training goals.' });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid work email address.' });
    return;
  }

  const saved = db.saveCorporateEnquiry({
    type: 'corporate',
    fullName,
    email,
    phone,
    organisation,
    role,
    teamSizeRange: teamSizeRange || '1-10',
    topicsOfInterest,
    currentSkillLevel: currentSkillLevel || 'Mixed',
    preferredDeliveryMode: preferredDeliveryMode || 'Hybrid',
    location,
    preferredTimeframe: preferredTimeframe || 'Next 30-60 days',
    goalsAndRequirements,
    budgetRange,
    ipAddress: ip,
    marketingConsent
  });

  res.status(201).json({
    success: true,
    referenceNumber: saved.referenceNumber,
    message: 'Corporate training proposal request received successfully. Our academic and corporate relations team will review your requirements.',
    emailNotificationStatus: saved.emailNotificationStatus
  });
});

// 2. College Training Enquiry
apiRouter.post('/enquiries/college', (req: Request, res: Response) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';

  if (!checkSubmissionRateLimit(ip)) {
    res.status(429).json({ error: 'Too many submissions. Please wait a few minutes before trying again.' });
    return;
  }

  // Honeypot
  if (req.body.website_hp) {
    res.status(200).json({ success: true, message: 'Enquiry received.' });
    return;
  }

  const fullName = cleanString(req.body.fullName, 120);
  const email = cleanString(req.body.email, 160);
  const phone = cleanString(req.body.phone, 40);
  const institutionName = cleanString(req.body.institutionName, 200);
  const role = cleanString(req.body.role, 120);
  const department = cleanString(req.body.department, 160);
  const participantCountRange = cleanString(req.body.participantCountRange, 80);
  const topicsOfInterest = Array.isArray(req.body.topicsOfInterest)
    ? req.body.topicsOfInterest.map((t: unknown) => cleanString(t, 100)).filter(Boolean)
    : [];
  const preferredDeliveryMode = cleanString(req.body.preferredDeliveryMode, 50) as 'Online' | 'Onsite' | 'Hybrid';
  const location = cleanString(req.body.location, 160);
  const preferredDates = cleanString(req.body.preferredDates, 120);
  const requirements = cleanString(req.body.requirements, 3000);
  const marketingConsent = Boolean(req.body.marketingConsent);

  if (!fullName || !email || !institutionName || !requirements) {
    res.status(400).json({ error: 'Please provide contact person name, institutional email, institution name, and workshop requirements.' });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  const saved = db.saveCollegeEnquiry({
    type: 'college',
    fullName,
    email,
    phone,
    institutionName,
    role,
    department,
    participantCountRange: participantCountRange || '30-60 students',
    topicsOfInterest,
    preferredDeliveryMode: preferredDeliveryMode || 'Onsite',
    location,
    preferredDates,
    requirements,
    ipAddress: ip,
    marketingConsent
  });

  res.status(201).json({
    success: true,
    referenceNumber: saved.referenceNumber,
    message: 'Institutional workshop request received successfully. We will follow up to coordinate curriculum alignment and schedules.',
    emailNotificationStatus: saved.emailNotificationStatus
  });
});

// 3. Programme-specific Enquiry
apiRouter.post('/enquiries/programme', (req: Request, res: Response) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';

  if (!checkSubmissionRateLimit(ip)) {
    res.status(429).json({ error: 'Too many submissions. Please wait a few minutes before trying again.' });
    return;
  }

  if (req.body.website_hp) {
    res.status(200).json({ success: true, message: 'Enquiry received.' });
    return;
  }

  const fullName = cleanString(req.body.fullName, 120);
  const email = cleanString(req.body.email, 160);
  const phone = cleanString(req.body.phone, 40);
  const programmeSlug = cleanString(req.body.programmeSlug, 120);
  const programmeTitle = cleanString(req.body.programmeTitle, 200);
  const participantProfile = cleanString(req.body.participantProfile, 200);
  const preferredMode = cleanString(req.body.preferredMode, 50) as 'Online' | 'Onsite' | 'Hybrid';
  const preferredTimeline = cleanString(req.body.preferredTimeline, 100);
  const questionsOrRequirements = cleanString(req.body.questionsOrRequirements, 2000);
  const marketingConsent = Boolean(req.body.marketingConsent);

  if (!fullName || !email || !programmeSlug) {
    res.status(400).json({ error: 'Please provide full name, email, and the programme you are enquiring about.' });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  const saved = db.saveProgrammeEnquiry({
    type: 'programme',
    fullName,
    email,
    phone,
    programmeSlug,
    programmeTitle: programmeTitle || programmeSlug,
    participantProfile: participantProfile || 'Professional / Student',
    preferredMode: preferredMode || 'Online',
    preferredTimeline: preferredTimeline || 'Upcoming batch',
    questionsOrRequirements: questionsOrRequirements || 'Interested in curriculum details and batch schedule.',
    ipAddress: ip,
    marketingConsent
  });

  res.status(201).json({
    success: true,
    referenceNumber: saved.referenceNumber,
    message: 'Course enquiry submitted successfully. We will share schedule and availability details for this programme.',
    emailNotificationStatus: saved.emailNotificationStatus
  });
});

// 4. General Enquiry
apiRouter.post('/enquiries/general', (req: Request, res: Response) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';

  if (!checkSubmissionRateLimit(ip)) {
    res.status(429).json({ error: 'Too many submissions. Please wait a few minutes before trying again.' });
    return;
  }

  if (req.body.website_hp) {
    res.status(200).json({ success: true, message: 'Message received.' });
    return;
  }

  const fullName = cleanString(req.body.fullName, 120);
  const email = cleanString(req.body.email, 160);
  const phone = cleanString(req.body.phone, 40);
  const subject = cleanString(req.body.subject, 200);
  const message = cleanString(req.body.message, 3000);
  const marketingConsent = Boolean(req.body.marketingConsent);

  if (!fullName || !email || !message) {
    res.status(400).json({ error: 'Please provide your full name, email, and message.' });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  const saved = db.saveGeneralEnquiry({
    type: 'general',
    fullName,
    email,
    phone,
    subject: subject || 'General Academy Enquiry',
    message,
    ipAddress: ip,
    marketingConsent
  });

  res.status(201).json({
    success: true,
    referenceNumber: saved.referenceNumber,
    message: 'Message received successfully. Our team will review your note and respond promptly.',
    emailNotificationStatus: saved.emailNotificationStatus
  });
});

// 5. Workshop Interest Registration
apiRouter.post('/workshops/register-interest', (req: Request, res: Response) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';

  if (!checkSubmissionRateLimit(ip)) {
    res.status(429).json({ error: 'Too many submissions. Please wait a few minutes before trying again.' });
    return;
  }

  if (req.body.website_hp) {
    res.status(200).json({ success: true, message: 'Registration received.' });
    return;
  }

  const fullName = cleanString(req.body.fullName, 120);
  const email = cleanString(req.body.email, 160);
  const phone = cleanString(req.body.phone, 40);
  const workshopSlug = cleanString(req.body.workshopSlug, 120);
  const workshopTitle = cleanString(req.body.workshopTitle, 200);
  const organisationOrCollege = cleanString(req.body.organisationOrCollege, 200);
  const roleOrStudyYear = cleanString(req.body.roleOrStudyYear, 120);
  const preferredMode = cleanString(req.body.preferredMode, 50) as 'Online' | 'Onsite' | 'Hybrid';
  const preferredMonthYear = cleanString(req.body.preferredMonthYear, 100);
  const notes = cleanString(req.body.notes, 1000);

  if (!fullName || !email || !workshopSlug) {
    res.status(400).json({ error: 'Please provide your name, email, and selected workshop format.' });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  const saved = db.saveWorkshopInterest({
    fullName,
    email,
    phone,
    workshopSlug,
    workshopTitle: workshopTitle || workshopSlug,
    organisationOrCollege: organisationOrCollege || 'Independent Professional / Student',
    roleOrStudyYear: roleOrStudyYear || '',
    preferredMode: preferredMode || 'Hybrid',
    preferredMonthYear: preferredMonthYear || 'Next Available Batch',
    notes
  });

  res.status(201).json({
    success: true,
    referenceNumber: saved.referenceNumber,
    message: `Interest recorded successfully for "${saved.workshopTitle}". Your registration reference is ${saved.referenceNumber}. You will receive batch notifications once schedules are confirmed.`,
    emailNotificationStatus: saved.emailNotificationStatus
  });
});

// -------------------------------------------------------------
// ADMIN AUTHENTICATION
// -------------------------------------------------------------

apiRouter.post('/admin/login', (req: Request, res: Response) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const rateLimit = checkLoginRateLimit(ip);

  if (!rateLimit.allowed) {
    res.status(429).json({
      error: `Too many failed login attempts. Please wait ${rateLimit.waitMinutes || 15} minutes before trying again.`
    });
    return;
  }

  const email = cleanString(req.body.email, 160);
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  const admin = db.findAdminByEmail(email);
  if (!admin || !verifyPassword(password, admin.passwordHash, admin.salt)) {
    recordFailedLogin(ip);
    res.status(401).json({ error: 'Invalid credentials. Access restricted to authorized academy personnel.' });
    return;
  }

  recordSuccessfulLogin(ip);
  const token = createSessionToken(admin.id, admin.email);

  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  });

  res.json({
    success: true,
    token,
    user: {
      id: admin.id,
      email: admin.email,
      role: admin.role
    }
  });
});

apiRouter.post('/admin/logout', (_req: Request, res: Response) => {
  res.clearCookie(COOKIE_NAME);
  res.json({ success: true, message: 'Logged out successfully.' });
});

apiRouter.get('/admin/me', requireAdminAuth, (req: AuthenticatedRequest, res: Response) => {
  const admin = db.findAdminByEmail(req.adminUser!.email);
  if (!admin) {
    res.status(404).json({ error: 'Admin account not found.' });
    return;
  }
  res.json({
    user: {
      id: admin.id,
      email: admin.email,
      role: admin.role
    }
  });
});

// -------------------------------------------------------------
// PASSWORD RESET & CREDENTIAL RECOVERY (Connected to Email Service)
// -------------------------------------------------------------

const resetRateLimits = new Map<string, number[]>();
function checkPasswordResetRateLimit(key: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000; // 10 minutes
  const recent = (resetRateLimits.get(key) || []).filter((t) => now - t < windowMs);
  if (recent.length >= 5) {
    const oldest = recent[0];
    const retryAfterSeconds = Math.max(10, Math.ceil((windowMs - (now - oldest)) / 1000));
    return { allowed: false, retryAfterSeconds };
  }
  recent.push(now);
  resetRateLimits.set(key, recent);
  return { allowed: true };
}

apiRouter.post('/auth/password-reset/request', async (req: Request, res: Response) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const email = cleanString(req.body.email, 160).toLowerCase();

  // Honeypot guard
  if (req.body.website_hp) {
    res.status(200).json({
      success: true,
      message: 'If an account is associated with this email address, a password recovery code has been sent.'
    });
    return;
  }

  if (!email || !isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  const rateCheck = checkPasswordResetRateLimit(`${ip}:${email}`);
  if (!rateCheck.allowed) {
    res.status(429).json({
      error: `Too many recovery requests for this address. Please wait ${rateCheck.retryAfterSeconds} seconds before requesting another code.`,
      retryAfterSeconds: rateCheck.retryAfterSeconds
    });
    return;
  }

  try {
    const expiresInMinutes = 15;
    const { record, rawToken, verificationCode } = db.createPasswordResetRequest(
      email,
      ip,
      expiresInMinutes
    );

    const dispatchResult = await sendPasswordResetEmail({
      to: email,
      verificationCode,
      resetToken: rawToken,
      expiresInMinutes,
      ipAddress: ip
    });

    db.updatePasswordResetDelivery(record.id, {
      messageId: dispatchResult.messageId,
      provider: dispatchResult.provider
    });

    res.status(200).json({
      success: true,
      message: `A 6-digit verification code and recovery link have been dispatched to ${email}.`,
      delivery: {
        provider: dispatchResult.provider,
        messageId: dispatchResult.messageId,
        timestamp: dispatchResult.timestamp,
        expiresAt: record.expiresAt,
        expiresInMinutes,
        ...(dispatchResult.devPreview ? { devPreview: dispatchResult.devPreview } : {})
      }
    });
  } catch (err) {
    console.error('Password reset request error:', err);
    res.status(500).json({
      error: 'Unable to dispatch recovery email at this time. Please try again shortly.'
    });
  }
});

apiRouter.post('/auth/password-reset/verify', (req: Request, res: Response) => {
  const email = cleanString(req.body.email, 160).toLowerCase();
  const codeOrToken = cleanString(req.body.code || req.body.token, 128);

  if (!email || !isValidEmail(email)) {
    res.status(400).json({ error: 'Valid email address is required.' });
    return;
  }

  if (!codeOrToken) {
    res.status(400).json({ error: 'Please enter your 6-digit verification code or reset token.' });
    return;
  }

  const result = db.verifyPasswordResetCredential(email, codeOrToken);
  if (!result.valid) {
    res.status(400).json({ error: result.reason || 'Invalid or expired verification code.' });
    return;
  }

  res.status(200).json({
    success: true,
    verified: true,
    expiresAt: result.record?.expiresAt
  });
});

apiRouter.post('/auth/password-reset/confirm', async (req: Request, res: Response) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const email = cleanString(req.body.email, 160).toLowerCase();
  const codeOrToken = cleanString(req.body.code || req.body.token, 128);
  const newPassword = typeof req.body.newPassword === 'string' ? req.body.newPassword : '';

  if (!email || !isValidEmail(email)) {
    res.status(400).json({ error: 'Valid email address is required.' });
    return;
  }

  if (!codeOrToken) {
    res.status(400).json({ error: 'Verification code or reset token is required.' });
    return;
  }

  if (!newPassword || newPassword.length < 8) {
    res.status(400).json({ error: 'New password must be at least 8 characters long.' });
    return;
  }

  const updateResult = db.consumePasswordResetAndSetPassword(email, codeOrToken, newPassword);
  if (!updateResult.success) {
    res.status(400).json({ error: updateResult.error || 'Unable to reset password.' });
    return;
  }

  // Clear any lockouts for this IP so the user can immediately sign in
  recordSuccessfulLogin(ip);

  // Send confirmation email asynchronously
  sendPasswordChangedConfirmationEmail({
    to: email,
    ipAddress: ip
  }).catch((err) => {
    console.error('Failed to send password changed confirmation email:', err);
  });

  res.status(200).json({
    success: true,
    message: 'Your password has been updated. You can now sign in with your new credentials.'
  });
});

// -------------------------------------------------------------
// ADMIN PROTECTED MANAGEMENT ENDPOINTS
// -------------------------------------------------------------

apiRouter.get('/admin/enquiries', requireAdminAuth, (req: Request, res: Response) => {
  const status = typeof req.query.status === 'string' ? req.query.status : undefined;
  const type = typeof req.query.type === 'string' ? req.query.type : undefined;
  const search = typeof req.query.search === 'string' ? req.query.search : undefined;

  const list = db.getEnquiries({ status, type, search });
  res.json({ data: list, count: list.length });
});

apiRouter.patch('/admin/enquiries/:id', requireAdminAuth, (req: Request, res: Response) => {
  const id = req.params.id;
  const status = req.body.status as EnquiryStatus;
  const note = typeof req.body.internalNote === 'string' ? req.body.internalNote.trim() : undefined;

  const validStatuses: EnquiryStatus[] = ['New', 'Contacted', 'Proposal Sent', 'Closed'];
  if (status && !validStatuses.includes(status)) {
    res.status(400).json({ error: 'Invalid status. Must be New, Contacted, Proposal Sent, or Closed.' });
    return;
  }

  const updated = db.updateEnquiryStatus(id, status, note);
  if (!updated) {
    res.status(404).json({ error: 'Enquiry not found.' });
    return;
  }

  res.json({ success: true, data: updated });
});

apiRouter.get('/admin/enquiries/export-csv', requireAdminAuth, (req: Request, res: Response) => {
  const status = typeof req.query.status === 'string' ? req.query.status : undefined;
  const type = typeof req.query.type === 'string' ? req.query.type : undefined;

  const csv = db.exportEnquiriesCSV({ status, type });
  const filename = `mindwash-academy-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(csv);
});

apiRouter.get('/admin/workshop-registrations', requireAdminAuth, (_req: Request, res: Response) => {
  const registrations = db.getWorkshopRegistrations();
  res.json({ data: registrations, count: registrations.length });
});

apiRouter.patch('/admin/workshop-registrations/:id', requireAdminAuth, (req: Request, res: Response) => {
  const id = req.params.id;
  const status = req.body.status as EnquiryStatus;

  const validStatuses: EnquiryStatus[] = ['New', 'Contacted', 'Proposal Sent', 'Closed'];
  if (status && !validStatuses.includes(status)) {
    res.status(400).json({ error: 'Invalid status.' });
    return;
  }

  const updated = db.updateWorkshopRegistrationStatus(id, status);
  if (!updated) {
    res.status(404).json({ error: 'Registration not found.' });
    return;
  }

  res.json({ success: true, data: updated });
});

apiRouter.patch('/admin/programmes/:id', requireAdminAuth, (req: Request, res: Response) => {
  const id = req.params.id;
  const updates = req.body;
  const updated = db.updateProgramme(id, updates);
  if (!updated) {
    res.status(404).json({ error: 'Programme not found.' });
    return;
  }
  res.json({ success: true, data: updated });
});

apiRouter.patch('/admin/workshops/:id', requireAdminAuth, (req: Request, res: Response) => {
  const id = req.params.id;
  const updates = req.body;
  const updated = db.updateWorkshop(id, updates);
  if (!updated) {
    res.status(404).json({ error: 'Workshop format not found.' });
    return;
  }
  res.json({ success: true, data: updated });
});

apiRouter.patch('/admin/resources/:id', requireAdminAuth, (req: Request, res: Response) => {
  const id = req.params.id;
  const updates = req.body;
  const updated = db.updateResource(id, updates);
  if (!updated) {
    res.status(404).json({ error: 'Resource article not found.' });
    return;
  }
  res.json({ success: true, data: updated });
});

apiRouter.patch('/admin/settings', requireAdminAuth, (req: Request, res: Response) => {
  const updates = req.body;
  const updated = db.updateSettings(updates);
  res.json({ success: true, data: updated });
});
