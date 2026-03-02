# 🤖 AI Voice Dental Assistant

A full-stack AI-powered voice assistant for dental clinics built with Next.js, PostgreSQL (via Prisma), and AI integrations.

![DentaAI](https://img.shields.io/badge/Version-1.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- 🎙 **Voice Call Handling** - AI-powered voice assistant that handles patient calls 24/7
- 📅 **Smart Appointment Booking** - Automatically checks availability and books appointments
- 🗂 **Patient Management** - Full patient database with history tracking
- 💬 **FAQ Answering** - Instant answers to common dental questions
- 🧠 **AI Intelligence** - Uses GPT-4 for natural conversations
- 📱 **SMS Notifications** - Send appointment confirmations via Twilio

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- SQLite (for local development) or PostgreSQL (for production)

### Installation

```
bash
# Clone the repository
cd ai-dental-assistant

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your API keys

# Initialize database (SQLite for local)
npx prisma generate
npx prisma db push

# Seed sample data (optional)
npm run db:seed

# Start development server
npm run dev
```

### Environment Variables

Create a `.env` file with the following:

```
env
# Database (SQLite for local)
DATABASE_URL="file:./prisma/dev.db"

# OpenAI API
OPENAI_API_KEY=sk-...

# Twilio (for voice & SMS)
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+1...

# ElevenLabs (for Text-to-Speech)
ELEVENLABS_API_KEY=...
```

## 📁 Project Structure

```
ai-dental-assistant/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── voice/        # Twilio voice webhook
│   │   ├── appointments/ # Appointments CRUD
│   │   ├── patients/     # Patients CRUD
│   │   ├── dentists/     # Dentists CRUD
│   │   └── ai/           # AI processing
│   ├── dashboard/        # Admin dashboard
│   └── page.tsx          # Landing page
├── lib/                   # Utility functions
│   ├── prisma.ts         # Prisma client
│   ├── openai.ts         # OpenAI client
│   ├── twilio.ts         # Twilio utilities
│   └── intentParser.ts   # AI intent detection
├── prisma/               # Database schema
│   └── schema.prisma
└── utils/                # Helper functions
```

## 🛠 Available Scripts

```
bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed database with sample data
```

## 📊 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/appointments` | GET, POST | List/Create appointments |
| `/api/appointments/[id]` | GET, PUT, DELETE | Single appointment |
| `/api/patients` | GET, POST | List/Create patients |
| `/api/patients/[id]` | GET, PUT, DELETE | Single patient |
| `/api/dentists` | GET, POST | List/Create dentists |
| `/api/dentists/[id]` | GET, PUT, DELETE | Single dentist |
| `/api/voice` | POST | Twilio webhook |
| `/api/ai` | POST | AI processing |

## 🧠 AI Intent Detection

The assistant detects these intents:
- `book_appointment` - Schedule new appointment
- `cancel_appointment` - Cancel existing appointment
- `reschedule_appointment` - Change appointment date
- `check_availability` - View available slots
- `faq_procedure` - Dental procedure questions
- `faq_cost` - Pricing inquiries
- `faq_timings` - Clinic hours
- `emergency` - Emergency dental help
- `transfer_human` - Transfer to staff

## 🔐 Security

- Environment variables for all secrets
- Input validation with Zod
- API rate limiting
- CORS configuration
- Webhook signature verification (Twilio)

## 📈 Deployment

### Vercel (Recommended)

```
bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Setup for Production

1. Use PostgreSQL instead of SQLite
2. Set up Twilio with a phone number
3. Configure OpenAI API key
4. Set up ElevenLabs for custom voice

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org)
- [Prisma](https://prisma.io)
- [OpenAI](https://openai.com)
- [Twilio](https://twilio.com)
- [TailwindCSS](https://tailwindcss.com)

---

Built with ❤️ for dental clinics everywhere.
