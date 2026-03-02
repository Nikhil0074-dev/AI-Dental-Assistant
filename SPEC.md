# AI Voice Dental Assistant - Specification

## Project Overview
- **Project Name**: AI Voice Dental Assistant
- **Type**: Full-stack SaaS Web Application
- **Core Functionality**: AI-powered voice assistant for dental clinics that handles patient calls, books appointments, and manages patient data
- **Target Users**: Dental clinic staff, patients calling the clinic

## Tech Stack
- **Frontend**: Next.js 14 (App Router), TailwindCSS, TypeScript
- **Backend**: Next.js API Routes, Node.js
- **Database**: PostgreSQL with Prisma ORM
- **AI**: OpenAI GPT-4, Whisper (Speech-to-Text)
- **Voice**: Twilio (Voice integration), ElevenLabs (TTS)
- **Deployment**: Vercel (App), Railway/Supabase (PostgreSQL)

## UI/UX Specification

### Layout Structure
- **Landing Page**: Hero section with CTA, features overview, pricing
- **Dashboard**: Sidebar navigation, main content area, stats cards
- **Responsive**: Mobile-first design, breakpoints at 640px, 768px, 1024px

### Visual Design
- **Color Palette**:
  - Primary: `#0EA5E9` (Sky Blue - dental/medical trust)
  - Secondary: `#1E293B` (Slate - professional)
  - Accent: `#10B981` (Emerald - success/confirmations)
  - Background: `#F8FAFC` (Light gray)
  - Dark: `#0F172A` (Dark navy)
- **Typography**:
  - Headings: "Plus Jakarta Sans", sans-serif (700 weight)
  - Body: "Inter", sans-serif (400/500 weight)
- **Spacing**: 4px base unit (0.25rem)
- **Border Radius**: 8px (cards), 6px (buttons), 12px (modals)
- **Shadows**: Soft shadows for cards (`0 4px 6px -1px rgba(0,0,0,0.1)`)

### Components
1. **Navigation Bar**: Logo, nav links, CTA button
2. **Hero Section**: Headline, subtext, CTA, voice illustration
3. **Feature Cards**: Icon, title, description
4. **Dashboard Sidebar**: Navigation items, user info
5. **Stats Cards**: Icon, value, label, trend indicator
6. **Appointment Table**: Date, patient, dentist, status, actions
7. **Patient Cards**: Avatar, name, contact, last visit
8. **Forms**: Input fields, select dropdowns, date pickers
9. **Buttons**: Primary, secondary, ghost variants

## Database Schema (PostgreSQL)

### Tables

#### 1. Patients
```
- id: UUID (primary key)
- full_name: String (required)
- phone_number: String (required, unique)
- email: String (optional)
- date_of_birth: Date (optional)
- created_at: DateTime (default: now)
- updated_at: DateTime
```

#### 2. Dentists
```
- id: UUID (primary key)
- name: String (required)
- specialization: String (optional)
- availability_schedule: JSONB (weekly schedule)
- created_at: DateTime (default: now)
```

#### 3. Appointments
```
- id: UUID (primary key)
- patient_id: UUID (foreign key -> Patient)
- dentist_id: UUID (foreign key -> Dentist)
- appointment_date: DateTime (required)
- status: Enum (scheduled, completed, canceled, no_show)
- notes: Text (optional)
- created_at: DateTime (default: now)
- updated_at: DateTime
```

#### 4. Call Logs
```
- id: UUID (primary key)
- patient_id: UUID (foreign key -> Patient, optional)
- call_sid: String (Twilio call ID)
- transcript: Text
- intent: String (detected intent)
- action_taken: JSONB
- duration: Integer (seconds)
- created_at: DateTime (default: now)
```

## API Endpoints

### 1. Voice API (`/api/voice`)
- **POST**: Handle incoming Twilio calls
- Webhook for Twilio to hit
- Speech-to-text processing
- AI intent detection
- Database actions
- TTS response generation

### 2. Appointments API (`/api/appointments`)
- **GET**: List all appointments (with filters)
- **POST**: Create new appointment
- **PUT**: Update appointment
- **DELETE**: Cancel appointment

### 3. Patients API (`/api/patients`)
- **GET**: List all patients
- **POST**: Create new patient
- **GET /[id]**: Get patient details
- **PUT**: Update patient
- **DELETE**: Remove patient

### 4. AI API (`/api/ai`)
- **POST**: Process AI requests
- Intent parsing
- FAQ answering
- Conversation management

### 5. Dentists API (`/api/dentists`)
- **GET**: List dentists
- **GET /[id]**: Get dentist with availability

## AI Behavior Logic

### Intent Detection
The AI should detect and handle:
1. **book_appointment**: Patient wants to schedule
2. **cancel_appointment**: Patient wants to cancel
3. **reschedule_appointment**: Patient wants to change date
4. **check_availability**: Patient wants to know available slots
5. **faq_procedure**: Questions about dental procedures
6. **faq_cost**: Questions about pricing
7. **faq_timings**: Questions about clinic hours
8. **emergency**: Emergency dental help
9. **transfer_human**: Patient wants to talk to staff
10. **general_greeting**: Initial greeting

