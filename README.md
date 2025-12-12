# DonorConnect - CRM API Learning Project

An educational Next.js 14 project designed to teach API development through building a donor management CRM system.

## 📚 Overview

This project contains a series of progressive learning activities where you'll build API endpoints for managing donations, donors, and campaigns. Each activity builds on concepts from previous lessons.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
```bash
npm install
```

### Environment Setup
```bash
cp .env.example .env.local
npm run db:push
```

### Development
```bash
npm run dev
```

The application will run at `http://localhost:3000`

## 📋 Project Structure

```
├── Lesson-1/                          # Learning activities
│   └── route.js                       # POST donation endpoint
├── app/                               # Next.js app directory
│   ├── layout.js                      # Root layout
│   ├── page.js                        # Home page
│   └── api/
│       └── lessons/
│           └── lesson-1/
│               └── route.js           # API endpoint wrapper
├── components/                        # React components
├── lib/                               # Utility functions
│   └── prisma.js                      # Prisma client singleton
├── prisma/                            # Database schema
│   └── schema.prisma                  # Data models
├── tests/                             # Test suites
│   └── activity-1.test.js             # Lesson 1 tests
├── .env.example                       # Environment variables template
├── package.json                       # Dependencies and scripts
└── README.md                          # Documentation
```

## 🎯 Learning Activities

### Activity 1: POST Donation
Build an endpoint to create donations with:
- Request body validation
- Database record creation
- Proper HTTP status codes
- Error handling

**Test:** `npm run test:activity-1`

## 📦 Available Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run test` | Run all tests |
| `npm run test:activity-1` | Run Activity 1 tests |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:push` | Sync database schema |

## 🧪 Testing

Run tests with Vitest:
```bash
npm run test          # Interactive mode
npm run test:run      # Run once
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

## 🛠️ Tech Stack

- **Framework:** Next.js 14
- **ORM:** Prisma
- **Testing:** Vitest + Testing Library
- **Database:** Configured via Prisma

## 📝 Success Criteria

Each activity includes specific success criteria to validate your implementation. Check the TODO comments in each file for requirements.

## 📖 Learning Path

1. **Lesson 1 - Activity 1:** POST endpoints and validation
2. More activities coming...

## 💡 Tips

- Use `npm run db:studio` to visualize your database
- Check test files to understand expected behavior
- Console logs in the API endpoints will help with debugging
- Always validate input before database operations

---

**Happy Learning!** 🚀
