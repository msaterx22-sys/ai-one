<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/089fc030-3236-4432-8a81-ae4942cc7067

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Create a Windows Desktop App

1. Install dependencies:
   `npm install`
2. Build the web app and package the desktop app:
   `npm run desktop:package`
3. The packaged app will appear under `release/All-in-One AI Studio-win32-x64`.
4. Launch the desktop app from `release/All-in-One AI Studio-win32-x64/All-in-One AI Studio.exe`.

You can also run the desktop app during development with:

- `npm run desktop:dev`

## Create an Android APK

1. Install the Android build dependencies:
   `npm install`
2. Add the Android platform:
   `npm run cap:add:android`
3. Sync the built web app into the Android project:
   `npm run build && npm run cap:sync`
4. Open Android Studio and build the APK from the generated Android project.
