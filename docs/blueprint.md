# **App Name**: AgriConnect

## Core Features:

- User Authentication: Secure phone and email login using Firebase Authentication.
- Real-time Alerts: Display real-time alerts for weather events, crop diseases, and other important information using Firestore.
- Community Q&A: Enable farmers to post questions and answers, including voice recordings (using device STT) stored in Firebase Storage.
- Crop Disease Detection: Allow users to upload crop images. In the MVP, this triggers a manual alert. A future version could include optional server-side image analysis using a placeholder for future AI integration.
- Crop Price Tracker: Display crop prices per city, fetched periodically using Cloud Functions and Cloud Scheduler.
- Marketplace: Enable farmers to add and view product listings with simple chat/contact options.
- Localization: Enable farmers to translate English postings in Urdu and other supported languages using a tool.

## Style Guidelines:

- Primary color: Earthy green (#77B368) to represent agriculture and nature.
- Background color: Light beige (#F2EBD3), a very desaturated version of the primary color, for a calm, natural feel.
- Accent color: Golden yellow (#D4A72B) to highlight key elements and calls to action. Provides strong contrast with the other colors.
- Body font: 'PT Sans', a humanist sans-serif providing a balance of modern and approachable readability for body text.
- Headline font: 'Space Grotesk', a sans-serif with a techy feel.
- Use clear, informative icons to represent different alert types, health guides, and marketplace categories.
- Subtle animations for loading data and transitioning between screens.