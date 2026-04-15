# 🚀 Workzen - Terminal Commands Guide

Quick reference for running the Workzen Freelance Marketplace project from terminal.

---

## 📋 Prerequisites

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **Python** (v3.8+) - optional, for backend
- **Git** - for version control

---

## 🔧 Initial Setup

### 1. Navigate to Project Directory
```bash
cd d:\DBMS
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install Python Virtual Environment (Optional - for backend)
```bash
python -m venv .venv
```

### 4. Activate Python Virtual Environment (Windows)
```bash
.venv\Scripts\Activate.ps1
```

Or for Command Prompt (CMD):
```bash
.venv\Scripts\activate.bat
```

---

## 🚀 Running the Project

### Start Development Server
```bash
npm run dev
```
**Output**: Application running at `http://localhost:5175/`

### Build for Production
```bash
npm run build
```
**Output**: Creates optimized production build in `/dist` folder

### Preview Production Build Locally
```bash
npm run preview
```
**Output**: Preview production build at `http://localhost:4173/`

---

## 🧪 Testing & Quality

### Check for Build Errors
```bash
npm run build
```

### Lint Code (if configured)
```bash
npm run lint
```

### Format Code (if configured)
```bash
npm run format
```

---

## 📦 Project Scripts

View all available scripts:
```bash
npm run
```

Available scripts in `package.json`:
```
dev ............ Start development server
build ......... Build for production  
preview ....... Preview production build
lint .......... Check code quality (if configured)
format ........ Format code (if configured)
```

---

## 🔍 Useful Terminal Commands

### Check Node & npm Versions
```bash
node --version
npm --version
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Remove node_modules & Reinstall
```bash
rm -r node_modules package-lock.json
npm install
```

Or for Windows PowerShell:
```bash
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Check Open Ports
```bash
netstat -ano | findstr :5175
```

### Kill Process on Port 5175 (Windows)
```bash
netstat -ano | findstr :5175
taskkill /PID [PID_NUMBER] /F
```

Or for PowerShell:
```bash
Get-NetTCPConnection -LocalPort 5175 | Stop-Process -Force
```

---

## 📂 Project Structure

```
d:\DBMS/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── components/
│   ├── pages/
│   ├── context/
│   └── data.js
├── public/
├── dist/ (after build)
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.local
└── README.md
```

---

## 🌐 Accessing the Application

### Development
- **Local**: http://localhost:5175/
- **Network**: Use `--host` flag: `npm run dev -- --host`

### Production
- After build: `npm run preview`
- Deploy to Vercel, Netlify, or other hosting

---

## 🔐 Environment Variables

Create `.env.local` file in root directory:
```env
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=Workzen
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Check port
netstat -ano | findstr :5175

# Kill process
taskkill /PID [PID] /F
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
npm cache clean --force
rm -r node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Check for import errors
npm run build

# Rebuild with verbose output
npm run build -- --debug
```

### Module Not Found Error
```bash
# Ensure all dependencies installed
npm install

# Check for typos in imports
npm run build
```

---

## 📊 Build Output Information

When running `npm run build`:
- Total modules transformed: ~1768
- Output files in `/dist`:
  - `index.html` - Main HTML file
  - `assets/index-*.css` - Compiled styles
  - `assets/index-*.js` - Compiled JavaScript

---

## 🚀 Quick Start Commands

### All-in-One Setup
```bash
cd d:\DBMS && npm install && npm run dev
```

### Build Only
```bash
cd d:\DBMS && npm run build
```

### Build & Preview
```bash
cd d:\DBMS && npm run build && npm run preview
```

---

## 📝 Git Commands

### Check Status
```bash
git status
```

### Add All Changes
```bash
git add .
```

### Commit Changes
```bash
git commit -m "Your message here"
```

### Push to Remote
```bash
git push origin master
```

### Pull Latest Changes
```bash
git pull origin master
```

### Check Current Branch
```bash
git branch
```

---

## 🔄 Common Workflows

### Development Workflow
```bash
# 1. Start dev server
npm run dev

# 2. Make changes in src/

# 3. Changes auto-reload in browser

# 4. Test features

# 5. Commit changes
git add .
git commit -m "Feature description"
git push origin master
```

### Production Deployment Workflow
```bash
# 1. Build project
npm run build

# 2. Test production build
npm run preview

# 3. Deploy dist/ folder
# Push to Vercel, Netlify, or server

# 4. Commit changes
git add .
git commit -m "Production release"
git push origin master
```

---

## 💻 System Commands

### Windows PowerShell
```bash
# Navigate directory
cd d:\DBMS

# List files
ls
# or
Get-ChildItem

# Clear screen
Clear

# Make directory
mkdir new-folder

# Remove directory
Remove-Item -Recurse -Force directory-name
```

### Windows CMD
```bash
# Navigate directory
cd d:\DBMS

# List files
dir

# Clear screen
cls

# Make directory
mkdir new-folder

# Remove directory
rmdir /s /q directory-name
```

---

## 📞 Port Information

| Service | Port | Command |
|---------|------|---------|
| Dev Server | 5175 | `npm run dev` |
| Production Preview | 4173 | `npm run preview` |
| Backend API (optional) | 3000 | (Separate) |
| Database (optional) | 5432 | (Separate) |

---

## ✅ Verification Commands

### Check Build Status
```bash
npm run build
```

### Verify Installation
```bash
npm list
```

### Check Outdated Packages
```bash
npm outdated
```

### Update Dependencies
```bash
npm update
```

---

## 🎯 Quick Commands Reference

```bash
# Setup
npm install                    # Install dependencies
npm run dev                    # Start dev server
npm run build                  # Build for production
npm run preview               # Preview production build

# Maintenance
npm cache clean --force       # Clear npm cache
npm outdated                  # Check outdated packages
npm update                    # Update dependencies

# Git
git add .                     # Stage all changes
git commit -m "message"       # Commit changes
git push origin master        # Push to remote
git pull origin master        # Pull from remote

# Navigation
cd d:\DBMS                    # Go to project
cd src/                       # Go to source
cd dist/                      # Go to build output
```

---

## 🌟 To Get Started Now

```bash
cd d:\DBMS
npm install
npm run dev
```

Then open: **http://localhost:5175/**

---

**Last Updated**: April 15, 2026  
**Project**: Workzen - Freelance Marketplace Platform  
**Version**: 1.0.0
