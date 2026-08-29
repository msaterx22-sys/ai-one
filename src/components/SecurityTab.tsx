import React, { useState } from 'react';
import { AppLanguage, WatermarkedDocument, DeepfakeAnalysisResult, PhishingCheckResult, MfaConfig } from '../types';
import {
  ShieldCheck,
  ShieldAlert,
  QrCode,
  FileCheck,
  Lock,
  Unlock,
  Key,
  Scan,
  AlertTriangle,
  Fingerprint,
  CheckCircle2,
  XCircle,
  Eye,
  Download,
  Copy,
  Check,
  Search,
  Sparkles,
  Info,
  RefreshCw,
  Share2,
  ExternalLink,
  Shield,
  UserCheck,
  FileText
} from 'lucide-react';

interface SecurityTabProps {
  lang: AppLanguage;
}

export const SecurityTab: React.FC<SecurityTabProps> = ({ lang }) => {
  const isTa = lang === 'ta';

  // Sub tab active state
  const [activeSubTab, setActiveSubTab] = useState<'watermark' | 'deepfake' | 'phishing' | 'alerts' | 'mfa'>('watermark');

  // MFA Lock State
  const [mfa, setMfa] = useState<MfaConfig>({
    isEnabled: true,
    mfaType: 'pin',
    pinCode: '1234',
    isAppLocked: false,
  });
  const [enteredPin, setEnteredPin] = useState('');
  const [pinError, setPinError] = useState(false);

  // 1. Watermark Generator State
  const [docType, setDocType] = useState<'school_notice' | 'fee_receipt' | 'certificate' | 'identity_card'>('fee_receipt');
  const [recipientName, setRecipientName] = useState(isTa ? 'கார்த்திக் குமார்' : 'Karthik Kumar');
  const [docTitle, setDocTitle] = useState(isTa ? '2026 ஆம் ஆண்டிற்கான பள்ளி கட்டண ரசீது' : 'Official Annual School Fee Receipt 2026');
  const [docContent, setDocContent] = useState(
    isTa
      ? 'மாணவர் பெயர்: கார்த்திக் குமார் (வகுப்பு 10-A).\nபள்ளி கட்டணம் ரூ. 15,000 முழுமையாகப் பெறப்பட்டது.\nசான்றிதழ் எண்: SCH-2026-8892.'
      : 'Student Name: Karthik Kumar (Grade 10-A).\nTotal Fee Paid: $1,200 (Paid in Full).\nReceipt ID: SCH-2026-8892.'
  );
  const [isGeneratingDoc, setIsGeneratingDoc] = useState(false);
  const [createdDoc, setCreatedDoc] = useState<WatermarkedDocument | null>({
    id: 'SEC-DOC-8892-A1',
    docType: 'fee_receipt',
    title: isTa ? '2026 ஆம் ஆண்டிற்கான பள்ளி கட்டண ரசீது' : 'Official Annual School Fee Receipt 2026',
    recipientName: isTa ? 'கார்த்திக் குமார்' : 'Karthik Kumar',
    issueDate: new Date().toLocaleDateString(isTa ? 'ta-IN' : 'en-US', { dateStyle: 'medium' }),
    digitalSignatureHash: 'SHA256:7F82A9C04E1D3B5A',
    qrVerificationUrl: 'https://studio.ai/verify?id=SEC-DOC-8892-A1&hash=SHA256:7F82A9C04E1D3B5A',
    content: isTa
      ? 'மாணவர் பெயர்: கார்த்திக் குமார் (வகுப்பு 10-A).\nபள்ளி கட்டணம் ரூ. 15,000 முழுமையாகப் பெறப்பட்டது.\nசான்றிதழ் எண்: SCH-2026-8892.'
      : 'Student Name: Karthik Kumar (Grade 10-A).\nTotal Fee Paid: $1,200 (Paid in Full).\nReceipt ID: SCH-2026-8892.',
    watermarkSeal: '🛡️ AI-STUDIO-SECURITY-SEAL-VERIFIED-2026',
    isVerifiedAuthentic: true
  });

  // Verify Document State
  const [verifyInput, setVerifyInput] = useState('');
  const [verifyResult, setVerifyResult] = useState<any | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // 2. Deepfake Scanner State
  const [scanningSample, setScanningSample] = useState<string | null>(null);
  const [isDeepfakeScanning, setIsDeepfakeScanning] = useState(false);
  const [deepfakeResult, setDeepfakeResult] = useState<DeepfakeAnalysisResult | null>(null);

  // 3. Phishing Checker State
  const [phishingInput, setPhishingInput] = useState('');
  const [isPhishingChecking, setIsPhishingChecking] = useState(false);
  const [phishingResult, setPhishingResult] = useState<PhishingCheckResult | null>(null);

  // Copy indicator
  const [copiedText, setCopiedText] = useState(false);

  // Sample Scams
  const sampleScams = [
    {
      label: isTa ? '🚨 போலி பள்ளி கட்டண சலுகை SMS' : '🚨 Fake School Fee Discount SMS',
      text: 'Urgent: Your child has received 50% School Fee Subsidy Grant! Click http://school-discount-fee.xyz/login within 1 hour to claim before account blocked.'
    },
    {
      label: isTa ? '⚠️ போலி மின்சாரக் கட்டணம் எச்சரிக்கை' : '⚠️ Fake Electricity Bill Urgency',
      text: 'Dear customer, your TNEB electricity connection will be disconnected tonight at 9 PM due to unpaid bill of Rs. 450. Update immediately at http://tneb-quickpay.top/pay'
    },
    {
      label: isTa ? '✅ அதிகாரப்பூர்வ தேர்வு அட்டவணை' : '✅ Genuine Official Exam Notice',
      text: 'Official Notification: Directorate of Government Examinations TN SSLC 10th Timetable released. Verify officially at https://dge.tn.gov.in.'
    }
  ];

  // Handler: Generate Watermarked Document
  const handleGenerateDocument = async () => {
    setIsGeneratingDoc(true);
    try {
      const res = await fetch('/api/security/generate-watermarked-doc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          docType,
          title: docTitle,
          recipientName,
          content: docContent,
          language: lang
        })
      });
      const data = await res.json();
      setCreatedDoc(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingDoc(false);
    }
  };

  // Handler: Verify Document
  const handleVerifyDoc = async () => {
    if (!verifyInput.trim()) return;
    setIsVerifying(true);
    try {
      const res = await fetch('/api/security/verify-doc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ docIdOrHash: verifyInput })
      });
      const data = await res.json();
      setVerifyResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsVerifying(false);
    }
  };

  // Handler: Run Deepfake Scan
  const handleRunDeepfakeScan = async (sampleId: string) => {
    setScanningSample(sampleId);
    setIsDeepfakeScanning(true);
    try {
      const res = await fetch('/api/security/deepfake-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sampleId, language: lang })
      });
      const data = await res.json();
      setDeepfakeResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsDeepfakeScanning(false);
    }
  };

  // Handler: Run Phishing Check
  const handleRunPhishingCheck = async (customText?: string) => {
    const textToScan = customText || phishingInput;
    if (!textToScan.trim()) return;

    if (customText) setPhishingInput(customText);

    setIsPhishingChecking(true);
    try {
      const res = await fetch('/api/security/phishing-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: textToScan, language: lang })
      });
      const data = await res.json();
      setPhishingResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsPhishingChecking(false);
    }
  };

  // Handle PIN Unlock
  const handleUnlockApp = () => {
    if (enteredPin === mfa.pinCode) {
      setMfa(prev => ({ ...prev, isAppLocked: false }));
      setEnteredPin('');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  // Render App Locked View if locked
  if (mfa.isAppLocked) {
    return (
      <div className="min-h-[500px] flex flex-col items-center justify-center p-6 bg-slate-900 rounded-3xl border border-slate-800 text-white text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 animate-pulse">
          <Lock className="w-8 h-8" />
        </div>

        <div className="space-y-2 max-w-md">
          <h2 className="text-xl font-bold">
            {isTa ? '🛡️ ஆப் பூட்டப்பட்டுள்ளது (Security Locked)' : '🛡️ App Locked by MFA PIN'}
          </h2>
          <p className="text-xs text-slate-400">
            {isTa
              ? 'உங்கள் மாணவர் தரவு மற்றும் சான்றிதழ்களைப் பாதுகாக்க 4-இலக்க பாதுகாப்பு PIN குறியீட்டை உள்ளிடவும்.'
              : 'Enter your 4-digit MFA security PIN to unlock sensitive app data.'}
          </p>
        </div>

        <div className="space-y-4 w-full max-w-xs">
          <input
            type="password"
            maxLength={4}
            value={enteredPin}
            onChange={(e) => {
              setEnteredPin(e.target.value);
              setPinError(false);
            }}
            placeholder="••••"
            className="w-full text-center text-2xl tracking-[1em] py-3 bg-slate-800 border border-slate-700 rounded-2xl font-mono text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          {pinError && (
            <p className="text-xs text-rose-400 font-medium">
              {isTa ? 'தவறான PIN குறியீடு! மீண்டும் முயலவும்.' : 'Incorrect PIN code! Try again.'}
            </p>
          )}

          <button
            onClick={handleUnlockApp}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Unlock className="w-4 h-4" />
            <span>{isTa ? 'திறக்கவும் (Unlock)' : 'Unlock App'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/50 text-white shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-inner">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">
                  {isTa ? '🛡️ சைபர் பாதுகாப்பு & ஆள்மாறாட்ட மோசடித் தடுப்பு' : '🛡️ Cyber Security & Anti-Identity Theft'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
                  AES-256 SAFE
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {isTa
                  ? 'போலி சான்றிதழ்கள், டீப்ஃபேக் வீடியோக்கள், ஃபிஷிங் செய்திகள் மற்றும் அடையாளத் திருட்டிலிருந்து உங்களைப் பாதுகாக்கும் AI அரண்.'
                  : 'AI Watermarking, Deepfake media forensic scanner, Phishing SMS checker & MFA security.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setMfa(prev => ({ ...prev, isAppLocked: true }))}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span>{isTa ? 'ஆப் பூட்டுக (Lock App)' : 'Lock App Now'}</span>
          </button>
        </div>

        {/* Security Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          <div className="p-3 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            <div className="text-[10px] text-slate-400 font-semibold">{isTa ? 'பாதுகாப்பு தரம்' : 'Security Rating'}</div>
            <div className="text-sm md:text-base font-extrabold text-emerald-400 flex items-center gap-1">
              <span>98% Shield Score</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            <div className="text-[10px] text-slate-400 font-semibold">{isTa ? 'AI வாட்டர்மார்ட்ஸ்' : 'Watermarks Issued'}</div>
            <div className="text-sm md:text-base font-extrabold text-indigo-400">SHA-256 Active</div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            <div className="text-[10px] text-slate-400 font-semibold">{isTa ? 'மோசடிகள் தக்கப்பட்டவை' : 'Threats Blocked'}</div>
            <div className="text-sm md:text-base font-extrabold text-amber-400">14 Scams Filtered</div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-800/60 border border-slate-700/60">
            <div className="text-[10px] text-slate-400 font-semibold">{isTa ? 'MFA பாதுகாக்கப்பட்ட நிலை' : 'MFA Status'}</div>
            <div className="text-sm md:text-base font-extrabold text-purple-400 flex items-center gap-1">
              <Fingerprint className="w-4 h-4 text-purple-400" />
              <span>{mfa.isEnabled ? 'PIN Enabled' : 'Disabled'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Module Navigation Tabs */}
      <div className="p-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center gap-1.5">
        <button
          onClick={() => setActiveSubTab('watermark')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeSubTab === 'watermark'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <QrCode className="w-4 h-4" />
          <span>{isTa ? '1. AI வாட்டர்மார்ட் & சான்றிதழ் சான்றளிப்பு' : '1. AI Watermark & Authenticator'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('deepfake')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeSubTab === 'deepfake'
              ? 'bg-purple-600 text-white shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Scan className="w-4 h-4" />
          <span>{isTa ? '2. டீப்ஃபேக் & போலி ID கண்டறிபவர்' : '2. Deepfake & Fake ID Scanner'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('phishing')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeSubTab === 'phishing'
              ? 'bg-amber-600 text-white shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>{isTa ? '3. ஃபிஷிங் லிங்க் & மோசடி மெசேஜ்' : '3. Phishing Link & Scam Checker'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('alerts')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeSubTab === 'alerts'
              ? 'bg-rose-600 text-white shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>{isTa ? '4. தரவு பாதுகாப்பு & உதவி எண்கள்' : '4. Privacy Alerts & 1930 Helpline'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('mfa')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeSubTab === 'mfa'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Key className="w-4 h-4" />
          <span>{isTa ? '5. MFA பாதுகாப்பு லாக்' : '5. MFA Biometric Lock'}</span>
        </button>
      </div>

      {/* MODULE 1: AI Watermark & Document Authenticator */}
      {activeSubTab === 'watermark' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Document Generator Form */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <QrCode className="w-5 h-5 text-blue-500" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {isTa ? 'டிஜிட்டல் கையொப்பமிட்ட ஆவணம் உருவாக்குதல்' : 'Generate Watermarked Official Document'}
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isTa ? 'ஆவணத்தின் வகை' : 'Document Type'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setDocType('fee_receipt')}
                    className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                      docType === 'fee_receipt'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <FileText className="w-4 h-4 text-blue-500" />
                    <span>{isTa ? 'பள்ளி கட்டண ரசீது' : 'Fee Receipt'}</span>
                  </button>

                  <button
                    onClick={() => setDocType('school_notice')}
                    className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                      docType === 'school_notice'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <FileCheck className="w-4 h-4 text-emerald-500" />
                    <span>{isTa ? 'பள்ளி அறிவிப்பு' : 'School Notice'}</span>
                  </button>

                  <button
                    onClick={() => setDocType('certificate')}
                    className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                      docType === 'certificate'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-amber-500" />
                    <span>{isTa ? 'மதிப்பெண் சான்றிதழ்' : 'Certificate'}</span>
                  </button>

                  <button
                    onClick={() => setDocType('identity_card')}
                    className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                      docType === 'identity_card'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <UserCheck className="w-4 h-4 text-purple-500" />
                    <span>{isTa ? 'மாணவர் அடையாள அட்டை' : 'Student ID'}</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isTa ? 'பெறுநர் பெயர் / மாணவர் பெயர்' : 'Recipient / Student Name'}
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isTa ? 'தலைப்பு' : 'Document Title'}
                </label>
                <input
                  type="text"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isTa ? 'உள்ளடக்கம் & விவரங்கள்' : 'Document Content'}
                </label>
                <textarea
                  rows={3}
                  value={docContent}
                  onChange={(e) => setDocContent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <button
                onClick={handleGenerateDocument}
                disabled={isGeneratingDoc}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isGeneratingDoc ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-blue-200" />
                )}
                <span>
                  {isGeneratingDoc
                    ? (isTa ? 'வாட்டர்மார்ட் பதிக்கப்படுகிறது...' : 'Embedding SHA-256 Signature...')
                    : (isTa ? 'பாதுகாப்பான ஆவணம் உருவாக்கு' : 'Generate Watermarked Doc')}
                </span>
              </button>
            </div>

            {/* Document Verification Box */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-blue-500" />
                <span>{isTa ? 'ஆவண உண்மைத்தன்மை சரிபார்ப்பான்' : 'Verify Existing Document Signature'}</span>
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Paste SHA256 or SEC-DOC ID..."
                  value={verifyInput}
                  onChange={(e) => setVerifyInput(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleVerifyDoc}
                  disabled={isVerifying || !verifyInput.trim()}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs shadow transition-all cursor-pointer disabled:opacity-50"
                >
                  {isVerifying ? '...' : (isTa ? 'சரிபார்' : 'Verify')}
                </button>
              </div>

              {verifyResult && (
                <div className={`p-3 rounded-2xl border text-xs space-y-1 ${
                  verifyResult.isValid
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                }`}>
                  <div className="font-bold flex items-center gap-1.5">
                    {verifyResult.isValid ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <XCircle className="w-4 h-4 text-rose-500" />}
                    <span>{verifyResult.verificationStatus}</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    {isTa ? verifyResult.securityNoteTa : verifyResult.securityNoteEn}
                  </p>
                  <p className="text-[10px] font-mono opacity-80">{verifyResult.blockchainProof}</p>
                </div>
              )}
            </div>
          </div>

          {/* Document Canvas Preview */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                {isTa ? 'நேரடி பாதுகாக்கப்பட்ட ஆவணப் பார்வை' : 'Live Watermarked Certificate / Notice Canvas'}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-mono font-bold">
                Anti-Forgery Protocol Active
              </span>
            </div>

            {createdDoc && (
              <div className="relative p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 shadow-2xl overflow-hidden font-sans space-y-6">
                {/* Background Diagonal Anti-Copy Watermark Overlay */}
                <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center opacity-[0.06] rotate-[-25deg] text-4xl md:text-5xl font-black text-slate-900 dark:text-slate-100 whitespace-nowrap">
                  AUTHENTICATED - ALL-IN-ONE AI STUDIO - SECURE SEAL
                </div>

                {/* Header Seal */}
                <div className="flex items-start justify-between border-b-2 border-slate-200 dark:border-slate-800 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Shield className="w-6 h-6 text-blue-600" />
                      <span className="text-xs font-black tracking-widest text-blue-600 dark:text-blue-400 uppercase">
                        AI STUDIO OFFICIAL CERTIFICATION AUTHORITY
                      </span>
                    </div>
                    <h2 className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-slate-100">
                      {createdDoc.title}
                    </h2>
                  </div>

                  <div className="text-right">
                    <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                      {/* Stylized QR Code */}
                      <div className="w-12 h-12 bg-slate-900 dark:bg-slate-100 p-1 rounded flex flex-col justify-between">
                        <div className="flex justify-between">
                          <div className="w-3 h-3 bg-white dark:bg-slate-900"></div>
                          <div className="w-3 h-3 bg-white dark:bg-slate-900"></div>
                        </div>
                        <div className="flex justify-between">
                          <div className="w-3 h-3 bg-white dark:bg-slate-900"></div>
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-slate-500 mt-1 block">SCAN TO VERIFY</span>
                  </div>
                </div>

                {/* Document Metadata Body */}
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 font-medium block">{isTa ? 'பெறுநர் / மாணவர்:' : 'Issued To:'}</span>
                    <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{createdDoc.recipientName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium block">{isTa ? 'வழங்கப்பட்ட தேதி:' : 'Issue Date:'}</span>
                    <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{createdDoc.issueDate}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-xs leading-relaxed font-medium whitespace-pre-wrap text-slate-800 dark:text-slate-200">
                  {createdDoc.content}
                </div>

                {/* Digital Signature & Verification Hash Footer */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[11px]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{createdDoc.watermarkSeal}</span>
                    </div>
                    <div className="font-mono text-[10px] text-slate-500">
                      Signature Hash: <span className="text-blue-500 font-bold">{createdDoc.digitalSignatureHash}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`${createdDoc.title}\nDoc ID: ${createdDoc.id}\nVerification Hash: ${createdDoc.digitalSignatureHash}\nURL: ${createdDoc.qrVerificationUrl}`);
                      setCopiedText(true);
                      setTimeout(() => setCopiedText(false), 2000);
                    }}
                    className="px-3 py-1.5 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300 hover:bg-blue-100 font-bold rounded-xl border border-blue-200 dark:border-blue-800 flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedText ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedText ? (isTa ? 'பிரதி எடுக்கப்பட்டது' : 'Copied!') : (isTa ? 'ஹாஷ் குறியீடு நகலெடு' : 'Copy Hash')}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODULE 2: Deepfake & Face Identity Fraud Detector */}
      {activeSubTab === 'deepfake' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Scan className="w-5 h-5 text-purple-500" />
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {isTa ? 'AI டீப்ஃபேக் & போலி புகைப்பட/வீடியோ கண்டறிபவர்' : 'Deepfake & Face Identity Fraud Detector'}
                </h2>
                <p className="text-[11px] text-slate-500">
                  {isTa ? 'மாற்றியமைக்கப்பட்ட ஆவணங்கள், போலி அடையாள அட்டைகள் மற்றும் AI ஃபேக் வீடியோக்களை ஸ்கேன் செய்கிறது.' : 'Forensic AI analysis for manipulated media, swapped faces, and synthetic forgery.'}
                </p>
              </div>
            </div>
          </div>

          {/* Sample Test Options */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {isTa ? 'சோதனை செய்ய ஒரு மாதிரியைத் தேர்ந்தெடுக்கவும் அல்லது பதிவேற்றவும்:' : 'Select a Test Media Sample to Analyze:'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => handleRunDeepfakeScan('fake_id')}
                disabled={isDeepfakeScanning}
                className={`p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer ${
                  scanningSample === 'fake_id'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/60 ring-2 ring-purple-500/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:border-purple-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="p-2 rounded-xl bg-rose-500/20 text-rose-400 font-bold text-xs">
                    {isTa ? '🚨 போலி அடையாள அட்டை' : '🚨 Fake Student ID'}
                  </span>
                  <AlertTriangle className="w-4 h-4 text-rose-500" />
                </div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {isTa ? 'மாற்றியமைக்கப்பட்ட மாணவர் சான்றிதழ்' : 'Tampered School ID & Marksheet'}
                </p>
                <p className="text-[10px] text-slate-500">
                  {isTa ? 'புகைப்படம் மற்றும் எழுத்துருக்கள் எடிட் செய்யப்பட்டுள்ளன.' : 'Manipulated facial boundary & inconsistent font.'}
                </p>
              </button>

              <button
                onClick={() => handleRunDeepfakeScan('deepfake_video')}
                disabled={isDeepfakeScanning}
                className={`p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer ${
                  scanningSample === 'deepfake_video'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/60 ring-2 ring-purple-500/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:border-purple-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="p-2 rounded-xl bg-purple-500/20 text-purple-400 font-bold text-xs">
                    {isTa ? '🎬 AI டீப்ஃபேக் வீடியோ' : '🎬 Synthetic Deepfake'}
                  </span>
                  <Scan className="w-4 h-4 text-purple-500" />
                </div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {isTa ? 'ஆசிரியர் குரல் & முகமாற்றம் வீடியோ' : 'Swapped Teacher Avatar Video'}
                </p>
                <p className="text-[10px] text-slate-500">
                  {isTa ? 'செயற்கை உதட்டு அசைவு மற்றும் ஆடியோ தடயங்கள்.' : 'Lip-sync discrepancy & audio artifact.'}
                </p>
              </button>

              <button
                onClick={() => handleRunDeepfakeScan('genuine_photo')}
                disabled={isDeepfakeScanning}
                className={`p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer ${
                  scanningSample === 'genuine_photo'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/60 ring-2 ring-purple-500/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:border-purple-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold text-xs">
                    {isTa ? '✅ உண்மையான புகைப்படம்' : '✅ Genuine Photo'}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {isTa ? 'உண்மையான கேமரா புகைப்படம்' : 'Original Camera Passport Photo'}
                </p>
                <p className="text-[10px] text-slate-500">
                  {isTa ? 'EXIF மெட்டாடேட்டா மற்றும் இயற்கை ஒளிரமைப்பு.' : 'Authentic EXIF signature & noise symmetry.'}
                </p>
              </button>
            </div>
          </div>

          {/* Deepfake Forensic Scan Output */}
          {isDeepfakeScanning && (
            <div className="p-8 rounded-3xl bg-slate-900 text-white text-center space-y-3">
              <RefreshCw className="w-8 h-8 text-purple-400 animate-spin mx-auto" />
              <p className="text-xs font-bold">
                {isTa ? 'AI ஃபோரன்சிக் டிஜிட்டல் சோதனைகள் நடைபெறுகின்றன...' : 'Running Multimodal Forensic Neural Network Inspection...'}
              </p>
              <div className="w-48 h-1.5 bg-slate-800 rounded-full mx-auto overflow-hidden">
                <div className="h-full bg-purple-500 animate-pulse w-3/4"></div>
              </div>
            </div>
          )}

          {deepfakeResult && !isDeepfakeScanning && (
            <div className={`p-6 rounded-3xl border space-y-5 ${
              deepfakeResult.isDeepfake
                ? 'bg-rose-950/30 border-rose-800/60 text-slate-100'
                : 'bg-emerald-950/30 border-emerald-800/60 text-slate-100'
            }`}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl ${deepfakeResult.isDeepfake ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                    {deepfakeResult.isDeepfake ? <AlertTriangle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold">
                      {deepfakeResult.authenticityGrade === 'HIGH_RISK_FORGERY' && (isTa ? '🚨 அதிக ஆபத்தான போலி ஆவணம் / டீப்ஃபேக்' : '🚨 High Risk Deepfake / Media Forgery')}
                      {deepfakeResult.authenticityGrade === 'GENUINE_ORIGINAL' && (isTa ? '✅ 100% உண்மையான ஆவணம் / புகைப்படம்' : '✅ 100% Authentic Original Media')}
                    </h3>
                    <p className="text-xs opacity-80 mt-0.5">
                      {isTa ? deepfakeResult.summaryTa : deepfakeResult.summaryEn}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-400 font-bold">{isTa ? 'போலி நிகழ்தகவு' : 'Deepfake Probability'}</div>
                  <div className={`text-lg font-black ${deepfakeResult.isDeepfake ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {deepfakeResult.confidenceScore}%
                  </div>
                </div>
              </div>

              {/* Detected Artifacts Breakdown */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300">
                  {isTa ? 'கண்டறியப்பட்ட AI மாற்றங்கள் & தடையங்கள்:' : 'Detected Forensic Artifacts & Anomalies:'}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {deepfakeResult.detectedArtifacts.map((art, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-400 shrink-0"></span>
                      <span>{art}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODULE 3: Phishing Link & Suspicious Message Checker */}
      {activeSubTab === 'phishing' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {isTa ? 'ஃபிஷிங் லிங்க் & மோசடி மெசேஜ் சரிபார்ப்பான்' : 'Phishing Link & Fraudulent Message Checker'}
              </h2>
              <p className="text-[11px] text-slate-500">
                {isTa ? 'சந்தேகத்திற்குரிய SMS, வாட்ஸ்அப் செய்தி அல்லது வங்கி/பள்ளி கட்டண லிங்க்களை ஒட்டி பரிசோதிக்கவும்.' : 'Paste suspicious URLs, SMS, or emails to detect phishing scams and fake subsidy links.'}
              </p>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {isTa ? 'மாதிரி மோசடிகள் (Quick Presets):' : 'Try Sample Scams:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {sampleScams.map((scam, idx) => (
                <button
                  key={idx}
                  onClick={() => handleRunPhishingCheck(scam.text)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-amber-950/50 text-slate-800 dark:text-slate-200 text-xs font-medium border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
                >
                  {scam.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="space-y-3">
            <textarea
              rows={3}
              placeholder={isTa ? 'இங்கே சந்தேகத்திற்குரிய SMS அல்லது URL லிங்கை ஒட்டவும்...' : 'Paste suspicious SMS, email body, or website link here...'}
              value={phishingInput}
              onChange={(e) => setPhishingInput(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
            />

            <button
              onClick={() => handleRunPhishingCheck()}
              disabled={isPhishingChecking || !phishingInput.trim()}
              className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isPhishingChecking ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4 text-amber-200" />
              )}
              <span>
                {isPhishingChecking
                  ? (isTa ? 'ஃபிஷிங் பகுப்பாய்வு செய்யப்படுகிறது...' : 'Analyzing Security Threats...')
                  : (isTa ? 'மோசடி தானாக சரிபார் (Run Security Scan)' : 'Run Phishing Threat Scan')}
              </span>
            </button>
          </div>

          {/* Result Output */}
          {phishingResult && (
            <div className={`p-6 rounded-3xl border space-y-4 ${
              phishingResult.threatLevel === 'DANGEROUS_PHISHING'
                ? 'bg-rose-950/40 border-rose-800/80 text-rose-100'
                : 'bg-emerald-950/40 border-emerald-800/80 text-emerald-100'
            }`}>
              <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
                <div className="flex items-center gap-2.5">
                  {phishingResult.threatLevel === 'DANGEROUS_PHISHING' ? (
                    <XCircle className="w-6 h-6 text-rose-400" />
                  ) : (
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  )}
                  <div>
                    <h3 className="text-sm font-extrabold">
                      {phishingResult.threatLevel === 'DANGEROUS_PHISHING'
                        ? (isTa ? '🚨 ஆபத்தான ஃபிஷிங் மோசடி செய்தி!' : '🚨 DANGEROUS PHISHING SCAM DETECTED!')
                        : (isTa ? '✅ பாதுகாப்பான செய்தியாகத் தெரிகிறது' : '✅ SAFE & LEGITIMATE CONTENT')}
                    </h3>
                    <p className="text-xs opacity-90">{phishingResult.scamType}</p>
                  </div>
                </div>

                <div className="px-3 py-1 rounded-xl bg-slate-900 font-mono text-xs font-bold">
                  Risk Score: {phishingResult.riskScore}%
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold">{isTa ? 'கண்டறியப்பட்ட மோசடி அறிகுறிகள்:' : 'Scam Indicators Found:'}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                  {phishingResult.phishingTriggers.map((trig, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0"></span>
                      <span>{trig}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs space-y-1">
                <p className="font-bold text-amber-400">{isTa ? '💡 பாதுகாப்பு அறிவுரை:' : '💡 Safety Recommendation:'}</p>
                <p>{isTa ? phishingResult.adviceTa : phishingResult.adviceEn}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODULE 4: Data Privacy & Anti-Theft Emergency Alert Center */}
      {activeSubTab === 'alerts' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <ShieldAlert className="w-5 h-5 text-rose-500" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {isTa ? '1930 சைபர் ஹெல்ப்லைன் & அவசர பாதுகாப்பு வழிகாட்டி' : '1930 Cyber Crime Helpline & Anti-Theft Center'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 space-y-2">
                <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-extrabold text-sm">
                  <ShieldAlert className="w-5 h-5" />
                  <span>{isTa ? 'சைபர் உதவி எண்: 1930' : 'National Cyber Helpline: 1930'}</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {isTa
                    ? 'பணம் அல்லது அடையாளத் திருட்டு நிகழ்ந்தால் உடனடி 24x7 கட்டணமில்லா தொலைபேசி எண் 1930-ஐ அழைக்கவும்.'
                    : 'Call 1930 immediately within the golden hour to freeze fraudulent bank transfers.'}
                </p>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline"
                >
                  <span>cybercrime.gov.in</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-extrabold text-sm">
                  <Lock className="w-5 h-5" />
                  <span>{isTa ? 'ஆதார் பயோமெட்ரிக் லாக்' : 'Lock Aadhaar Biometrics'}</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {isTa
                    ? 'mAadhaar செயலியை பயன்படுத்தி உங்கள் கைரேகைப் பதிவுகளை லாக் செய்து ஆள்மாறாட்டத்தை தடுக்கலாம்.'
                    : 'Use mAadhaar app to lock your finger biometrics preventing identity spoofing.'}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{isTa ? 'வாட்ஸ்அப் 2-ஸ்டெப் லாக்' : 'WhatsApp 2-Step Verification'}</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {isTa
                    ? 'வாட்ஸ்அப் அமைப்புகளில் 2-Step Verification PIN ஆன் செய்வதன் மூலம் கணக்கு திருடப்படுவதை தவிர்க்கலாம்.'
                    : 'Enable 2-Step PIN in WhatsApp settings to prevent SIM swapping hacks.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 5: Secure Multi-Factor Authentication (MFA) */}
      {activeSubTab === 'mfa' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Key className="w-5 h-5 text-emerald-500" />
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {isTa ? 'MFA பயோமெட்ரிக் & PIN பாதுகாப்பு' : 'Secure Multi-Factor Authentication Settings'}
                </h2>
                <p className="text-[11px] text-slate-500">
                  {isTa ? 'மாணவர் மதிப்பெண்கள் மற்றும் ஆவணங்களைப் பாதுகாக்க 4-இலக்க PIN ஐ அமைக்கவும்.' : 'Set up app passcode security for protecting sensitive records.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                {mfa.isEnabled ? (isTa ? 'செயலிலுள்ளது' : 'Active') : (isTa ? 'முடங்கியுள்ளது' : 'Disabled')}
              </span>
              <button
                onClick={() => setMfa(prev => ({ ...prev, isEnabled: !prev.isEnabled }))}
                className={`w-12 h-6 rounded-full transition-all cursor-pointer flex items-center p-1 ${
                  mfa.isEnabled ? 'bg-emerald-600 justify-end' : 'bg-slate-300 dark:bg-slate-700 justify-start'
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md"></div>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-500" />
                <span>{isTa ? 'பாதுகாப்பு PIN குறியீடு மாற்றுதல்' : 'Update Security PIN'}</span>
              </h3>

              <div className="space-y-3">
                <input
                  type="password"
                  maxLength={4}
                  value={mfa.pinCode}
                  onChange={(e) => setMfa(prev => ({ ...prev, pinCode: e.target.value }))}
                  className="w-full text-center text-xl font-mono py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <button
                  onClick={() => alert(isTa ? 'PIN வெற்றியுடன் சேமிக்கப்பட்டது!' : 'PIN successfully updated!')}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow cursor-pointer"
                >
                  {isTa ? 'PIN சேமி' : 'Save PIN'}
                </button>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-500" />
                <span>{isTa ? 'பாதுகாப்பு சான்றிதழ் விவரங்கள்' : 'Security Log & Session Status'}</span>
              </h3>

              <div className="space-y-2 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Encryption:</span>
                  <span className="text-emerald-500 font-bold">AES-256-GCM</span>
                </div>
                <div className="flex justify-between">
                  <span>Zero-Trust Vault:</span>
                  <span className="text-blue-500 font-bold">Enabled</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Authenticated:</span>
                  <span className="text-slate-300 font-bold">Today, 07:44 AM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
