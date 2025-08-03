# 🚀 DigitalSalt - Modern Authentication Dashboard

<div align="center">

![DigitalSalt Logo](https://img.shields.io/badge/DigitalSalt-Authentication%20Dashboard-blue?style=for-the-badge&logo=react)

[![Next.js](https://img.shields.io/badge/Next.js-14.2.16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?style=flat-square&logo=mongodb)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

*A modern, secure, and feature-rich authentication dashboard built with Next.js 14 and MongoDB Atlas*

[🌟 Live Demo](#) • [📖 Documentation](PROJECT_DOCUMENTATION.md) • [🐛 Report Bug](#) • [💡 Request Feature](#)

</div>

---

## ✨ Features

### 🔐 **Authentication & Security**
- **JWT-based Authentication** with 7-day token expiration
- **bcrypt Password Hashing** for maximum security
- **Protected Routes** with middleware validation
- **Real-time Token Verification** and refresh

### 👤 **User Management**
- **Complete User Profiles** with personal information
- **Profile Image Upload** using MongoDB GridFS
- **Responsive Avatar System** with fallback initials
- **Full-size Image Modal** for profile pictures

### 📊 **Dashboard Analytics**
- **Real-time Portfolio Statistics** with live updates
- **Interactive Charts** using Recharts library
- **Performance Metrics** and growth tracking
- **Responsive Data Visualization**

### 🎨 **Modern UI/UX**
- **Glassmorphism Design** with backdrop blur effects
- **Gradient Backgrounds** and smooth animations
- **Mobile-First Responsive Design**
- **Marquee Text Animations** for enhanced UX
- **Dark Theme** with custom color schemes

### 🗄️ **Advanced Storage**
- **MongoDB Atlas Integration** for cloud database
- **GridFS File Storage** for profile images
- **Optimized Image Streaming** with proper headers
- **Efficient Data Models** with Mongoose ODM

---

## 🛠️ Tech Stack

<div align="center">

| Frontend | Backend | Database | Styling | Tools |
|----------|---------|----------|---------|-------|
| Next.js 14 | Node.js | MongoDB Atlas | Tailwind CSS | TypeScript |
| React 18 | Express.js | GridFS | Radix UI | ESLint |
| TypeScript | JWT | Mongoose | Lucide Icons | Prettier |

</div>

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18.0 or higher
- **npm** or **yarn** package manager
- **MongoDB Atlas** account (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/digitalsalt-dashboard.git
   cd digitalsalt-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   
   Configure your `.env.local`:
   ```env
   # MongoDB Atlas Connection
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/digitalsalt
   
   # JWT Secret (generate a secure random string)
   JWT_SECRET=your-super-secure-jwt-secret-key
   
   # Next.js Configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-nextauth-secret
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📱 Screenshots

<div align="center">

### 🏠 Landing Page
![Landing Page](https://via.placeholder.com/800x400/1a1a2e/ffffff?text=Landing+Page+Screenshot)

### 🔐 Authentication
![Authentication](https://via.placeholder.com/800x400/16213e/ffffff?text=Authentication+Screenshot)

### 📊 Dashboard
![Dashboard](https://via.placeholder.com/800x400/0f3460/ffffff?text=Dashboard+Screenshot)

</div>

---

## 🏗️ Project Structure

```
digitalsalt-dashboard/
├── 📁 app/                    # Next.js 14 App Router
│   ├── 📁 api/               # API Routes
│   │   ├── 📁 auth/          # Authentication endpoints
│   │   ├── 📁 images/        # Image serving endpoints
│   │   └── 📁 portfolio/     # Portfolio data endpoints
│   ├── 📁 dashboard/         # Dashboard pages
│   └── 📄 globals.css        # Global styles
├── 📁 components/            # React Components
│   ├── 📁 auth/             # Authentication components
│   ├── 📁 dashboard/        # Dashboard components
│   ├── 📁 landing/          # Landing page components
│   └── 📁 ui/               # Reusable UI components
├── 📁 lib/                  # Utility libraries
│   ├── 📁 database/         # Database connection & models
│   ├── 📁 gridfs/           # GridFS file operations
│   └── 📁 utils/            # Helper functions
└── 📄 README.md             # You are here!
```

---

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

---

## 🌟 Key Features Explained

### 🔐 **Secure Authentication Flow**
- User registration with comprehensive validation
- Secure login with JWT token generation
- Protected dashboard routes with middleware
- Automatic token refresh and logout

### 📸 **Profile Image System**
- Upload images during registration
- Store images in MongoDB GridFS
- Serve images with optimized streaming
- Display images with fallback avatars

### 📊 **Real-time Dashboard**
- Live portfolio statistics updates
- Interactive charts and visualizations
- Responsive design for all devices
- Smooth animations and transitions

---

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy with one click!

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify
3. Configure environment variables
4. Set up redirects for SPA routing

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Raj Nakti**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [MongoDB](https://www.mongodb.com/) for the powerful database
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) for accessible UI components
- [Lucide](https://lucide.dev/) for beautiful icons

---

<div align="center">

**⭐ Star this repository if you found it helpful!**

Made with ❤️ by [Raj Nakti](https://github.com/yourusername)

© 2025 DigitalSalt. All rights reserved.

</div>
