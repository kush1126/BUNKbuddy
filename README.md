# Smart Attendance Bunk Planner

A modern, responsive web application for students to track attendance, plan bunks collaboratively, and manage academic schedules.

## 🚀 Features

### 📊 Attendance Calculator
- Track total and attended lectures per subject
- Calculate attendance percentage automatically
- Suggest how many lectures can be bunked safely
- Visual progress indicators and warnings

### 🧑‍🤝‍🧑 Group Bunk Planning
- Create and join study groups
- Share attendance data with group members
- Collaborative bunk planning
- Group activity tracking

### 📅 Academic Calendar
- Interactive calendar for important dates
- Mark exams, assignments, and events
- Priority-based event management
- Subject-wise event categorization

### 🚨 Smart Notifications
- Low attendance warnings
- Upcoming event alerts
- Subject-specific alert thresholds
- Customizable notification preferences

### 📈 Bunkometer
- Visual attendance meter for each subject
- Color-coded status indicators (Safe/Warning/Danger)
- Real-time attendance tracking

### 📋 Timetable Management
- Upload CSV timetables
- Manual timetable creation
- Subject-wise schedule organization
- Export functionality

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript
- **Database**: In-memory storage (demo mode)
- **UI Components**: Radix UI, shadcn/ui
- **State Management**: TanStack Query
- **Routing**: Wouter
- **Build Tool**: Vite

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bbb
   ```

2. **Install dependencies**
   ```bash
   cd BunkBuddy
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5000`

## 📁 Project Structure

```
BunkBuddy/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   └── lib/           # Utility functions
├── server/                 # Backend Express server
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   └── storage.ts         # Data storage layer
├── shared/                 # Shared types and schemas
└── attached_assets/        # Static assets
```

## 🎯 Key Features Explained

### Attendance Tracking
- Add subjects with custom attendance requirements
- Real-time percentage calculations
- Visual progress bars and status indicators
- Safe bunk recommendations

### Group Collaboration
- Create study groups with unique codes
- Share attendance data within groups
- Collaborative planning features
- Group activity feed

### Smart Alerts
- Configurable attendance thresholds
- Event-based notifications
- Subject-specific alert settings
- Priority-based alert system

### Calendar Integration
- Interactive academic calendar
- Event categorization (exam, assignment, lab, etc.)
- Priority levels (low, medium, high, urgent)
- Subject association for events

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - TypeScript type checking

### API Endpoints

- `GET /api/user` - Get current user
- `GET /api/subjects` - Get user's subjects
- `POST /api/subjects` - Create new subject
- `GET /api/groups` - Get user's groups
- `GET /api/events` - Get user's events
- `GET /api/dashboard/stats` - Get dashboard statistics

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Mode**: Toggle between light and dark themes
- **Modern UI**: Clean, intuitive interface using shadcn/ui
- **Accessibility**: WCAG compliant components
- **Animations**: Smooth transitions and micro-interactions

## 🔒 Security Features

- Input validation with Zod schemas
- Type-safe API endpoints
- Secure data handling
- XSS protection

## 📱 Mobile-First Design

- Responsive layout for all screen sizes
- Touch-friendly interface
- Mobile-optimized navigation
- Progressive Web App ready

## 🚀 Deployment

The application is ready for deployment on platforms like:
- Vercel
- Netlify
- Railway
- Heroku

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎓 Demo Data

The application comes with demo data including:
- Sample user (John Doe)
- Demo subjects (Mathematics, Physics, Chemistry)
- Sample attendance data
- Mock group activities

## 🔮 Future Enhancements

- Database integration (PostgreSQL, MongoDB)
- Real-time notifications
- Google Calendar sync
- Email notifications
- Advanced analytics
- Mobile app version 