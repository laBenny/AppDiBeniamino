# Price Finder App

An innovative app to find the best bar or restaurant nearby, focusing on the most affordable prices. Users can search for specific food or drinks, upload price reports with photos and locations, and earn points and prizes for contributions.

## 🌟 Features
- 🔍 Search for bars/restaurants by food or drink and get the lowest prices nearby
- 🗺️ **Interactive map view** with color-coded price markers
- 📸 Upload price reports with photos and geolocation
- 🎮 User points system and weekly prizes
- 🔄 Real-time collaborative updates
- 📱 **Android mobile app support** (React Native)
- 💻 Modern web interface with responsive design

## 🏗️ Tech Stack
- **Frontend**: React, Material UI, Leaflet Maps
- **Backend**: Node.js, Express
- **Database**: MongoDB with geospatial queries
- **Mobile**: React Native (Android & iOS ready)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (FREE - no credit card needed!)

### Quick Setup

1. **Clone the repository**

2. **Install dependencies:**
   ```bash
   npm run install-deps
   ```

3. **Set up FREE MongoDB database:**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
   - Create FREE M0 cluster (512MB)
   - Get connection string
   - Update `server/.env` with your connection string

4. **Test database connection:**
   ```bash
   cd server
   npm run test-db
   ```

5. **Start the app:**
   ```bash
   cd ..
   npm run dev
   ```

6. **Open in browser:**
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API: [http://localhost:5000](http://localhost:5000)

### Environment Variables

Copy `server/.env.example` to `server/.env` and fill in:
- `MONGODB_URI` - Your MongoDB Atlas connection string
- `JWT_SECRET` - Random secret key for authentication
- `CLOUDINARY_*` - Optional, for image uploads

## 📱 Mobile App (Android)

The app includes React Native support for Android (and iOS):

1. Navigate to the `mobile/` directory
2. Follow the setup instructions in `mobile/README.md`
3. Run on Android:
   ```
   cd mobile
   npx react-native run-android
   ```

See `mobile/README.md` for complete mobile setup instructions.

## 📂 Folder Structure
- `client/` - React web frontend
- `server/` - Node.js/Express backend
- `mobile/` - React Native mobile app (Android/iOS)

## 📖 Documentation
- [BeniaminoInformazione.md](BeniaminoInformazione.md) - Guida completa in italiano

## 🎯 Key Features Implemented

### Web Application
- ✅ Interactive map view with Leaflet
- ✅ Location-based search with GPS
- ✅ Add venues with floating action button
- ✅ Product search with filters
- ✅ User authentication
- ✅ Points and gamification system
- ✅ Leaderboard
- ✅ User profiles

### API Features
- ✅ Geospatial queries for nearby venues
- ✅ JWT authentication
- ✅ Image upload (Cloudinary)
- ✅ Price tracking and history
- ✅ Points system

## 🌐 Browser Support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers with geolocation support

## 📄 License
MIT
