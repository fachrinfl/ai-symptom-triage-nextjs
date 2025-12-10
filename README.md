# AI Symptom Triage - Admin Web

Admin dashboard for managing and viewing triage sessions from the AI Symptom Triage system.

## Features

- **Session Dashboard**: View all triage sessions with filtering and pagination
- **Session Details**: View complete Q&A history and triage results
- **Statistics**: Overview cards showing session metrics and risk distribution
- **Filtering**: Filter by risk level, date range, and symptom search
- **Authentication**: JWT-based authentication with secure login
- **User Management**: Full CRUD operations for admin users with password generation and show/hide password functionality

## Tech Stack

- **Next.js 16** with App Router
- **React 19** for UI
- **TypeScript** for type safety
- **shadcn/ui** for UI components
- **Tailwind CSS v4** for styling
- **TanStack Query (React Query)** for data fetching and state management
- **date-fns** for date formatting
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

- `NEXT_PUBLIC_API_URL`: Backend API base URL with `/api` suffix (default: `http://localhost:8000/api`)

## Usage

### Login

1. Navigate to `/admin/login`
2. Enter your admin credentials (created via `/admin/users`)
3. You'll be redirected to the dashboard

**Note**: If no users exist, you'll need to create the first admin user via the backend API or database directly. After that, you can manage users through the User Management page.

### Dashboard

The dashboard (`/admin`) shows:

- **Statistics Cards**: Total sessions, sessions today/this week, average confidence score, and risk level distribution
- **Filters**: Search by symptom, filter by risk level (low/medium/high), filter by date range
- **Session List**: Table of all sessions with key information (age, gender, symptom, risk level, date)
- **Pagination**: Navigate through pages of sessions (10 per page)

### Session Details

Click "View" on any session to see:

- Complete session information (age, gender, main symptom)
- Triage result (risk level with color-coded badge, confidence score, explanations)
- Full question and answer history with question types and options

### User Management

The user management page (`/admin/users`) allows you to:

- **List Users**: View all admin users with pagination and search
- **Create User**: Add new admin users with full name, email, and password
- **Edit User**: Update user information and change passwords
- **Delete User**: Remove admin users from the system
- **Password Features**:
  - Generate secure random passwords with one click
  - Show/hide password toggle for better UX

## Project Structure

```
admin-web/
├── app/
│   ├── (admin)/
│   │   ├── admin/
│   │   │   ├── layout.tsx      # Admin layout with AuthGuard
│   │   │   ├── login/           # Login page
│   │   │   ├── page.tsx         # Dashboard (sessions list)
│   │   │   ├── sessions/[id]/  # Session detail page
│   │   │   └── users/           # User management page
│   │   └── layout.tsx           # Admin group layout
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── providers.tsx            # React Query provider
├── components/
│   ├── admin/                   # Admin-specific components
│   │   ├── RiskBadge.tsx        # Risk level badge component
│   │   ├── SessionDetail.tsx    # Session detail view
│   │   ├── SessionFilters.tsx   # Filtering controls
│   │   ├── SessionList.tsx      # Sessions table/list
│   │   └── StatsCards.tsx       # Statistics cards
│   ├── layout/                  # Layout components
│   │   ├── AdminNav.tsx         # Navigation bar
│   │   └── AuthGuard.tsx       # Authentication guard
│   └── ui/                      # shadcn/ui components
│       ├── password-input.tsx   # Password input with show/hide
│       └── ...                  # Other UI components
├── hooks/                       # Custom React hooks
│   ├── useAuth.ts              # Authentication hook
│   ├── useSessions.ts          # Sessions data hook
│   └── use-toast.ts            # Toast notification hook
├── lib/
│   ├── api/                    # API client
│   │   ├── authApi.ts          # Authentication API
│   │   ├── client.ts           # Sessions API client
│   │   └── usersApi.ts         # Users API client
│   ├── types/                  # TypeScript types
│   │   └── triage.ts           # Triage-related types
│   └── utils/                  # Utility functions
│       ├── auth.ts             # Auth utilities
│       ├── date.ts             # Date formatting
│       └── passwordGenerator.ts # Password generation
└── config/                     # Configuration files
    └── api.ts                  # API configuration
```

## API Integration

The application is fully integrated with the FastAPI backend and connects to the API at `NEXT_PUBLIC_API_URL`.

### Backend Integration

The admin web is fully integrated with the backend API:

1. **Authentication**: JWT-based authentication via `/api/admin/auth/login`
2. **User Management**: Full CRUD operations via `/api/admin/users`
3. **Session Management**: View and filter sessions via `/api/admin/sessions`

### API Endpoints Used

- `POST /api/admin/auth/login` - Authenticate admin user
- `GET /api/admin/users` - List users (with pagination and search)
- `POST /api/admin/users` - Create new user
- `PUT /api/admin/users/{id}` - Update user
- `DELETE /api/admin/users/{id}` - Delete user
- `GET /api/admin/sessions` - List sessions with filters
- `GET /api/admin/sessions/{id}` - Get session details

### Setup

1. Ensure the backend is running on `http://localhost:8000`
2. Create `.env.local` with:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```
3. Start the admin web: `npm run dev`
4. Navigate to `/admin/login` and login with a user created via the backend

## Development

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint
npm run lint
```

## Key Components

### Password Input Component

The `PasswordInput` component provides:

- Secure password input with show/hide toggle
- Eye icon toggle button
- Consistent styling with other form inputs
- Used in login and user management forms

### Authentication

- JWT tokens stored in localStorage
- Automatic token validation on protected routes
- Redirect to login if unauthenticated
- Secure logout that clears all auth data

### Session Management

- Real-time filtering with URL query parameters
- Persistent filter state across page navigation
- Efficient pagination with backend support
- Detailed session views with full Q&A history

## Notes

- The application is responsive and works on mobile devices
- Risk levels are color-coded: Green (Low), Orange (Medium), Red (High)
- All API calls use JWT authentication tokens
- Passwords are hashed using bcrypt (72-byte limit enforced)
- Session data is fetched from the FastAPI backend in real-time
