import React, { useState, useEffect } from 'react';
import { AppLanguage } from '../types';
import {
  Trophy,
  Play,
  Volume2,
  Sparkles,
  Activity,
  Compass,
  Video,
  Target,
  Zap,
  BookOpen,
  User,
  Shield,
  Layers,
  Flame,
  Award,
  ChevronRight,
  Maximize2
} from 'lucide-react';

interface SportsTabProps {
  lang: AppLanguage;
}

type SportType = 'cricket' | 'football' | 'basketball' | 'tennis' | 'badminton' | 'athletics' | 'martial_arts';

interface SportModule {
  id: SportType;
  nameTa: string;
  nameEn: string;
  nameHi: string;
  icon: string;
  color: string;
  techniques: {
    nameTa: string;
    nameEn: string;
    nameHi: string;
    descTa: string;
    descEn: string;
    descHi: string;
    keyPoints: string[];
  }[];
  tacticsTa: string;
  tacticsEn: string;
  tacticsHi: string;
  workoutRoutine: string[];
}

const sportsModules: SportModule[] = [
  {
    id: 'cricket',
    nameTa: 'கிரிக்கெட் (Cricket)',
    nameEn: 'Cricket Studio',
    nameHi: 'क्रिकेट (Cricket)',
    icon: '🏏',
    color: 'from-amber-500 to-emerald-600',
    techniques: [
      {
        nameTa: 'கவர் டிரைவ் (Cover Drive)',
        nameEn: 'Classic Cover Drive',
        nameHi: 'कवर ड्राइव',
        descTa: 'முன் காலை நேராக பந்தின் திசையில் வைத்து, பேட்டின் மையப் பகுதியில் அடித்து ரன் எடுக்கும் நுட்பம்.',
        descEn: 'Lean front knee towards the pitch of the ball, keeping high elbow and smooth follow-through.',
        descHi: 'गेंद की दिशा में अगला पैर निकालकर बल्ले के बीच से शॉट खेलें।',
        keyPoints: ['Head directly over the ball', 'High front elbow', 'Smooth wrist roll']
      },
      {
        nameTa: 'சுழல் பந்துவீச்சு (Outswing & Spin Variations)',
        nameEn: 'Outswing & Off-Spin Grip',
        nameHi: 'आउटस्विंग और स्पिन बॉलिंग',
        descTa: 'சீம் (Seam) கோணத்தை பயன்படுத்தி பந்தை வெளியில் திருப்பும் பந்துவீச்சு நுட்பம்.',
        descEn: 'Angle seam towards first slip for outswing; use index and middle finger torque for off-spin.',
        descHi: 'गेंद की सीम को पहली स्लिप की ओर रखें।',
        keyPoints: ['Upright seam position', 'Braced front leg on release', 'Follow through across body']
      }
    ],
    tacticsTa: '4-2 ஃபீல்டிங் அவுட்-ஸ்விங் ட்ராப்: அட்டாக் செய்யும் ஸ்லிப் ஃபீல்டர்களைப் பயன்படுத்தி எட்ஜ் விக்கெட்டுகளை எடுத்தல்.',
    tacticsEn: 'Outswing Slip Trap: Position 3 Slips and Gully with full length bowling outside off-stump.',
    tacticsHi: 'आउटस्विंग स्लिप ट्रैप: 3 स्लिप लगाकर ऑफ-स्टंप के बाहर गेंदबाज़ी करें।',
    workoutRoutine: ['Rotational core swings (3x15)', 'Plyometric leg bounds', 'Shoulder cuff mobility drills']
  },
  {
    id: 'football',
    nameTa: 'ஃபுட்பால் (Football)',
    nameEn: 'Football / Soccer',
    nameHi: 'फुटबॉल (Football)',
    icon: '⚽',
    color: 'from-blue-600 to-indigo-600',
    techniques: [
      {
        nameTa: 'பெண்ட் இட் ஃப்ரீக்ரிக் (Knuckleball & Curve Free Kick)',
        nameEn: 'Curved Free Kick Technique',
        nameHi: 'फ्री किक तकनीक',
        descTa: 'காலின் உள்கணுவினால் பந்தை சுழற்றி கோல் போஸ்ட்டின் மூலையில் பந்தை செலுத்தும் கலை.',
        descEn: 'Strike ball with inside instep, slicing around the circumference to generate lateral curling trajectory.',
        descHi: 'पैर के अंदरूनी हिस्से से किक मारकर बॉल को कर्ल करें।',
        keyPoints: ['45-degree angle approach', 'Plant foot beside ball', 'Wrap foot across target']
      },
      {
        nameTa: 'டிரிப்ளிங் & ஃபைண்ட் பாஸ் (Tactical Dribbling)',
        nameEn: 'Close Control Dribbling',
        nameHi: 'ड्रिबलिंग तकनीक',
        descTa: 'எதிரி டிஃபெண்டர்களைக் கடக்க சிறிய தட்டுதல்கள் (Soft touches) மூலம் பந்தைக் கட்டுப்பாட்டில் வைத்திருத்தல்.',
        descEn: 'Keep ball within 1 meter radius using rapid laces and outsole micro-touches.',
        descHi: 'बॉल को अपने पास रखते हुए डिफेंडर को चकमा दें।',
        keyPoints: ['Low center of gravity', 'Rapid deceleration skills', 'Feint body drops']
      }
    ],
    tacticsTa: '4-3-3 ஹை பிரஸ்ஸிங்: எதிரணியின் பில்ட்-அப்பை தடுத்து உடனடியாக பந்தைக் கைப்பற்றி கோல் அடித்தல்.',
    tacticsEn: '4-3-3 High Gegenpressing: Force opposition wide and collapse with 3-man midfield trap.',
    tacticsHi: '4-3-3 हाई प्रेसिंग: विपक्षी टीम से तुरंत बॉल वापस छीनें।',
    workoutRoutine: ['Agility ladder drills (5 mins)', 'Shuttle runs with ball', 'Single-leg balance squats']
  },
  {
    id: 'basketball',
    nameTa: 'கூடைப்பந்து (Basketball)',
    nameEn: 'Basketball Studio',
    nameHi: 'बास्केटबॉल',
    icon: '🏀',
    color: 'from-orange-500 to-amber-600',
    techniques: [
      {
        nameTa: 'ஜம்ப் ஷாட் (BEEF Form Jumpshot)',
        nameEn: 'B.E.E.F. Jumpshot Mechanics',
        nameHi: 'जंप शॉट तकनीक',
        descTa: 'Balance, Elbow, Eye, Follow-through என்னும் விதியை பின்பற்றி துல்லியமாக கூடைக்குள் பந்தை போடுதல்.',
        descEn: 'Balance feet, Elbow under ball, Eye on back rim, Follow-through with gooseneck wrist snapshot.',
        descHi: 'संतुलन, कोहनी और फॉलो-थ्रू के साथ सटीक शॉट मारें।',
        keyPoints: ['Dip ball to waist rhythm', 'Vertical jump release at apex', 'High arc backspin']
      }
    ],
    tacticsTa: 'பிக் அண்ட் ரோல் (Pick & Roll): சென்டர் பிளேயர் திரையிட்டு காலி இடத்திற்கு ஓடி பந்தை வாங்குவது.',
    tacticsEn: 'Pick & Roll Execution: Guard uses screen from big man to drive or pocket pass.',
    tacticsHi: 'पिक एंड रोल: गार्ड स्क्रीन का उपयोग करके पास देता है।',
    workoutRoutine: ['Vertical jump box leaps (4x10)', 'Defensive slide shuttles', 'Wrist flick drills']
  },
  {
    id: 'tennis',
    nameTa: 'டென்னிஸ் (Tennis)',
    nameEn: 'Tennis Studio',
    nameHi: 'टेनिस (Tennis)',
    icon: '🎾',
    color: 'from-emerald-500 to-teal-700',
    techniques: [
      {
        nameTa: 'டாப்ஸ்பின் சர்வ் (Topspin Kick Serve)',
        nameEn: 'Topspin Kick Serve',
        nameHi: 'टॉपस्पिन सर्व',
        descTa: 'பந்தை தலைக்கு பின்னால் தூக்கி வீசி ராக்கெட்டால் மேலிருந்து கீழ் நோக்கி அடித்து பவுன்ஸ் செய்வது.',
        descEn: 'Toss ball directly overhead at 12 o\'clock, brush upward from 7 to 1 o\'clock on ball face.',
        descHi: 'गेंद को सिर के ऊपर उछालकर ऊपर की तरफ ब्रश करें।',
        keyPoints: ['Arch back trophy posture', 'Explosive leg drive', 'Pronate wrist outward']
      }
    ],
    tacticsTa: 'கிராஸ்-கோர்ட் ரேலி & அப்ரோச் ஷாட்: எதிராளியை பின் வரிசையில் தள்ளி நெட் அருகில் சென்று பாயிண்ட் எடுப்பது.',
    tacticsEn: 'Cross-court Baseline Heavy Spin into Volley finish at net.',
    tacticsHi: 'बेसलाइन से हैवी स्पिन शॉट खेलकर नेट पर वॉली फिनिश करें।',
    workoutRoutine: ['Medicine ball core rotation throws', 'Lateral speed bounds', 'Shoulder band pulls']
  },
  {
    id: 'badminton',
    nameTa: 'பேட்மிண்டன் (Badminton)',
    nameEn: 'Badminton Studio',
    nameHi: 'बैडमिंटन',
    icon: '🏸',
    color: 'from-indigo-500 to-purple-600',
    techniques: [
      {
        nameTa: 'ஜம்ப் ஸ்மாஷ் (Steep Jump Smash)',
        nameEn: 'Jump Smash Precision',
        nameHi: 'जंप स्मैश',
        descTa: 'காற்றில் உயர்ந்து எதிராளியின் கோர்ட்டில் அதிவேகத்தில் ஷட்டிலை கீழே செலுத்தும் தாக்குதல் நுட்பம்.',
        descEn: 'Scissor kick jump in mid-air, snapping wrist forward to hit shuttle at highest extension point.',
        descHi: 'हवा में उछलकर शटल को नीचे की ओर ज़ोर से मारें।',
        keyPoints: ['Early footwork setup', 'Full arm extension', 'Explosive wrist snap']
      }
    ],
    tacticsTa: 'டிராப் ஷாட் & நெட் கில்: பின்புறத்திலிருந்து டிராப் ஷாட் செய்து எதிராளி முன்னால் வரும் போது நெட்டில் பாயிண்ட் எடுப்பது.',
    tacticsEn: 'Deceptive Drop Shot followed by rapid Net Kill push.',
    tacticsHi: 'ड्रॉप शॉट खेलकर नेट पर शटल को किक करें।',
    workoutRoutine: ['Ankle jump rope double unders', 'Lunging agility matrices', 'Forearm grip squeezes']
  },
  {
    id: 'athletics',
    nameTa: 'தடகளம் (Athletics & Sprinting)',
    nameEn: 'Athletics & Track',
    nameHi: 'एथलेटिक्स',
    icon: '🏃‍♂️',
    color: 'from-rose-500 to-red-600',
    techniques: [
      {
        nameTa: '100m ஸ்ப்ரின்ட் தொடக்கம் (Explosive Sprint Start)',
        nameEn: 'Explosive Block Start',
        nameHi: 'स्प्रिंट स्टार्ट',
        descTa: 'ஸ்டார்ட்டிங் பிளாக்கிலிருந்து 45 டிகிரி கோணத்தில் வெடித்துக் கிளம்பி வேகத்தை எட்டும் முறை.',
        descEn: 'Low drive phase maintaining 45-degree forward body angle for first 30 meters.',
        descHi: '45-डिग्री कोण पर तेज़ी से आगे बढ़ें।',
        keyPoints: ['High knee drive', 'Active arm pump', 'Relaxed jaw & neck']
      }
    ],
    tacticsTa: 'பேசிங் உத்தி (Pacing Strategy): தூரப் பந்தயங்களில் ஆற்றலை சேமித்து கடைசி சுற்றில் முந்துதல்.',
    tacticsEn: 'Negative split pacing for middle-distance track races.',
    tacticsHi: 'आखिरी रेस लैप में गति बढ़ाएं।',
    workoutRoutine: ['Explosive hill sprints', 'Weighted sled pushes', 'Hamstring Nordic curls']
  },
  {
    id: 'martial_arts',
    nameTa: 'தற்காப்புக் கலைகள் (Martial Arts & Silambam)',
    nameEn: 'Martial Arts & Combat',
    nameHi: 'मार्शल आर्ट्स',
    icon: '🥋',
    color: 'from-slate-800 to-slate-950',
    techniques: [
      {
        nameTa: 'சுழல் கிக் / சிலம்பம் சுழற்சி (Roundhouse Kick / Silambam Staff Spin)',
        nameEn: 'Roundhouse Kick Mechanics',
        nameHi: 'राउंडहाउस किक',
        descTa: 'இடுப்பை சுழற்றி காலின் முன்பகுதியால் சக்திவாய்ந்த முறையில் எதிராளியைத் தாக்கும் உத்தி.',
        descEn: 'Pivot standing support foot 180 degrees while snapping shin horizontally through target.',
        descHi: 'हिप्स को घुमाकर पावरफुल किक मारें।',
        keyPoints: ['Pivot base foot fully', 'Chamber knee tight', 'Snap shin through target']
      }
    ],
    tacticsTa: 'தற்காப்பு & எதிர்த்தாக்குதல் (Counter-Attacking): எதிராளியின் தாக்குதலைத் தடுத்து உடனடி பதில் தாக்குதல்.',
    tacticsEn: 'Slip jab, parry cross, and deliver explosive counter combination.',
    tacticsHi: 'पंच को ब्लॉक करके तुरंत काउंटर किक मारें।',
    workoutRoutine: ['Heavy bag kicks (5x20)', 'Core anti-rotational holds', 'Flexibility split stretches']
  }
];

