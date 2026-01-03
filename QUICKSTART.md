# Quick Start Guide

## 1. Install Dependencies

### Backend
```bash
cd server
npm install
```

### Frontend
```bash
cd client
npm install
```

## 2. Configure MongoDB

### Option A: Local MongoDB
Make sure MongoDB is running locally:
```bash
# Linux/Mac
mongod

# Or with brew
brew services start mongodb-community
```

### Option B: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string
4. Update `.env` file with your connection string

## 3. Create Environment Files

### Backend (.env)
```bash
cd server
cp .env.example .env
```

Edit `.env`:
```
MONGODB_URI=mongodb://localhost:27017/contact-management
PORT=5000
NODE_ENV=development
```

## 4. Start the Servers

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Expected output: `Server running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```
Expected output: `Compiled successfully!` and browser opens to http://localhost:3000

## 5. Test the App

1. Open http://localhost:3000 in your browser
2. Fill out the contact form with valid data:
   - Name: John Doe
   - Email: john@example.com
   - Phone: 1234567890
   - Message: (optional)
3. Click "Add Contact"
4. See the contact appear in the list
5. Test delete functionality
6. Try invalid inputs to see validation

## Common Issues

### Port 5000 already in use
```bash
# Find process using port 5000
lsof -i :5000

# Kill process (macOS/Linux)
kill -9 <PID>

# Or change PORT in .env
```

### MongoDB connection refused
- Ensure MongoDB is running
- Check connection string in .env
- For Atlas, whitelist your IP address

### Frontend can't reach backend
- Ensure backend is running on port 5000
- Check proxy setting in client/package.json
- Clear browser cache

### Dependencies installation fails
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Features to Try

✅ **Form Validation** - Try entering invalid data
✅ **Real-time Errors** - Watch as you type
✅ **Disabled Submit** - Button disabled until valid
✅ **Auto-fetch** - Contacts load on page load
✅ **Sorting** - Try all three sort options
✅ **Delete** - Remove contacts with confirmation
✅ **Success Messages** - See confirmation messages
✅ **Responsive** - Resize browser to see mobile view

## Next Steps

- Edit the form fields
- Change the styling
- Add more validation
- Implement search functionality
- Add contact editing
- Deploy to Heroku/Vercel
