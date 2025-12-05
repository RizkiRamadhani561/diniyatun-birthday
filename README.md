# 🎂 Diniyatun Birthday Website

A stunning galaxy-themed birthday website for Diniyatun Islamia with 3D effects and MySQL database storage.

## ✨ Features

- 🌌 **Galaxy Color Palette**: Dark, mysterious theme with purple/violet accents
- 🖼️ **3D Room Gallery**: Immersive photo gallery with smooth camera transitions
- 💌 **Love Letters**: Personalized messages with beautiful animations
- 🎵 **Music Player**: Atmospheric background music
- 🔧 **Admin Panel**: Complete CRUD management for content
- 🗄️ **MySQL Database**: Persistent data storage with TypeORM
- 📱 **Responsive Design**: Works on all devices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MySQL (with PHPMyAdmin recommended)

### Database Setup
1. **Create Database**: Run the SQL script in `database.sql` in PHPMyAdmin or MySQL Workbench
2. **Configure Connection**: Update `apps/backend/.env` with your MySQL credentials

### Installation
1. **Install pnpm**: `npm install -g pnpm`
2. **Install dependencies**: `pnpm install`
3. **Start development**: `pnpm dev`

## 📁 Project Structure

- `apps/backend`: NestJS API server with MySQL
- `apps/frontend`: Next.js web app with 3D effects
- `database.sql`: MySQL database schema

## 🌐 URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Admin Panel**: http://localhost:3000/admin (admin/password)

## 🗄️ Database Tables

- `gallery`: Photo storage with metadata
- `letters`: Love letters and messages

## 🎨 Color Theme

- **Primary**: Purple (#9d4edd)
- **Secondary**: Violet (#7b2cbf)
- **Background**: Dark gradients (#0c0c0e, #1a1a2e, #16213e)
- **Text**: Light colors (#e6e6fa, #f8f9fa)

## 📝 API Endpoints

- `POST /auth/login` - Admin authentication
- `GET /gallery` - Get all photos
- `POST /gallery` - Upload photos (admin)
- `DELETE /gallery/:id` - Delete photos (admin)
- `GET /letters` - Get all letters
- `POST /letters` - Create letters (admin)
- `PUT /letters/:id` - Update letters (admin)
- `DELETE /letters/:id` - Delete letters (admin)

## 🎭 Gallery Effects

- **Room Layout**: Photos positioned around viewer like walls
- **Smooth Transitions**: Camera eases between photo focuses
- **Hover Effects**: Interactive highlighting
- **Reflective Floor**: Realistic ground reflections
