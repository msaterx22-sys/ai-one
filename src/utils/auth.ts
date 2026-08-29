export const getRequestLanguage = (body?: { language?: string; targetLanguage?: string } | Record<string, unknown>) => {
  const requested = typeof body?.language === 'string' ? body.language : typeof body?.targetLanguage === 'string' ? body.targetLanguage : 'ta';
  return requested === 'ta' || requested === 'en' || requested === 'hi' ? requested : 'ta';
};

export const createAuthFallbackMessage = (language = 'ta') => {
  const normalized = getRequestLanguage({ language });

  return normalized === 'ta'
    ? '⚠️ Gemini API அங்கீகாரம் அமல் படவில்லை. தயவுசெய்து உங்கள் GEMINI_API_KEY, GOOGLE_API_KEY அல்லது GOOGLE_OAUTH_ACCESS_TOKEN ஐ சரிபார்த்து மீண்டும் முயற்சிக்கவும்.'
    : '⚠️ Gemini API authentication failed. Please verify your GEMINI_API_KEY, GOOGLE_API_KEY, or GOOGLE_OAUTH_ACCESS_TOKEN and try again.';
};

