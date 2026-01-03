# Contact Management Web App

A full-stack MERN application for managing contacts with a clean, responsive UI.

## Features

✅ **Contact Form** - Add new contacts with name, email, phone, and optional message  
✅ **Client-side Validation** - Real-time validation with error messages  
✅ **Submit Button** - Disabled when form is invalid  
✅ **Contact List** - Display all contacts in a table with sorting options  
✅ **Delete Contact** - Remove contacts with confirmation  
✅ **Success Messages** - Feedback on successful operations  
✅ **Responsive Design** - Works on desktop and mobile devices  
✅ **Sorting** - Sort contacts by newest, oldest, or name (A-Z)  
✅ **Reusable Components** - Clean, modular React components  

## Tech Stack

- **Frontend**: React.js, Axios, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Styling**: Custom CSS with Gradient UI

## Project Structure

```
Contact-Management/
├── server/
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contacts.js
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ContactForm.js
│   │   │   ├── ContactForm.css
│   │   │   ├── ContactList.js
│   │   │   └── ContactList.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   ├── index.css
│   │   └── package.json
│   └── .gitignore
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   cp .env.example .env
   ```

4. **Update .env with your MongoDB URI:**
   ```
   MONGODB_URI=mongodb://localhost:27017/contact-management
   PORT=5000
   NODE_ENV=development
   ```

   **For MongoDB Atlas:**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/contact-management?retryWrites=true&w=majority
   ```

5. **Start the server:**
   ```bash
   npm run dev
   ```
   Server will run on http://localhost:5000

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   App will open on http://localhost:3000

## API Endpoints

### GET /api/contacts
- **Description**: Fetch all contacts
- **Response**: Array of contact objects sorted by newest first

### POST /api/contacts
- **Description**: Create a new contact
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "message": "Optional message"
  }
  ```
- **Response**: Created contact object

### DELETE /api/contacts/:id
- **Description**: Delete a contact by ID
- **Response**: Deleted contact object

## Validation Rules

### Client-side:
- **Name**: Required, minimum 2 characters
- **Email**: Required, valid email format
- **Phone**: Required, 10-15 digits
- **Message**: Optional, maximum 500 characters

### Server-side:
- Same validation rules with MongoDB schema validation

## Usage

1. **Start both servers** (backend on port 5000, frontend on port 3000)
2. **Fill out the Contact Form** with valid information
3. **Click "Add Contact"** to save
4. **View all contacts** in the table on the right
5. **Sort contacts** using the dropdown menu
6. **Delete contacts** using the delete button with confirmation
7. **See success messages** when operations complete

## Features Explained

### Form Validation
- Real-time error messages as you type
- Submit button disabled until all required fields are valid
- Clear error messages indicating what needs to be fixed

### Contact Display
- Table view with all contact information
- Created date and time for each contact
- Hover over truncated messages to see full text
- Sorting options: Newest First, Oldest First, Name (A-Z)

### Responsive Design
- Two-column layout on desktop (form + list)
- Single column on mobile (form stacks above list)
- All elements are touch-friendly on mobile

## Development

### To run both servers simultaneously:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

### To make changes:
- Backend changes auto-reload with `nodemon`
- Frontend changes auto-reload with React Scripts

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running locally or your Atlas connection string is correct
- Check that your IP is whitelisted in MongoDB Atlas

**CORS Error:**
- Backend is configured to accept requests from localhost:3000
- Ensure both servers are running

**Port Already in Use:**
- Change PORT in .env file
- Update proxy in client/package.json to match

## Future Enhancements

- Edit contact functionality
- Search and filter contacts
- Export contacts to CSV
- User authentication
- Contact categories/groups
- Email/SMS notifications
- Contact picture uploads
- Advanced filtering and pagination

## License

MIT

## Author

Created as a MERN Stack learning project.