export const SportsTab: React.FC<SportsTabProps> = ({ lang }) => {
  const [selectedSport, setSelectedSport] = useState<SportType>('cricket');
  const [spokenLang, setSpokenLang] = useState<'ta' | 'en' | 'hi'>('ta');
  const [coachAvatar, setCoachAvatar] = useState<'male' | 'female'>('male');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Video Shot Analyzer State
  const [shotQuery, setShotQuery] = useState<string>('Cover Drive in Cricket');
  const [isGeneratingVideo, setIsGeneratingVideo] = useState<boolean>(false);
  const [videoAnalysis, setVideoAnalysis] = useState<{
    shotTitle: string;
    speedKm: string;
    biomechanicsRating: string;
    keyAdviceTa: string;
    keyAdviceEn: string;
    keyAdviceHi: string;
  } | null>(null);

  // Current sport details
  const currentSport = sportsModules.find(s => s.id === selectedSport) || sportsModules[0];

  // Speech narration
  const speakCoachingText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    if (spokenLang === 'ta') utterance.lang = 'ta-IN';
    else if (spokenLang === 'hi') utterance.lang = 'hi-IN';
    else utterance.lang = 'en-US';

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Run Shot Analyzer Simulation
  const handleAnalyzeShot = () => {
    setIsGeneratingVideo(true);
    setTimeout(() => {
      setIsGeneratingVideo(false);
      setVideoAnalysis({
        shotTitle: shotQuery,
        speedKm: '138 km/h Impact Speed',
        biomechanicsRating: '96% Optimal Form',
        keyAdviceTa: `1. ${shotQuery} - முழங்கை உயரமாக இருக்க வேண்டும்.\n2. உடல் சமநிலை பந்தின் திசையை நோக்கி சீராக அமைய வேண்டும்.\n3. ரிஸ்ட் ரோடு (Wrist Follow-through) மூலம் அதிக விசை கிடைக்கும்.`,
        keyAdviceEn: `1. ${shotQuery} - High front elbow alignment.\n2. Weight transfer smoothly onto front foot.\n3. Complete follow-through across body line for maximum control.`,
        keyAdviceHi: `1. ${shotQuery} - कोहनी को ऊंचा रखें।\n2. वजन को आगे के पैर पर ट्रांसफर करें।\n3. पूरा फॉलो-थ्रू फॉलो करें।`
      });
    }, 1500);
  };

  return (
    <div className="flex flex-col space-y-6 max-w-6xl mx-auto pb-12">
      {/* Sports Studio Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 p-6 md:p-8 text-white border border-emerald-500/20 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
              <Trophy className="w-4 h-4 text-emerald-400" />
              <span>{spokenLang === 'ta' ? '🏀 விளையாட்டு பயிற்சி & அவதார் ஸ்டுடியோ' : '🏀 Sports Learning & Avatar Studio'}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-200 via-teal-100 to-white">
              {spokenLang === 'ta' ? 'அனைத்து விளையாட்டு பயிற்சிகள் & உத்திகள்' : 'All-Sports Visual Coaching & Tactical Studio'}
            </h1>
            <p className="text-xs md:text-sm text-slate-300 max-w-xl">
              {spokenLang === 'ta'
                ? 'கிரிக்கெட், ஃபுட்பால், கூடைப்பந்து, டென்னிஸ், பேட்மிண்டன் நுட்பங்களை AI கோச் அவதாரங்கள் மூலம் கற்றுக்கொள்ளுங்கள்.'
                : 'Master Cricket, Football, Basketball, Tennis, Badminton & Combat tactics with 3D Coach Avatars and Video Shot Analysis.'}
            </p>
          </div>

          {/* Language Selector */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-900/80 p-2 rounded-2xl border border-slate-800">
            <span className="text-xs text-slate-400 font-medium px-2">🗣️ Language:</span>
            <button
              onClick={() => setSpokenLang('ta')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                spokenLang === 'ta' ? 'bg-emerald-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              தமிழ் (TA)
            </button>
            <button
              onClick={() => setSpokenLang('en')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                spokenLang === 'en' ? 'bg-emerald-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              English (EN)
            </button>
            <button
              onClick={() => setSpokenLang('hi')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                spokenLang === 'hi' ? 'bg-emerald-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              हिंदी (HI)
            </button>
          </div>
        </div>
      </div>

      {/* Sports Selector Horizontal Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {sportsModules.map((s) => (
          <button
            key={s.id}
            onClick={() => {
              setSelectedSport(s.id);
              setVideoAnalysis(null);
            }}
            className={`px-4 py-3 rounded-2xl text-xs font-extrabold whitespace-nowrap flex items-center gap-2.5 transition-all cursor-pointer ${
              selectedSport === s.id
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 scale-105'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span className="text-lg">{s.icon}</span>
            <span>
              {spokenLang === 'ta' ? s.nameTa : spokenLang === 'hi' ? s.nameHi : s.nameEn}
            </span>
          </button>
        ))}
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Technique & Animated Coach Avatar (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Animated Coach Avatar Card */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-2xl shadow-md">
                  {coachAvatar === 'male' ? '👨‍🏫' : '👩‍🏫'}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">AI Sports Coach Avatar</span>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {coachAvatar === 'male' ? 'Coach Vikram (Head Sports Director)' : 'Coach Ananya (Biomechanics Specialist)'}
                  </h3>
                </div>
              </div>

              {/* Male/Female Coach Toggle */}
              <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold">
                <button
                  onClick={() => setCoachAvatar('male')}
                  className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                    coachAvatar === 'male' ? 'bg-emerald-500 text-slate-950 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Male Coach
                </button>
                <button
                  onClick={() => setCoachAvatar('female')}
                  className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                    coachAvatar === 'female' ? 'bg-emerald-500 text-slate-950 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Female Coach
                </button>
              </div>
            </div>

            {/* Interactive SVG / Motion Animation Visualizer */}
            <div className="relative w-full h-56 bg-gradient-to-b from-slate-900 to-slate-950 rounded-xl overflow-hidden border border-slate-800 flex flex-col items-center justify-center p-4 text-center">
              <div className="absolute top-3 left-3 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                LIVE FORM DEMO: {currentSport.nameEn}
              </div>

              {/* Animated Player Posture Representation */}
              <div className="relative my-auto flex flex-col items-center space-y-2">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-4xl animate-bounce shadow-lg shadow-emerald-500/20">
                  {currentSport.icon}
                </div>
                <div className="text-xs font-bold text-slate-200">
                  {currentSport.techniques[0]?.nameEn}
                </div>
                <div className="flex gap-2">
                  {currentSport.techniques[0]?.keyPoints.map((kp, idx) => (
                    <span key={idx} className="text-[9px] bg-slate-800 text-emerald-300 px-2 py-0.5 rounded-full border border-slate-700">
                      ✓ {kp}
                    </span>
                  ))}
                </div>
              </div>

              {/* Audio Speech Narration Button */}
              <button
                onClick={() =>
                  speakCoachingText(
                    spokenLang === 'ta'
                      ? currentSport.techniques[0]?.descTa
                      : spokenLang === 'hi'
                      ? currentSport.techniques[0]?.descHi
                      : currentSport.techniques[0]?.descEn
                  )
                }
                className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md hover:bg-emerald-400 transition-all cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{spokenLang === 'ta' ? 'கோச் விளக்கத்தை கேட்க' : 'Listen Coach Narration'}</span>
              </button>
            </div>

            {/* Technique Cards List */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {spokenLang === 'ta' ? 'முக்கிய நுட்பங்கள் (Key Shot Techniques):' : 'Key Master Techniques:'}
              </h4>
              <div className="space-y-2">
                {currentSport.techniques.map((tech, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                        {spokenLang === 'ta' ? tech.nameTa : spokenLang === 'hi' ? tech.nameHi : tech.nameEn}
                      </h5>
                      <span className="text-[10px] text-slate-400 font-mono">Module #{idx+1}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {spokenLang === 'ta' ? tech.descTa : spokenLang === 'hi' ? tech.descHi : tech.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Shot Analyzer & Tactics Studio (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Video Explanation & Shot Analyzer */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
              <Video className="w-4 h-4" />
              <span>{spokenLang === 'ta' ? 'ஷார்ட் & வீடியோ பகுப்பாய்வு (Shot Analyzer)' : 'Video Technique Analyzer'}</span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {spokenLang === 'ta'
                ? 'ஏதேனும் ஒரு விளையாட்டின் பெயர் அல்லது நுட்பத்தை உள்ளிட்டு அனிமேஷன் வீடியோ பகுப்பாய்வைப் பெறலாம்.'
                : 'Enter any sports move or technique to run real-time motion mechanics breakdown.'}
            </p>

            <div className="flex gap-2">
              <input
                type="text"
                value={shotQuery}
                onChange={(e) => setShotQuery(e.target.value)}
                placeholder="e.g. Cover Drive or Bicycle Kick"
                className="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium focus:outline-none focus:border-emerald-500"
              />
              <button
                onClick={handleAnalyzeShot}
                disabled={isGeneratingVideo}
                className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all cursor-pointer shrink-0"
              >
                {isGeneratingVideo ? 'Analyzing...' : 'Analyze'}
              </button>
            </div>

            {/* Video Analysis Output */}
            {videoAnalysis && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                <div className="flex justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <span>{videoAnalysis.shotTitle}</span>
                  <span>{videoAnalysis.speedKm}</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                  {spokenLang === 'ta'
                    ? videoAnalysis.keyAdviceTa
                    : spokenLang === 'hi'
                    ? videoAnalysis.keyAdviceHi
                    : videoAnalysis.keyAdviceEn}
                </p>
              </div>
            )}
          </div>

          {/* Tactical Game Plan Studio */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
              <Target className="w-4 h-4" />
              <span>{spokenLang === 'ta' ? 'வியூகம் & ஃபீல்டிங் உத்திகள்' : 'Tactical Strategy & Chalkboard'}</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 text-slate-200 border border-slate-800 space-y-2 text-xs">
              <span className="text-[10px] font-mono text-emerald-400">CHALKBOARD STRATEGY</span>
              <p className="leading-relaxed">
                {spokenLang === 'ta'
                  ? currentSport.tacticsTa
                  : spokenLang === 'hi'
                  ? currentSport.tacticsHi
                  : currentSport.tacticsEn}
              </p>
            </div>

            {/* Physical Workout Routine */}
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-500 uppercase">
                {spokenLang === 'ta' ? 'உடற்பயிற்சி முறைகள் (Fitness Routine):' : 'Pro Fitness Routine:'}
              </h4>
              <div className="space-y-1">
                {currentSport.workoutRoutine.map((w, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <Activity className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
