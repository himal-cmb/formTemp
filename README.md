# Student Event Registration Form

A modern, interactive student event registration form built with **React** and **Vite**. This application provides comprehensive form validation, password strength checking, and a seamless user experience for student event registration.

## 📋 Features

- **Comprehensive Form Validation**
  - Real-time field validation
  - Custom validation rules for each field
  - Error messages displayed beneath each input
  - Field-level touched state tracking

- **Password Security**
  - Password strength indicator (Weak/Medium/Strong)
  - Confirmation password matching
  - Requirements: minimum 8 characters, uppercase, lowercase, numbers, special characters

- **Form Fields**
  - Full Name (letters and spaces only)
  - Student ID (standard university format: e.g., IT2023001)
  - Email Address (.edu or .ac.lk domains)
  - Password with strength indicator
  - Confirm Password
  - Contact Number (10 digits, Sri Lankan format)
  - Academic Year (dropdown selection)
  - Participation Mode (online/offline/hybrid)
  - Date of Birth (date picker)
  - Gender (radio buttons)
  - ID/Document Upload
  - Comments (optional)
  - Terms & Conditions Agreement (required)

- **User Experience**
  - Success message on form submission
  - Display of submitted registration details
  - Reset form button to clear all fields
  - Responsive design
  - Header and Footer components
  - Professional styling

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Form
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port specified by Vite)

## 📁 Project Structure

```
Form/
├── src/
│   ├── components/
│   │   ├── RegistrationForm.jsx      # Main form component with validation logic
│   │   ├── FormInput.jsx              # Reusable form input component
│   │   ├── Header.jsx                 # Header component
│   │   ├── Footer.jsx                 # Footer component
│   │   ├── SuccessMessage.jsx         # Success notification component
│   │   └── SubmittedDetails.jsx       # Displays submitted form data
│   ├── App.jsx                        # Main application component
│   ├── App.css                        # Application styles
│   ├── index.css                      # Global styles
│   └── main.jsx                       # Application entry point
├── public/                            # Static assets
├── index.html                         # HTML template
├── vite.config.js                     # Vite configuration
├── eslint.config.js                   # ESLint configuration
├── package.json                       # Project dependencies
└── README.md                          # This file
```

## 📝 Validation Rules

| Field | Rules |
|-------|-------|
| **Full Name** | Only letters and spaces, minimum 3 characters |
| **Student ID** | Format: 2 letters + 7 digits (e.g., IT2023001) |
| **Email** | Valid email format, must end with .edu or .ac.lk |
| **Password** | Min 8 chars, uppercase, lowercase, number, special character |
| **Confirm Password** | Must match password field |
| **Contact Number** | 10 digits, Sri Lankan format |
| **Academic Year** | Required selection |
| **Participation Mode** | Required selection (online/offline/hybrid) |
| **Date of Birth** | Required |
| **Gender** | Required selection (Male/Female/Other) |
| **ID Document** | File upload |
| **Agreement** | Must be checked |

## 🛠️ Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint to check code quality
npm run lint
```

## 🎨 Technologies Used

- **React** (v19.2.6) - JavaScript library for building user interfaces
- **Vite** (v8.0.12) - Lightning-fast build tool and development server
- **CSS3** - Styling and responsive design
- **ESLint** - Code quality and style checking

## 📱 Responsive Design

The form is designed to be fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile devices

## 🔐 Security Considerations

- Passwords are validated for strength before submission
- Form data is stored in component state (consider server-side storage for production)
- Email domain validation ensures institutional emails
- File upload validation for ID documents

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 📧 Contact & Support

For questions or issues, please open an issue in the repository or contact the development team.

## 🎯 Future Enhancements

- Backend integration for data storage
- Email verification functionality
- Multi-step form wizard
- Form data export (PDF)
- Admin dashboard for viewing submissions
- Email notifications on successful registration

---

**Happy Coding!** 🚀
