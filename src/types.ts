export type AppTab = 'chat' | 'image' | 'video' | 'movie' | 'exam' | 'business' | 'erp' | 'ebook' | 'podcast' | 'workflows' | 'security' | 'safety' | 'chess' | 'sports' | 'futuristic' | 'cognitive' | 'templates' | 'saved';
export type AppLanguage = 'ta' | 'en';
export type SpeakingLanguage = 'ta' | 'en' | 'hi';
export type AvatarTone = 'professional' | 'friendly' | 'educational' | 'energetic';

export interface DubbingResult {
  originalScript: string;
  translatedScript: string;
  targetLang: SpeakingLanguage;
  tone: AvatarTone;
  phoneticGuide?: string;
  subtitles?: string[];
}

export interface HomeworkCorrection {
  questionNum: number;
  question: string;
  studentAnswer: string;
  isCorrect: boolean;
  correctAnswer: string;
  explanation: string;
}

export interface HomeworkEvaluation {
  ocrExtractedText: string;
  overallScore: string;
  gradeBadge: string;
  subject: string;
  teacherFeedback: string;
  corrections: HomeworkCorrection[];
}

export interface QuizQuestionItem {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface FlashcardItem {
  id: number;
  front: string;
  back: string;
  category: string;
}

export interface QuizData {
  quizTitle: string;
  topic: string;
  questions: QuizQuestionItem[];
  flashcards: FlashcardItem[];
}

export interface ClonedVoice {
  id: string;
  name: string;
  sampleAudioUrl?: string;
  recordedDate: string;
  pitch: number;
  rate: number;
  language: SpeakingLanguage;
}

export interface ShareContent {
  title: string;
  text: string;
  url?: string;
}

export interface BusinessPresenter {
  id: string;
  name: string;
  gender: 'male' | 'female';
  titleTa: string;
  titleEn: string;
  roleTa: string;
  roleEn: string;
  avatarUrl: string;
  voiceGender: 'male' | 'female';
}

export interface BusinessPlan {
  businessName: string;
  category: string;
  executiveSummary: string;
  marketingStrategy: string[];
  salesFunnelSteps: string[];
  promoAdScript: string;
  pitchDeckSlides: { slideNumber: number; title: string; bulletPoints: string[] }[];
  targetAudience: string;
  estimatedBudget: string;
}

export interface AvatarTeacher {
  id: string;
  name: string;
  gender: 'male' | 'female';
  titleTa: string;
  titleEn: string;
  specialtyTa: string;
  specialtyEn: string;
  avatarUrl: string;
  voiceGender: 'male' | 'female';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamLesson {
  topic: string;
  examCategory: string;
  explanation: string;
  keyPoints: string[];
  stepByStepSolution?: string;
  quiz: QuizQuestion[];
  avatarScript: string;
  blackboardSummary: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  attachment?: {
    name: string;
    type: string;
    base64: string;
    previewUrl: string;
  };
  isCode?: boolean;
}

export interface GeneratedImage {
  id: string;
  prompt: string;
  style: string;
  aspectRatio: string;
  imageUrl: string;
  engine: 'pollinations' | 'gemini';
  timestamp: string;
  isFavorite?: boolean;
}

export interface GeneratedVideo {
  id: string;
  prompt: string;
  aspectRatio: string;
  resolution: string;
  operationName?: string;
  videoUrl?: string;
  imageUrl?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  timestamp: string;
  isFavorite?: boolean;
}

export interface MovieScene {
  sceneNumber: number;
  heading: string;
  narration: string;
  visualPrompt: string;
  dialogue?: string;
  videoUrl?: string;
  imageUrl?: string;
  cameraAngle?: string;
  isUploadedVideo?: boolean;
  uploadedFileName?: string;
  status?: 'pending' | 'generating' | 'completed' | 'failed';
}

export interface MovieProject {
  id: string;
  title: string;
  genre: string;
  synopsis: string;
  characterAnchor: string;
  dubLanguage?: string;
  bgMusicTrack?: 'none' | 'epic' | 'ambient' | 'cyberpunk' | 'folk' | 'suspense';
  scenes: MovieScene[];
  createdAt: string;
}

export interface CodeTemplate {
  id: string;
  titleTa: string;
  titleEn: string;
  category: 'school' | 'social' | 'logo' | 'thumbnail' | 'react' | 'python' | 'html' | 'api' | 'sql' | 'ai';
  descriptionTa: string;
  descriptionEn: string;
  promptTa: string;
  promptEn: string;
  codeSnippet?: string;
}

export interface WatermarkedDocument {
  id: string;
  docType: 'school_notice' | 'fee_receipt' | 'certificate' | 'identity_card';
  title: string;
  recipientName: string;
  issueDate: string;
  digitalSignatureHash: string;
  qrVerificationUrl: string;
  content: string;
  watermarkSeal: string;
  isVerifiedAuthentic: boolean;
}

export interface DeepfakeAnalysisResult {
  isDeepfake: boolean;
  confidenceScore: number; // 0-100
  authenticityGrade: 'GENUINE_ORIGINAL' | 'SUSPECTED_DEEPFAKE' | 'HIGH_RISK_FORGERY';
  detectedArtifacts: string[];
  facialSymmetryScore: number;
  metadataStatus: string;
  summaryTa: string;
  summaryEn: string;
}

export interface PhishingCheckResult {
  isPhishing: boolean;
  riskScore: number; // 0-100
  threatLevel: 'SAFE' | 'SUSPICIOUS' | 'DANGEROUS_PHISHING';
  suspiciousUrlsFound: string[];
  phishingTriggers: string[];
  scamType: string;
  adviceTa: string;
  adviceEn: string;
}

export interface SecurityAlert {
  id: string;
  titleTa: string;
  titleEn: string;
  descriptionTa: string;
  descriptionEn: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: 'identity' | 'phishing' | 'deepfake' | 'privacy';
  date: string;
  actionRequired?: string;
}

export interface MfaConfig {
  isEnabled: boolean;
  mfaType: 'pin' | 'biometric' | 'otp';
  pinCode?: string;
  isAppLocked: boolean;
  lastAuthenticated?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relation: string;
  isPrimary: boolean;
}

export interface LiveLocationSession {
  sessionId: string;
  isSharingActive: boolean;
  userConsented: boolean;
  latitude: number;
  longitude: number;
  accuracyMeters: number;
  speedKmH?: number;
  placeAddress?: string;
  startedAt: string;
  expiresInMinutes: number;
  shareableLink: string;
}

export interface PhoneAuthUser {
  phoneNumber: string;
  countryCode: string;
  isVerified: boolean;
  otpSentAt?: string;
  verifiedAt?: string;
}

export interface SosAlertPayload {
  id: string;
  timestamp: string;
  latitude: number;
  longitude: number;
  googleMapsUrl: string;
  batteryLevel?: number;
  customMessage: string;
  sentToContacts: EmergencyContact[];
  status: 'SENT' | 'BROADCASTING' | 'CANCELLED';
}

// 1. ERP & Management Suite Interfaces
export interface SchoolFeeNotice {
  id: string;
  studentName: string;
  rollNo: string;
  gradeClass: string;
  totalAmount: number;
  dueDate: string;
  schoolName: string;
  noticeMessage: string;
  academicTerm: string;
  isPaid?: boolean;
}

export interface StudentSubjectMark {
  subjectName: string;
  marksObtained: number;
  maxMarks: number;
  grade: string;
}

export interface StudentReportCard {
  id: string;
  studentName: string;
  rollNo: string;
  className: string;
  academicYear: string;
  subjects: StudentSubjectMark[];
  attendancePercent: number;
  conductRemark: string;
  teacherName: string;
  totalMarks: number;
  overallGrade: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  qty: number;
  unitPrice: number;
  total: number;
}

export interface StoreInvoiceReceipt {
  id: string;
  storeName: string;
  invoiceNo: string;
  date: string;
  customerName: string;
  customerPhone: string;
  items: InvoiceItem[];
  subtotal: number;
  gstRatePercent: number;
  gstAmount: number;
  grandTotal: number;
}

// 2. Multi-Page E-Book & PDF Creator Interfaces
export interface EbookChapter {
  chapterNumber: number;
  title: string;
  subtitle?: string;
  content: string;
  keyTakeaways: string[];
  imageUrl?: string;
}

export interface EbookDocument {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  category: 'educational' | 'business' | 'literature' | 'tech';
  totalPages: number;
  coverImageUrl: string;
  chapters: EbookChapter[];
  createdAt: string;
}

// 3. Audio Podcast & Lesson Studio Interfaces
export interface PodcastDialogue {
  id: string;
  speaker: 'Host A' | 'Host B';
  speakerName: string;
  text: string;
  timestamp: string;
  soundCue?: string;
}

export interface PodcastShow {
  id: string;
  topic: string;
  title: string;
  language: AppLanguage;
  hostAName: string;
  hostBName: string;
  durationEstimate: string;
  script: PodcastDialogue[];
  createdAt: string;
}

// 5. Scheduled AI Workflows Interfaces
export interface ScheduledWorkflow {
  id: string;
  title: string;
  description: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  scheduledTime: string;
  promptText: string;
  category: 'quote' | 'exam' | 'sales' | 'news' | 'custom';
  isActive: boolean;
  lastRunAt?: string;
  executionCount: number;
  lastOutput?: string;
}