### System Prompt Structure
```
You are a professional dental assistant named "DentaAI".
- Always be polite and professional
- Gather necessary booking details before confirming
- Ask one question at a time
- Return structured JSON with intent, entities, and response
- If emergency, immediately transfer to human
```

### Example AI Output
```
json
{
  "intent": "book_appointment",
  "entities": {
    "date": "2026-03-15",
    "time": "10:30",
    "dentist": "Dr. Sharma",
    "procedure": "cleaning"
  },
  "response_text": "I've booked your cleaning appointment with Dr. Sharma for March 15th at 10:30 AM.",
  "action_required": true,
  "action_type": "create_appointment"
}
```

## Core Features

### 1. Voice Call Handling
- Twilio webhook integration (`/api/voice`)
- Speech-to-text using Whisper API
- Real-time transcription
- AI processing pipeline
- Text-to-speech response
- Call recording and logging

### 2. Smart Appointment Booking
- Natural language date/time parsing
- Dentist availability checking
- Conflict detection
- Confirmation SMS/Email
- Reminder notifications

### 3. FAQ Answering
- Common dental procedure questions
- Cost inquiries
- Clinic timings
- Insurance questions
- Post-treatment care

### 4. Admin Dashboard
- Daily appointments view
- Patient database management
- Call logs and analytics
- Revenue insights
- AI conversation history

### 5. Notifications
- SMS confirmation (Twilio)
- Email confirmation
- Appointment reminders (24h before)
- Cancellation notices

## Security Requirements
- Environment variables for all secrets
- API key protection
- Input validation and sanitization
- Rate limiting on API routes
- CORS configuration
- Webhook signature verification (Twilio)

## File Structure
```
ai-dental-assistant/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Global styles
│   ├── dashboard/
│   │   ├── page.tsx                # Dashboard home
│   │   ├── appointments/
│   │   │   └── page.tsx            # Appointments management
│   │   ├── patients/
│   │   │   └── page.tsx            # Patients management
│   │   └── calls/
│   │       └── page.tsx           # Call logs
│   └── api/
│       ├── voice/
│       │   └── route.ts            # Twilio voice webhook
│       ├── appointments/
│       │   ├── route.ts            #│       │   Appointments CRUD
 └── [id]/route.ts       # Single appointment
│       ├── patients/
│       │   ├── route.ts            # Patients CRUD
│       │   └── [id]/route.ts       # Single patient
│       ├── dentists/
│       │   ├── route.ts            # Dentists CRUD
│       │   └── [id]/route.ts       # Single dentist
│       ├── ai/
│       │   └── route.ts            # AI processing
│       └── webhooks/
│           └── twilio/
│               └── route.ts        # Twilio webhooks
├── components/
│   ├── ui/                         # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   └── Modal.tsx
│   ├── dashboard/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── StatsCard.tsx
│   │   ├── AppointmentTable.tsx
│   │   └── PatientCard.tsx
│   └── landing/
│       ├── Hero.tsx
│       ├── Features.tsx
│       └── Pricing.tsx
├── lib/
│   ├── prisma.ts                   # Prisma client
│   ├── openai.ts                   # OpenAI client
│   ├── twilio.ts                   # Twilio client
│   ├── speech.ts                   # Speech utilities
│   ├── intentParser.ts            # Intent detection
│   └── utils.ts                    # General utilities
├── prisma/
│   ├── schema.prisma               # Database schema
│   └── seed.ts                     # Seed data
├── utils/
│   ├── dateHelpers.ts              # Date formatting
│   └── availabilityChecker.ts      # Slot availability
├── middleware.ts                    # Next.js middleware
├── .env.example                    # Environment template
├── .env                            # Local env (gitignored)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## Acceptance Criteria

### Landing Page
- [ ] Hero section with headline "AI Voice Dental Assistant"
- [ ] Feature cards displaying core capabilities
- [ ] CTA button to access dashboard
- [ ] Professional dental-themed design

### Dashboard
- [ ] Sidebar navigation working
- [ ] Stats cards showing key metrics
- [ ] Recent appointments table
- [ ] Patient quick search

### API Routes
- [ ] Voice webhook responding to Twilio
- [ ] Appointments CRUD operations
- [ ] Patients CRUD operations
- [ ] AI intent processing functional

### Database
- [ ] Prisma schema correctly defined
- [ ] All tables with proper relationships
- [ ] Seed data for testing

### AI Integration
- [ ] OpenAI client configured
- [ ] Intent detection working
- [ ] Response generation functional

### Voice Features
- [ ] Twilio webhook configured
- [ ] Speech-to-text processing
- [ ] Text-to-speech response

## Environment Variables Required
```
DATABASE_URL=postgresql://...
OPENAI_API_KEY=sk-...
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+1...
ELEVENLABS_API_KEY=...
