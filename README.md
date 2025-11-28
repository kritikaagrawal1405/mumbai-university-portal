# Mumbai University Portal - MERN Stack Implementation

This is a fully functional university portal built with the MERN stack (MongoDB, Express.js, React, Node.js). The frontend is built with Next.js, and the backend API routes are integrated within the Next.js application.

## Features

- **Course Catalog**: Browse engineering courses offered by Mumbai University
- **College Search**: Find and compare colleges with detailed information
- **Admission Portal**: Complete multi-step admission application process
- **Cutoff Data**: View and analyze JEE Main and MHT-CET cutoff trends
- **Help Desk**: Submit queries and access FAQ section

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **Backend**: Next.js API Routes (Node.js)
- **Database**: MongoDB with Mongoose
- **UI Components**: shadcn/ui, Radix UI
- **State Management**: React Hooks
- **Styling**: Tailwind CSS with custom university theme

## Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account (for cloud database) OR MongoDB installed locally
- pnpm (package manager)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd mumbai-university-portal
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Create a `.env.local` file based on `.env.example`:
   ```bash
   cp .env.example .env.local
   ```

## MongoDB Setup

You have two options for MongoDB:

### Option 1: MongoDB Atlas (Recommended - Cloud)

1. Sign up for a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user and whitelist your IP address
4. Get your connection string from the "Connect" button
5. Update the `MONGODB_URI` in `.env.local` with your connection string:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/college_admissions?retryWrites=true&w=majority
   MONGODB_DB=college_admissions
   ```

### Option 2: Local MongoDB

1. Install MongoDB locally:
   - Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
   - macOS: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-os-x/
   - Linux: https://docs.mongodb.com/manual/administration/install-on-linux/

2. Start MongoDB service:
   ```bash
   mongod
   ```

3. Update the `MONGODB_URI` in `.env.local`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/college_admissions
   MONGODB_DB=college_admissions
   ```

## Running the Application

### Development Mode

```bash
pnpm dev
```

The application will be available at http://localhost:3000

### Production Mode

```bash
pnpm build
pnpm start
```

## Database Operations

### Test Database Connection

```bash
pnpm test-db
```

### Seed Initial Data

```bash
pnpm seed
```

## Project Structure

```
├── app/                    # Next.js 14 App Router structure
│   ├── api/               # API routes (backend)
│   ├── courses/           # Course pages
│   ├── colleges/          # College pages
│   ├── admission/         # Admission portal
│   ├── cutoff/            # Cutoff data pages
│   ├── help/              # Help desk
│   └── ...                # Other pages
├── components/            # React components
├── lib/                   # Utility functions and database connection
├── public/                # Static assets
└── styles/                # Global styles
```

## API Endpoints

- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get specific course details
- `GET /api/colleges` - Get all colleges
- `GET /api/colleges/:id` - Get specific college details
- `GET /api/cutoff?examType=jee-main|mht-cet` - Get cutoff data
- `POST /api/admission` - Submit admission application
- `POST /api/help` - Submit help query

## Database Schema

The application uses MongoDB with the following collections:

1. **courses** - Course information
2. **colleges** - College details
3. **cutoffs** - Admission cutoff data
4. **admissionApplications** - Submitted applications
5. **helpQueries** - User help requests

## Customization

### University Theme

The application uses a custom green-based university theme defined in `app/globals.css`. You can customize colors by modifying the CSS variables.

### Adding New Features

1. Create new API routes in `app/api/`
2. Add corresponding frontend pages in `app/`
3. Update database schema as needed
4. Create reusable components in `components/`

## Deployment

The application can be deployed to any platform that supports Next.js, such as:

- Vercel (recommended)
- Netlify
- AWS
- DigitalOcean App Platform

For MongoDB, you can use MongoDB Atlas for cloud hosting.

## Chatbot Integration

As per your request, the chatbot section has been left untouched for your own integration. You can add your chatbot implementation in the designated area in `app/help/page.js`.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.