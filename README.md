# MediCare — Your Digital Healthcare Companion

**Live application:** https://medi-care-one-sable.vercel.app

MediCare is a bilingual healthcare web application that brings everyday health tools and care-discovery features together in one place. Users can create an account, manage their health information, explore health resources, and access healthcare-related services from a responsive web interface.

## Features

### Account and Personal Health
- **Welcome, Login and Sign Up:** User onboarding and account authentication.
- **Patient Profile:** Manage personal profile and relevant health details.
- **Dashboard:** Central access to MediCare tools, account information, recent activity and notifications.
- **Language Support:** English and Urdu interface options.
- **Theme Settings:** Light and dark appearance options.

### Health Tools
- **AI Doctor Chatbot:** Ask general health questions and receive easy-to-understand information.
- **Symptom Checker:** Explore general information about symptoms and possible next steps.
- **AI Health Report Scanner:** Upload a lab report and request an explanation of its readings in accessible language.
- **My Medical Records:** Organize and access uploaded health documents, including lab reports, prescriptions, imaging and other medical records.
- **Medical History:** Review saved health-related information and history.
- **Medicine Reminder:** Create and manage medicine reminders.

### Healthcare Discovery and Support
- **Doctor Finder:** Find doctors using available search and location filters.
- **Blood Donor Finder:** Search for consenting donor listings and register as a donor.
- **Ambulance & Emergency:** Access emergency and ambulance-related information.
- **Lab & Test Finder:** Explore laboratories and available test or home sample collection information.

### Notifications
- **In-app Notifications:** View account and application notifications from the dashboard.
- **Reminder Notifications:** View medicine reminder alerts supported by the application.

## Technology

- React and Vite
- JavaScript
- Tailwind CSS
- React Router
- Supabase Authentication, PostgreSQL database and Storage
- Supabase Edge Functions for supported server-side integrations
- Lucide React icons

## Run Locally

Requirements: Node.js and Git.

```bash
git clone https://github.com/AtiqaKamran/MediCare.git
cd MediCare
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

Configure the required Supabase project URL and publishable key in the local environment before running the application. Server-side integrations may also require their respective secrets to be configured in Supabase Edge Function secrets.

## Privacy and Medical Disclaimer

MediCare features that handle personal health information require users to sign in. Access to private health records depends on the application's authenticated database and storage policies. Donor contact information should only be shared by people who have explicitly consented to be listed.

MediCare provides general informational support and is not a substitute for a qualified healthcare professional, medical diagnosis, or emergency services. Always consult a qualified clinician about medical concerns. For an emergency, contact local emergency services.

## Author

**Atiqa Kamran**

GitHub: [@AtiqaKamran](https://github.com/AtiqaKamran)

---

**MediCare — Making healthcare information more accessible, one step at a time.**
