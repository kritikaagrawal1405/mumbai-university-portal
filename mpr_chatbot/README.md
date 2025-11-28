# College Admission Chatbot

AI-powered chatbot for college admission assistance with real-time messaging, document analysis, and personalized recommendations.

## Features

- **Real-time Chat**: Interactive conversation with AI counselor
- **Personalized Recommendations**: College suggestions based on user profile
- **Document Analysis**: Upload and analyze academic documents
- **Profile Management**: Store academic information and preferences
- **Admin Dashboard**: Monitor users and manage college database
- **Responsive Design**: Works on desktop and mobile devices

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Cerebras API key

### Backend Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd college-admission-chatbot
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/college-admission-chatbot
CEREBRAS_API_KEY=your_cerebras_api_key_here
CEREBRAS_MODEL=llama-4-scout-17b-16e-instruct
JWT_SECRET=your_jwt_secret_key_here
CLIENT_URL=http://localhost:3000
ADMIN_EMAIL=admin@college.edu
ADMIN_PASSWORD=admin123
```

5. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Usage

### For Students

1. **Register/Login**: Create an account or sign in
2. **Complete Profile**: Add your academic information, test scores, and preferences
3. **Start Chatting**: Ask questions about colleges, admissions, or get personalized advice
4. **Upload Documents**: Analyze transcripts, essays, or other documents
5. **Get Recommendations**: Receive personalized college suggestions

### For Administrators

1. **Access Admin Dashboard**: Use admin credentials to access management features
2. **Monitor Users**: View user activity and profiles
3. **Manage Conversations**: Review chat logs and user interactions
4. **Update College Database**: Add or modify college information
5. **View Analytics**: Track usage patterns and performance metrics

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/password` - Change password

### Chat
- `GET /api/chat/conversations` - Get user conversations
- `POST /api/chat/conversations` - Create new conversation
- `GET /api/chat/conversations/:id` - Get specific conversation
- `POST /api/chat/conversations/:id/messages` - Send message
- `POST /api/chat/documents/analyze` - Analyze uploaded document
- `GET /api/chat/recommendations` - Get college recommendations

### Admin
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/conversations` - Get all conversations
- `GET /api/admin/colleges` - Get all colleges
- `POST /api/admin/colleges` - Add new college
- `PUT /api/admin/colleges/:id` - Update college
- `DELETE /api/admin/colleges/:id` - Delete college

## Real-time Features

The application uses Socket.IO for real-time communication:

- **Live Chat**: Real-time message delivery
- **Typing Indicators**: See when AI is responding
- **Document Processing**: Real-time document analysis status
- **Conversation Updates**: Live conversation context updates

## AI Integration

The chatbot uses Cerebras AI with:

- **Context Awareness**: Maintains conversation history
- **Profile Integration**: Uses user data for personalized responses
- **College Knowledge**: Access to comprehensive college database
- **Document Analysis**: AI-powered document insights
- **Recommendation Engine**: Personalized college matching

## File Structure

```
college-admission-chatbot/
├── server.js                 # Main server file
├── package.json              # Backend dependencies
├── models/                   # Database models
│   ├── User.js
│   ├── Conversation.js
│   └── College.js
├── routes/                   # API routes
│   ├── auth.js
│   ├── chat.js
│   └── admin.js
├── services/                 # Business logic
│   └── aiService.js
├── middleware/               # Custom middleware
│   └── auth.js
├── socket/                   # Socket.IO handlers
│   └── socketHandler.js
├── client/                   # React frontend
│   ├── package.json
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── contexts/
│       └── App.js
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.