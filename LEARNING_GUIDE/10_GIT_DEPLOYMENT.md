# Phase 4: Git Workflow & Deployment Preparation

## 📚 Git Fundamentals

### What is Git?
**Git** = Version control system
- Track changes to code
- Collaborate with team
- Go back to previous versions
- Work on different features separately

### Why Use Git?
- **History**: See every change made
- **Collaboration**: Multiple people work together
- **Backup**: Code stored in multiple places
- **Branches**: Feature development without affecting main

---

## 📚 Git Basic Concepts

### Repository
**Repository** = Folder where Git tracks all changes
- `.git` folder = Hidden Git history
- Can be local or remote (GitHub, GitLab)

### Commit
**Commit** = Snapshot of code at a point in time
- Like a save point in video game
- Has message describing changes
- Can go back to any commit

### Branch
**Branch** = Separate version of code
- Main = Production code (stable)
- Feature branches = Development (experimental)
- Can merge when ready

### Remote
**Remote** = Cloud storage for repository
- GitHub, GitLab, Bitbucket
- Push = Upload local commits
- Pull = Download remote commits

---

## 🔧 Git Setup

### Initialize Git Repository
```bash
cd "New folder - Copy"
git init
```

This creates `.git` folder (hidden). Now Git tracks changes.

### Configure User
```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

Git needs to know who made changes.

---

## 📝 Basic Git Workflow

### Step 1: Check Status
```bash
git status
```

Shows:
- Untracked files (new files)
- Modified files (changed)
- Staged files (ready to commit)

### Step 2: Stage Changes
```bash
# Stage specific file
git add backend/models/Task.js

# Stage all changes
git add .
```

"Stage" = Mark for next commit

### Step 3: Commit
```bash
git commit -m "Add Task model with validation"
```

Creates snapshot with message.

### Step 4: View History
```bash
git log
```

Shows all commits with dates and messages.

### Step 5: Push to Remote
```bash
git remote add origin https://github.com/username/repo.git
git branch -M main
git push -u origin main
```

Uploads commits to GitHub.

---

## 🌿 Branching Workflow (Professional)

### Main Branch (Production)
```bash
# Latest stable code
git checkout main
# or: git switch main  (newer syntax)
```

Only merge tested, reviewed code here.

### Feature Branch
```bash
# Create new feature branch
git checkout -b feature/add-user-auth
#                   ↑ Branch name

# Make changes
git add .
git commit -m "Add JWT authentication"

# Push to remote
git push origin feature/add-user-auth

# Create Pull Request on GitHub
# (Request review from team)
# (Merge after approval)
```

### Merge Feature to Main
```bash
# Switch to main
git checkout main

# Pull latest changes
git pull origin main

# Merge feature
git merge feature/add-user-auth

# Push merged code
git push origin main
```

---

## 📋 Good Git Practices

### Commit Messages (Clear & Descriptive)

**❌ Bad**
```
git commit -m "fix"
git commit -m "update"
git commit -m "changes"
```

**✅ Good**
```
git commit -m "Fix task deletion bug in TaskItem component"
git commit -m "Add MongoDB connection retry logic"
git commit -m "Update error handling in taskController"
```

### Format
```
<type>(<scope>): <subject>

<body>
```

Types:
- `feat` = New feature
- `fix` = Bug fix
- `docs` = Documentation
- `style` = Formatting
- `refactor` = Code reorganization

Example:
```
feat(TaskForm): Add input validation for empty tasks

- Validate task name before API call
- Show error message if name is empty
- Disable submit button if input is invalid
```

### Commit Frequently
- Small, focused commits are better
- Easy to understand changes
- Easy to revert if needed

### Never Commit
- `node_modules/` (use .gitignore)
- `.env` files with passwords
- Large files (>100MB)
- Build outputs

### .gitignore File
```bash
# frontend/.gitignore
node_modules/
.env
.env.local
build/
dist/
.DS_Store
.vscode/

# backend/.gitignore
node_modules/
.env
.env.local
```

---

## 🚀 Deployment Overview

### Frontend (React) Deployment

**Vercel** (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
# Asks:
# - Project name
# - Framework (Next.js? No)
# - Deploy path (./frontend)
```

Gets URL: `https://yourapp.vercel.app`

**Netlify**
```bash
# Build for production
cd frontend
npm run build

# Drag & drop 'build' folder to Netlify
# (Or connect GitHub repo)
```

### Backend (Node + Express) Deployment

**Heroku** (Simple)
```bash
# Create Procfile in backend/
echo "web: node server.js" > Procfile

# Deploy
heroku create
git push heroku main
```

**Railway** (Modern)
1. Create account on railway.app
2. Connect GitHub repo
3. Set environment variables
4. Deploy with one click

**AWS** (Most powerful)
- EC2 (Virtual server)
- More complex but more control

### Database (MongoDB) Deployment

**MongoDB Atlas** (Cloud)
1. Create free cluster
2. Get connection string
3. Add to .env
4. (No local MongoDB needed)

```bash
# .env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/TaskManager
```

---

## 📊 Complete Deployment Architecture

