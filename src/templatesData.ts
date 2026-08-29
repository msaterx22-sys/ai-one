import { CodeTemplate } from './types';

export const sampleTemplates: CodeTemplate[] = [
  // 1. School Notices
  {
    id: 'tmpl-school-notice',
    titleTa: 'பள்ளி ஆண்டு விழா சுற்றறிக்கை (School Notice)',
    titleEn: 'School Annual Day Circular Notice',
    category: 'school',
    descriptionTa: 'பள்ளி பெற்றோர் மற்றும் மாணவர்களுக்கான ஆண்டு விழா அழைப்பு மற்றும் விதிமுறைகள்.',
    descriptionEn: 'Formal school notice template for Annual Day celebrations & guidelines.',
    promptTa: 'பள்ளி ஆண்டு விழா கொண்டாட்டம் குறித்த அதிகாரப்பூர்வ அறிவிப்பு கடிதத்தை தமிழ் மற்றும் ஆங்கிலத்தில் தயாரித்துத் தரவும். தேதி: அடுத்த மாதம் 15, நேரம்: மாலை 5 மணி.',
    promptEn: 'Draft a formal school notice circular for the upcoming Annual Sports & Cultural Day detailing date, time, chief guest, and parental guidelines in professional Tamil and English.'
  },
  {
    id: 'tmpl-school-leave',
    titleTa: 'பள்ளி விடுமுறை அறிவிப்பு (Holiday Announcement)',
    titleEn: 'School Festival Holiday Notice',
    category: 'school',
    descriptionTa: 'விழா நாட்கள் அல்லது காலநிலை காரணமாக பள்ளி விடுமுறை அறிவிக்கும் சுற்றறிக்கை.',
    descriptionEn: 'Official circular announcing school holidays for festivals or heavy rainfall.',
    promptTa: 'கனமழை காரணமாக நாளை பள்ளிக்கு விடுமுறை அளிக்கப்படுகிறது என்றும், ஆன்லைன் வகுப்புகள் நடைபெறும் என்றும் பெற்றோருக்கு முறைப்படியான அறிவிப்பு எழுதவும்.',
    promptEn: 'Write an official school notice informing parents that the school will remain closed tomorrow due to weather warnings, with online revision instructions.'
  },

  // 2. Social Media Posts
  {
    id: 'tmpl-social-instagram',
    titleTa: 'இன்ஸ்டாகிராம் / முகநூல் பதிவு (Social Media Post)',
    titleEn: 'Product Launch Instagram & FB Post',
    category: 'social',
    descriptionTa: 'ஈர்க்கக்கூடிய தலைப்பு, ஹேஷ்டேக்குகள் (Hashtags) மற்றும் எமோஜிகளுடன் கூடிய சமூக ஊடகப் பதிவு.',
    descriptionEn: 'Engaging social media post copy with emojis, call-to-action, and viral hashtags.',
    promptTa: 'ஒரு புதிய இயற்கை அழகு சாதனப் பொருள் (Organic Skincare) அறிமுகத்திற்கான ஈர்க்கக்கூடிய Instagram பதிவை தமிழ் மற்றும் ஆங்கில ஹேஷ்டேக்குகளுடன் எழுதவும்.',
    promptEn: 'Create a trendy Instagram caption and Facebook post for an artisanal coffee shop launch, including emojis, special discount offer, and 10 high-reach hashtags.'
  },
  {
    id: 'tmpl-social-linkedin',
    titleTa: 'லிங்க்ட்இன் தொழில்முறை பதிவு (LinkedIn Post)',
    titleEn: 'Professional Tech Achievement LinkedIn Post',
    category: 'social',
    descriptionTa: 'தொழில்நுட்ப சாதனை அல்லது AI கற்றல் அனுபவத்தைப் பகிர்ந்து கொள்ளும் பதிவு.',
    descriptionEn: 'Professional storytelling LinkedIn post sharing a tech milestone or AI project launch.',
    promptTa: 'நான் AI தொழில்நுட்பத்தைப் பயன்படுத்தி ஒரு புதிய செயலியை உருவாக்கிய அனுபவத்தைப் பகிர்ந்து கொள்ளும் தொழில்முறை LinkedIn பதிவை எழுதவும்.',
    promptEn: 'Write a compelling LinkedIn post highlighting my experience building a full-stack AI studio web app with React and Gemini API, focused on developer productivity.'
  },

  // 3. Logos & Branding
  {
    id: 'tmpl-logo-modern',
    titleTa: 'நவீன டெக் கம்பெனி லோகோ (Tech Logo Prompt)',
    titleEn: 'Minimalist Tech Brand Logo Prompt',
    category: 'logo',
    descriptionTa: 'சுத்தமான, வெக்டார் பாணியிலான கார்ப்பரேட் லோகோ உருவாக்கும் AI பட ப்ராம்ப்ட்.',
    descriptionEn: 'Sleek vector logo design prompt with clean typography and gradient mark.',
    promptTa: 'Minimalist modern vector logo for an AI startup named "Aura Tech", glowing cyan and dark navy gradient, sleek typography, white isolated background, flat design, 8k',
    promptEn: 'Minimalist modern vector logo for an AI startup named "Aura Tech", glowing cyan and dark navy gradient, sleek typography, white isolated background, flat design, 8k'
  },
  {
    id: 'tmpl-logo-traditional',
    titleTa: 'பாரம்பரிய பிராண்ட் லோகோ (Heritage Logo Prompt)',
    titleEn: 'Traditional Tamil Heritage Brand Logo',
    category: 'logo',
    descriptionTa: 'தமிழ் கலாச்சாரம் மற்றும் கைவினைப் பொருட்களுக்கான பாரம்பரிய லோகோ ப்ராம்ப்ட்.',
    descriptionEn: 'Elegant traditional heritage emblem prompt for organic goods or silk brand.',
    promptTa: 'Elegant Tamil heritage brand emblem featuring a stylized peacock and lotus motif, gold foil texture on deep maroon background, luxury vector logo, high detail',
    promptEn: 'Elegant Tamil heritage brand emblem featuring a stylized peacock and lotus motif, gold foil texture on deep maroon background, luxury vector logo, high detail'
  },

  // 4. YouTube Thumbnails
  {
    id: 'tmpl-yt-tech',
    titleTa: 'யூடியூப் டெக் தம்ப்னைல் (YouTube Tech Thumbnail)',
    titleEn: 'High-CTR Tech YouTube Thumbnail Prompt',
    category: 'thumbnail',
    descriptionTa: 'அதிக கிளிக் (High Click-Through Rate) பெறக்கூடிய 3D யூடியூப் தம்ப்னைல் படம்.',
    descriptionEn: 'Attention-grabbing YouTube thumbnail prompt with expressive 3D elements and bold lighting.',
    promptTa: 'High CTR YouTube thumbnail design for AI tutorial, shocked developer avatar looking at futuristic glowing holographic code screen, bold text space, vibrant purple and neon yellow lighting, 16:9 8k',
    promptEn: 'High CTR YouTube thumbnail design for AI tutorial, shocked developer avatar looking at futuristic glowing holographic code screen, bold text space, vibrant purple and neon yellow lighting, 16:9 8k'
  },
  {
    id: 'tmpl-yt-vlog',
    titleTa: 'பயண யூடியூப் தம்ப்னைல் (Travel Vlog Thumbnail)',
    titleEn: 'Cinematic Travel Vlog YouTube Thumbnail',
    category: 'thumbnail',
    descriptionTa: 'சினிமா தர இயற்கை காட்சி மற்றும் பயண அனுபவ யூடியூப் தம்ப்னைல் ப்ராம்ப்ட்.',
    descriptionEn: 'Dramatic cinematic landscape thumbnail for travel vlogs and adventure videos.',
    promptTa: 'Cinematic YouTube travel vlog thumbnail, stunning aerial sunset over Ooty tea gardens, golden hour light, high contrast, crisp detail, 16:9 aspect ratio',
    promptEn: 'Cinematic YouTube travel vlog thumbnail, stunning aerial sunset over Ooty tea gardens, golden hour light, high contrast, crisp detail, 16:9 aspect ratio'
  },

  // 5. React Code
  {
    id: 'tmpl-react-todo',
    titleTa: 'React Todo List செயலி (React App)',
    titleEn: 'React Todo List App Component',
    category: 'react',
    descriptionTa: 'Tailwind CSS மற்றும் LocalStorage கொண்ட சுத்தமான React Todo கூறுகள்.',
    descriptionEn: 'Clean React Todo component with Tailwind CSS and LocalStorage persistence.',
    promptTa: 'Tailwind CSS மற்றும் LocalStorage பயன்படுத்தி ஒரு அழகிய React Todo List கூறினை உருவாக்கித் தரவும்.',
    promptEn: 'Build a full-featured, sleek React Todo List component with Tailwind CSS and state persistence.'
  },

  // 6. Python Scripts
  {
    id: 'tmpl-python-scraper',
    titleTa: 'Python Web Scraper & Data Cleaner',
    titleEn: 'Python Web Scraper & Data Cleaner',
    category: 'python',
    descriptionTa: 'BeautifulSoup மற்றும் Pandas பயன்படுத்தி இணையத்தில் தரவு சேகரிக்கும் நிரல்.',
    descriptionEn: 'Python script to scrape structured data using BeautifulSoup and clean with Pandas.',
    promptTa: 'BeautifulSoup மற்றும் Pandas பயன்படுத்தி இணையப்பக்க தரவைச் சேகரித்து CSV கோப்பாக மாற்றும் Python நிரலை எழுதவும்.',
    promptEn: 'Write a robust Python web scraper script using BeautifulSoup and Pandas with clean error handling.'
  },

  // 7. AI Art & Media
  {
    id: 'tmpl-cyberpunk-art',
    titleTa: 'சைபர்பங்க் கலைப்படம் (Cyberpunk Art)',
    titleEn: 'Cyberpunk Sci-Fi Art Prompt',
    category: 'ai',
    descriptionTa: 'நியோன் விளக்குகள் மற்றும் எதிர்கால நகர பின்னணி கொண்ட உயர்தர பட ப்ராம்ப்ட்.',
    descriptionEn: 'Vibrant neon sci-fi aesthetic for futuristic cityscape generator.',
    promptTa: 'Futuristic Tamil metropolis in 2099, neon glowing towers, flying vehicles, cyberpunk style, octane render, 8k resolution, ultra detailed',
    promptEn: 'Futuristic Tamil metropolis in 2099, neon glowing towers, flying vehicles, cyberpunk style, octane render, 8k resolution, ultra detailed'
  }
];
