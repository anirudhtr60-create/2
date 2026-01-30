# E-Hospital Dashboard

A modern, responsive healthcare management dashboard built with React, TypeScript, and Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

Follow these steps to get the project running locally:

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd e-hospital-dash

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev
```

The application will be available at `http://localhost:5173` with auto-reloading enabled.

### Development

To edit files locally:
- Clone this repository
- Install dependencies with `npm install`
- Start the dev server with `npm run dev`
- Make your changes and they will hot-reload automatically

## Technologies Used

This project is built with modern web technologies:

- **Vite** - Fast build tool and development server
- **React** - UI library for building interactive components
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn-ui** - High-quality UI components library
- **React Hook Form** - Efficient form state management
- **TanStack Query** - Powerful server state management
- **Recharts** - Beautiful charting library
- **date-fns** - Date utility library

## 🎯 Core Features

### 1. **Role-Based Access Control (RBAC)**
- Three distinct portals: Patient, Doctor, Admin
- Protected routes with JWT-style middleware
- Role-based authentication and authorization
- Secure access to role-specific dashboards
- Real-time user session management

### 2. **Smart Appointment Slot System** 
- Auto-disable booked appointment slots
- Dynamic slot generation based on doctor's working hours
- Configurable slot duration (15, 20, 30 minutes)
- Real-time availability updates
- Date range picker (30-day appointment window)
- Visual slot status indicators

### 3. **Department-Wise Doctor Filter**
- Filter doctors by specialty (Cardiology, ENT, Orthopedic, Dermatology)
- Advanced search by doctor name or specialization
- Display doctor ratings, fees, and availability
- Quick access to doctor profiles
- Department-based organization

### 4. **Appointment Status Tracking**
- Multi-step status workflow: Pending → Confirmed → Completed
- Visual timeline indicators
- Real-time status updates
- Visible to both patients and doctors
- Action buttons (Reschedule, Cancel)
- Appointment metadata and history

### 5. **Online Prescription Upload**
- Doctor prescription creation interface
- Medication list management (add/remove medications)
- Prescription file upload (PDF/Image)
- Digital prescription archive
- Patient-friendly prescription download
- Medication instructions and dosage tracking

### 6. **Medical History Timeline**
- Chronological medical records display
- Multiple record types: Visits, Diagnoses, Prescriptions, Lab Reports
- Timeline visualization
- Record filtering and sorting
- File download capability
- Comprehensive medical information display

### 7. **Email Notification System**
- Automated appointment booking notifications
- Appointment confirmation emails
- Pre-appointment reminders (24 hours before)
- Prescription ready notifications
- Medical record update alerts
- Customizable email templates
- Ready for EmailJS/Twilio integration

### 8. **Admin Analytics Dashboard**
- Real-time appointment statistics
- Department-wise appointment distribution (Pie chart)
- Daily appointment trends (Line chart)
- Doctor performance metrics (Bar chart)
- Workload distribution analysis
- Quick stats cards (Total Appointments, Completed, Doctors, Patients)
- Performance summary table
- Revenue tracking

### 9. **Dark Mode**
- System preference detection
- Light/Dark/System theme toggle
- Persistent theme preference
- Smooth theme transitions
- Full dark mode support across all components
- CSS-in-JS theme implementation

### 10. **Real-Time Updates Service**
- Event-driven architecture
- Appointment booking notifications
- Doctor availability updates
- Prescription ready alerts
- System-wide announcements
- Extensible for Socket.io integration
- React hooks for event subscription

## Features

- **Multi-user support** (Admin, Doctor, Patient roles)
- **Appointment management system** with smart slot booking
- **Patient records and medical history** with timeline view
- **Doctor scheduling and availability** management
- **Prescription management** with file uploads
- **Responsive design** for mobile and desktop
- **Dark mode support** with system preference detection
- **Real-time updates** with event notifications
- **Analytics dashboard** for administrators
- **Email notifications** for critical events

## Build and Deploy

### Build for production

```sh
npm run build
```

### Preview production build locally

```sh
npm run preview
```

### Run tests

```sh
npm run test
npm run test:watch  # Watch mode
```

### Lint code

```sh
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── AppointmentBooking.tsx        # Smart appointment slot system
│   ├── AppointmentStatus.tsx         # Appointment status tracking
│   ├── AdminAnalyticsDashboard.tsx   # Analytics dashboard
│   ├── DoctorFilter.tsx              # Department-wise doctor filter
│   ├── MedicalHistoryTimeline.tsx    # Medical history display
│   ├── PrescriptionUpload.tsx        # Prescription upload component
│   ├── ProtectedRoute.tsx            # RBAC protection
│   ├── ThemeToggle.tsx               # Dark mode toggle
│   └── layout/
│       ├── Header.tsx                # Header with theme toggle
│       └── Sidebar.tsx               # Navigation sidebar
├── contexts/
│   ├── AuthContext.tsx               # Authentication context
│   └── ThemeContext.tsx              # Dark mode context
├── services/
│   ├── emailNotification.ts          # Email notification service
│   └── realtimeService.ts            # Real-time updates service
├── types/
│   ├── appointment.ts                # Appointment types
│   └── medical.ts                    # Medical records types
└── layouts/
    ├── PatientLayout.tsx             # Patient portal layout
    ├── DoctorLayout.tsx              # Doctor portal layout
    └── AdminLayout.tsx               # Admin portal layout
```

## API Integration Points

The following services are ready for backend integration:

1. **Authentication**: JWT tokens in `AuthContext`
2. **Appointments**: CRUD operations in appointment booking component
3. **Prescriptions**: File upload and prescription management
4. **Medical Records**: Timeline and history retrieval
5. **Notifications**: Email service integration (EmailJS/Twilio ready)
6. **Analytics**: Data aggregation endpoints
7. **Real-time**: WebSocket/Socket.io ready architecture

## Testing the Features

### Test Login Flow
1. Navigate to `/login`
2. Select role (Patient, Doctor, Admin)
3. Enter email and password
4. Click "Sign in"
5. Verify correct dashboard loads

### Test Appointment Booking
1. Login as Patient
2. Go to "My Appointments"
3. Click "Book New Appointment"
4. Select doctor (filters by department available)
5. Choose date and time slot
6. Confirm booking

### Test Admin Analytics
1. Login as Admin
2. Go to "Dashboard"
3. View charts and statistics
4. See doctor performance metrics

### Test Dark Mode
1. Click theme toggle in header
2. Switch between Light/Dark/System
3. Preference persists on reload

## Environment Variables

```env
VITE_API_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3001
```

## Deployment

### Deploy to Vercel

```sh
npm run build
# Push to GitHub, connect to Vercel
```

### Deploy to Netlify

```sh
npm run build
# Drag and drop dist/ folder to Netlify
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## Future Enhancements

- [ ] Video consultation integration
- [ ] Payment gateway integration
- [ ] SMS notifications
- [ ] Appointment rescheduling
- [ ] Doctor ratings and reviews
- [ ] Prescription reminder notifications
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Advanced search filters
- [ ] Patient health records export

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues and questions, please create an issue in the GitHub repository.

---

**Last Updated**: January 30, 2026
**Version**: 1.0.0