```
GitHub Repository
  ↓
Vercel (Frontend) ← Automatic deploy on push
  ↓
Frontend live on https://app.vercel.app

GitHub Repository
  ↓
Railway/Heroku (Backend) ← Automatic deploy on push
  ↓
Backend live on https://api.railway.app

MongoDB Atlas (Database)
  ↓
Connected to both frontend & backend
```

---

## Step-by-Step Deployment Guide

### 1. Initialize Git & Push to GitHub
```bash
cd "New folder - Copy"
git init
git add .
git commit -m "Initial commit: MERN Task Manager"
git remote add origin https://github.com/username/repo.git
git push -u origin main
```

### 2. Prepare Environment Variables

**backend/.env**
```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/TaskManager
```

**frontend/.env**
```
REACT_APP_API_URL=https://api.railway.app/api
```

### 3. Deploy Frontend to Vercel

```bash
cd frontend
vercel
# Follow prompts
# Get URL: https://yourapp.vercel.app
```

### 4. Deploy Backend to Railway

1. Go to railway.app
2. Create new project
3. Connect GitHub repo
4. Select `backend` folder
5. Add environment variables
6. Deploy
7. Get URL: https://api.railway.app

### 5. Connect Frontend to Backend

Update **frontend/src/context/TaskContext.js**:
```javascript
// Change:
const API_BASE_URL = 'http://localhost:5000/api';

// To:
const API_BASE_URL = process.env.REACT_APP_API_URL + '/api';
```

### 6. Test Live App

- Open https://yourapp.vercel.app
- Create task
- Should save to live MongoDB
- Check REST API at https://api.railway.app/api/tasks

---

## 🔒 Security Considerations

### Never Commit Secrets
```
❌ DON'T: git add .env
✅ DO: .env in .gitignore
```

### Environment Variables
```bash
# Development
MONGODB_URI=mongodb://localhost:27017/TaskManager

# Production (private!)
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/TaskManager
```

### HTTPS Only
Always use HTTPS in production (automatic on Vercel/Railway)

### API Security
```javascript
// Add CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', process.env.FRONTEND_URL);
  next();
});

// Rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api', limiter);
```

---

## 📈 Monitoring & Maintenance

### Check Logs
```bash
# Vercel
vercel logs

# Railway
rails logs
```

### Monitor Performance
- Google PageSpeed Insights
- Monitoring tools (New Relic, DataDog)

### Update Dependencies
```bash
# Check for updates
npm outdated

# Update all
npm update

# Update specific
npm update express
```

---

## 🎓 Learning Path Forward

### After Master Basic MERN:

1. **Authentication** (JWT)
   - User registration/login
   - Password hashing
   - Protected routes

2. **Advanced Backend**
   - Middleware (custom)
   - Error handling (global)
   - Logging
   - Caching

3. **Advanced Frontend**
   - Redux (state management)
   - Form validation (Formik)
   - Testing (Jest)
   - TypeScript

4. **DevOps**
   - Docker
   - CI/CD (GitHub Actions)
   - Kubernetes

5. **Database**
   - Advanced queries
   - Indexing
   - Migrations
   - Transactions

6. **API Design**
   - GraphQL
   - REST best practices
   - API versioning
   - Documentation

---

## ✅ Interview Questions You Can Answer

### Frontend
- "Explain React hooks and when to use them"
- "What is Context API and when would you use Redux instead?"
- "How do you handle forms in React?"
- "What's the difference between state and props?"

### Backend
- "Explain MVC architecture"
- "What is middleware in Express?"
- "How do you validate data in Node?"
- "Explain async/await vs promises"

### Full Stack
- "Walk me through a complete request cycle"
- "How do you handle errors in full stack?"
- "Explain the difference between SQL and NoSQL"
- "How would you scale this application?"

### DevOps
- "How would you deploy this to production?"
- "What's in your .env file and why keep it secret?"
- "How do you manage database migration?"

---

## 📚 Final Checklist

- ✅ Node.js & npm fundamentals
- ✅ Express server setup
- ✅ MongoDB & Mongoose
- ✅ MVC architecture
- ✅ CRUD APIs
- ✅ React basics & JSX
- ✅ React hooks (useState, useEffect, useContext)
- ✅ Component architecture
- ✅ Global state management
- ✅ API integration
- ✅ Error handling
- ✅ Git workflow
- ✅ Deployment ready

---

## 🎉 Congratulations!

You now have a **production-ready MERN application** with:
- ✨ Professional folder structure
- ✨ Full stack integration
- ✨ Global state management
- ✨ Error handling
- ✨ Clean code
- ✨ Deployment ready

This is **interview-level knowledge**. Practice building more features and you'll be ready for any MERN role! 🚀

---

## 📖 Additional Resources

### Documentation
- [MDN Web Docs](https://developer.mozilla.org/)
- [React Docs](https://react.dev/)
- [Express Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Node.js Docs](https://nodejs.org/docs/)

### Tutorials
- freeCodeCamp YouTube
- Academind (Udemy)
- Codevolution YouTube

### Practice
- LeetCode (algorithm practice)
- HackerRank
- GitHub projects

### Communities
- r/learnprogramming
- Dev.to
- Stack Overflow

