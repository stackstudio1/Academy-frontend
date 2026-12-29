export type TargetAudience = 
  | 'corporate' 
  | 'colleges' 
  | 'professionals' 
  | 'students' 
  | 'all';

export type ProgrammeLevel = 
  | 'Beginner' 
  | 'Intermediate' 
  | 'Advanced' 
  | 'All Levels'
  | 'Beginner to Intermediate'
  | 'Intermediate to Advanced';

export type DeliveryMode = 'Online' | 'Onsite' | 'Hybrid';

export interface CurriculumModule {
  number: number;
  title: string;
  durationEstimate?: string;
  topics: string[];
  handsOnActivity: string;
}

export interface Programme {
  id: string;
  slug: string;
  title: string;
  category: 'GenAI & Automation' | 'Data & Analytics' | 'Machine Learning & AI' | 'Software Engineering';
  audience: string;
  audienceType: 'corporate' | 'colleges' | 'professionals' | 'mixed' | 'all';
  level: ProgrammeLevel;
  deliveryModes: DeliveryMode[];
  tagline: string;
  overview: string;
  prerequisites: string[];
  learningOutcomes: string[];
  curriculum: CurriculumModule[];
  practicalExercises: string[];
  sampleProjects: {
    title: string;
    description: string;
    deliverable: string;
  }[];
  toolsUsed: string[];
  assessmentApproach: string;
  certificateNote: string;
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedProgrammes?: string[]; // slugs
  published: boolean;
  featured: boolean;
}

export interface WorkshopFormat {
  id: string;
  slug: string;
  title: string;
  durationLabel: string; // e.g. "Half-day (3-4 hrs)", "1-Day Intensive (6-7 hrs)", "2-Day Hands-on Bootcamp"
  audience: string;
  targetGroup: 'corporate' | 'college' | 'both';
  deliveryMode: DeliveryMode[];
  overview: string;
  prerequisites: string[];
  agenda: {
    timing: string;
    sessionTitle: string;
    description: string;
  }[];
  learningOutcomes: string[];
  toolsUsed: string[];
  trainer: {
    name: string;
    title: string;
    qualification: string;
  };
  sampleOutline: string;
  status: 'available_on_request' | 'upcoming_batch' | 'completed';
  confirmedDates?: string;
  capacity?: string;
  published: boolean;
}

export interface LearningPath {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  audience: string;
  prerequisites: string;
  milestones: {
    phase: string;
    title: string;
    recommendedProgrammes: string[];
    outcomes: string[];
  }[];
  expectedOutcome: string;
}

export interface SampleProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  problemStatement: string;
  learningObjectives: string[];
  toolsAndStack: string[];
  expectedDemonstration: string;
  targetAudience: string;
}

export interface ResourceArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  author: {
    name: string;
    title: string;
    qualification: string;
  };
  publishedDate: string;
  readingTimeMinutes: number;
  category: string;
  content: string; // Markdown / formatted HTML paragraphs
  keyTakeaways: string[];
  relatedResources?: string[];
  published: boolean;
}

export type EnquiryType = 'general' | 'corporate' | 'college' | 'programme' | 'workshop';

export type EnquiryStatus = 'New' | 'Contacted' | 'Proposal Sent' | 'Closed';

export interface BaseEnquiry {
  id: string;
  referenceNumber: string;
  type: EnquiryType;
  fullName: string;
  email: string;
  phone?: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
  internalNotes?: string[];
  emailNotificationStatus: 'sent' | 'unconfigured_logged' | 'failed';
  ipAddress?: string;
  marketingConsent: boolean;
}

export interface CorporateEnquiry extends BaseEnquiry {
  type: 'corporate';
  organisation: string;
  role: string;
  teamSizeRange: string;
  topicsOfInterest: string[];
  currentSkillLevel: string;
  preferredDeliveryMode: DeliveryMode;
  location?: string;
  preferredTimeframe: string;
  goalsAndRequirements: string;
  budgetRange?: string;
}

export interface CollegeEnquiry extends BaseEnquiry {
  type: 'college';
  institutionName: string;
  role: string;
  department: string;
  participantCountRange: string;
  topicsOfInterest: string[];
  preferredDeliveryMode: DeliveryMode;
  location?: string;
  preferredDates?: string;
  requirements: string;
}

export interface ProgrammeEnquiry extends BaseEnquiry {
  type: 'programme';
  programmeSlug: string;
  programmeTitle: string;
  participantProfile: string;
  preferredMode: DeliveryMode;
  preferredTimeline: string;
  questionsOrRequirements: string;
}

export interface GeneralEnquiry extends BaseEnquiry {
  type: 'general';
  subject: string;
  message: string;
}

export interface WorkshopInterestRegistration {
  id: string;
  referenceNumber: string;
  workshopSlug: string;
  workshopTitle: string;
  fullName: string;
  email: string;
  phone?: string;
  organisationOrCollege: string;
  roleOrStudyYear: string;
  preferredMode: DeliveryMode;
  preferredMonthYear: string;
  notes?: string;
  status: EnquiryStatus;
  createdAt: string;
  emailNotificationStatus: 'sent' | 'unconfigured_logged';
}

export type AnyEnquiry = 
  | CorporateEnquiry 
  | CollegeEnquiry 
  | ProgrammeEnquiry 
  | GeneralEnquiry;

export interface SiteSettings {
  contactEmail: string;
  enquiriesEmail: string;
  officialAcademyDomain: string;
  parentCompanyDomain: string;
  founderName: string;
  founderQualification: string;
  founderTitle: string;
  tagline: string;
  verifiedSocials: {
    platform: string;
    url: string;
  }[];
}
