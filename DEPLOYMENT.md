# 🚀 Deployment Guide - Birthday Website for Diniyatun ❤️

## 📋 Prerequisites
- GitHub account
- Netlify account (free tier available)
- Node.js and pnpm installed locally
- MySQL database (local or cloud)
- PHPMyAdmin or MySQL Workbench (for database setup)

---

## 🗄️ Database Setup

### **Option A: Railway Database (Recommended - Easiest!)**
Railway provides free MySQL database with automatic setup:

1. **Go to Railway**: https://railway.app/
2. **Create account** and new project
3. **Add MySQL database** to your project
4. **Get connection details** from Railway dashboard
5. **Update your `.env` file**:
```env
DB_TYPE=mysql
DB_HOST=your-railway-host
DB_PORT=3306
DB_USERNAME=your-railway-username
DB_PASSWORD=your-railway-password
DB_DATABASE=railway
```

### **Option B: PlanetScale (Free MySQL)**
PlanetScale provides free MySQL hosting:

1. **Go to PlanetScale**: https://planetscale.com/
2. **Create free database**
3. **Get connection string**
4. **Update `.env`** with PlanetScale credentials

**✅ Advantages:**
- No MySQL/XAMPP installation needed
- Single file database (database.sqlite)
- Works immediately
- Perfect for development and small deployments

### Option B: Local MySQL (XAMPP/WAMP)
1. Install XAMPP or WAMP
2. Start MySQL service
3. Open PHPMyAdmin at http://localhost/phpmyadmin
4. Run the database setup script:
```bash
# Install dependencies (use pnpm since project uses pnpm)
pnpm add mysql2 dotenv

# Run database setup
node setup-database.js
```

### Option B: Cloud Database (Recommended for Production)
1. **PlanetScale** (free):
   - Go to https://planetscale.com/
   - Create a new database
   - Get connection details
   - Update your `.env` file

2. **Railway** (includes database):
   - Go to https://railway.app/
   - Create project with MySQL database
   - Get DATABASE_URL from Railway dashboard

3. **AWS RDS** or **Google Cloud SQL** (paid options)

### Environment Variables
Update `apps/backend/.env`:
```env
DB_HOST=your-database-host
DB_PORT=3306
DB_USERNAME=your-username
DB_PASSWORD=your-password
DB_DATABASE=diniyatun_birthday
```

---

## 🔧 Step 1: GitHub Repository Setup

### Create New Repository on GitHub
1. Go to https://github.com/new
2. Repository name: `diniyatun-birthday-website`
3. Description: `Romantic birthday website for Diniyatun with gallery, memories, music and love letters ❤️`
4. Set to **Public** or **Private** (your choice)
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **"Create repository"**

### Push Code to GitHub
```bash
# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/diniyatun-birthday-website.git

# Push to GitHub
git push -u origin master
```

---

## 🌐 Step 2: Netlify Deployment

### Frontend Deployment (Recommended)
Since this is a full-stack app with a backend, we'll deploy the frontend to Netlify and keep the backend running locally or deploy it separately.

#### Deploy to Netlify
1. Go to https://app.netlify.com/
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your GitHub account and select the repository
4. Configure build settings:

```
Branch to deploy: master
Build command: cd apps/frontend && npm run build
Publish directory: apps/frontend/out
```

5. Add environment variables (optional):
```
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

6. Click **"Deploy site"**

### Alternative: Deploy Only Frontend
If you want to deploy just the frontend (backend runs locally):

1. In Netlify build settings, use:
```
Build command: cd apps/frontend && npm run build
Publish directory: apps/frontend/.next
```

---

## 🖥️ Step 3: Backend Deployment Options

### Option A: Local Backend (Recommended for Development)
Keep the backend running locally and configure the frontend to use your local backend URL.

```bash
# In apps/backend directory
pnpm install
pnpm start:dev
```
Frontend will connect to `http://localhost:3001`

### Option B: Deploy Backend to Railway/Vercel
1. **Railway** (recommended):
   - Go to https://railway.app/
   - Connect GitHub repo
   - Auto-deploys NestJS apps
   - Free tier available

2. **Vercel**:
   - Go to https://vercel.com/
   - Import project
   - Set build command: `cd apps/backend && npm run build`
   - Set start command: `npm run start:prod`

### Option C: Heroku (Legacy)
```bash
# Install Heroku CLI
npm install -g heroku

# Login and create app
heroku login
heroku create diniyatun-birthday-backend

# Deploy
git push heroku master
```

---

## ⚙️ Step 4: Environment Configuration

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=https://your-backend-url.com
# Or for local development:
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Backend (.env)
```env
JWT_SECRET=your-super-secret-jwt-key-here
DATABASE_URL=your-database-url
PORT=3001
```

---

## 🔗 Step 5: Domain Setup (Optional)

### Custom Domain on Netlify
1. Go to **Site settings** → **Domain management**
2. Add custom domain
3. Configure DNS records as instructed

### Backend Domain
If using Railway/Vercel, they'll provide a domain automatically.

---

## 🚀 Step 6: Final Steps

### Update API URLs
After deployment, update the frontend environment variables:

```bash
# In apps/frontend/.env.local
NEXT_PUBLIC_API_URL=https://your-netlify-site.netlify.app/api
# or
NEXT_PUBLIC_API_URL=https://your-railway-app.up.railway.app
```

### Test Everything
1. Frontend loads correctly
2. Admin login works (admin/password)
3. Photo uploads work
4. Audio plays
5. All pages display properly

### Share the Website
Your romantic birthday website is now live! Share the Netlify URL with Diniyatun. 🎂❤️

---

## 🔧 Troubleshooting

### Build Fails on Netlify
- Check build logs in Netlify dashboard
- Ensure all dependencies are in package.json
- Verify build commands are correct

### API Not Connecting
- Check CORS settings in backend
- Verify environment variables are set correctly
- Ensure backend is running and accessible

### Images Not Loading
- Check upload paths in backend
- Verify file permissions
- Use absolute URLs for production

---

## 📞 Support
If you encounter any issues:
1. Check the browser console for errors
2. Verify all environment variables are set
3. Ensure backend services are running
4. Check network connectivity between frontend and backend

---

## 🎉 Congratulations!
Your beautiful birthday website for Diniyatun is now live and ready to celebrate! 🎂🎵📸💌❤️
