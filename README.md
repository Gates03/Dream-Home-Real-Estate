# DreamHome Management System

A comprehensive real estate management system built with Node.js, Express, Oracle Database, and vanilla JavaScript. This full-stack application provides complete CRUD operations for managing staff, branches, and clients in a real estate company.

## 👨‍💻 Project Information

- **Author:** Joshua Gates
- **Course:** COMP214 - Database Programming
- **Institution:** Centennial College
- **Semester:** Summer 2025
- **Project Type:** Final Project

## 🏗️ System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│   (HTML/CSS/JS) │◄──►│   (Node.js)     │◄──►│   (Oracle)      │
│                 │    │   Express.js    │    │   PL/SQL        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Technologies Used

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **Oracle Database** - Enterprise database system
- **oracledb** - Oracle Database driver for Node.js
- **CORS** - Cross-Origin Resource Sharing middleware
- **Body-Parser** - Request body parsing middleware

### Frontend
- **HTML5** - Markup language for structure
- **CSS3** - Styling with modern features (Grid, Flexbox, Gradients)
- **Vanilla JavaScript** - Frontend logic and API communication
- **Fetch API** - HTTP requests to backend

### Database
- **Oracle SQL** - Data definition and manipulation
- **PL/SQL** - Stored procedures and functions
- **Oracle Functions** - Custom business logic functions

## 📊 Database Schema

### Tables
- **DH_Staff** - Employee information and contact details
- **DH_Branch** - Branch locations and addresses
- **DH_Client** - Client information and preferences

### Stored Procedures
- `staff_hire_sp` - Add new staff members
- `update_staff_contact_sp` - Update staff contact information
- `new_branch_sp` - Add new branch locations
- `client_insert_sp` - Add new clients
- `client_update_sp` - Update client information

### Functions
- `get_branch_address_fn` - Format branch address as single string

## 🚀 Features

### Staff Management
- ✅ **Add New Staff** - Complete employee onboarding with all details
- ✅ **View All Staff** - Comprehensive staff directory with sortable data
- ✅ **Update Contact Info** - Modify salary, telephone, and email
- ✅ **Form Validation** - Required field checking and data type validation

### Branch Management
- ✅ **Add New Branch** - Create branch locations with full address
- ✅ **View All Branches** - Complete branch directory
- ✅ **Get Formatted Address** - Oracle function returns formatted address string
- ✅ **Address Lookup** - Search branches by branch number

### Client Management
- ✅ **Add New Client** - Client registration with preferences
- ✅ **View All Clients** - Client directory with contact and preference data
- ✅ **Update Client Info** - Modify contact details and rental preferences
- ✅ **Property Preferences** - Track preferred property types and maximum rent

### User Experience
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile devices
- ✅ **Real-time Feedback** - Success/error notifications for all operations
- ✅ **Professional UI** - Modern gradient design with intuitive navigation
- ✅ **Form Validation** - Client-side and server-side validation
- ✅ **Loading States** - Visual feedback during data operations

## 📁 Project Structure

```
dreamhome-backend/
├── frontend/                 # Frontend static files
│   ├── index.html           # Home page with navigation
│   ├── staff.html           # Staff management interface
│   ├── branches.html        # Branch management interface
│   ├── clients.html         # Client management interface
│   ├── style.css           # Comprehensive styling
│   └── js/                 # JavaScript modules
│       ├── staff.js        # Staff management logic
│       ├── branches.js     # Branch management logic
│       └── clients.js      # Client management logic
├── routes/                  # Express route handlers
│   ├── staff.js            # Staff API endpoints
│   ├── branch.js           # Branch API endpoints
│   └── client.js           # Client API endpoints
├── plsql-scripts/          # Database scripts
│   └── all_procedures.sql  # All stored procedures and functions
├── db.js                   # Database configuration
├── index.js                # Main server file
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## 🔌 API Endpoints

### Staff Endpoints
```
POST   /api/staff/hire        # Add new staff member
GET    /api/staff/all         # Retrieve all staff
PUT    /api/staff/update      # Update staff contact info
```

### Branch Endpoints
```
POST   /api/branch/add                    # Add new branch
GET    /api/branch/all                    # Retrieve all branches
GET    /api/branch/address/:branchno      # Get formatted address
```

### Client Endpoints
```
POST   /api/client/add        # Add new client
GET    /api/client/all        # Retrieve all clients
PUT    /api/client/update     # Update client info
```

## 🎯 API Request/Response Examples

### Add New Staff
**Request:**
```javascript
POST /api/staff/hire
Content-Type: application/json

{
  "staffno": "SJ88",
  "fname": "Joshua",
  "lname": "Gates",
  "position": "Agent",
  "sex": "M",
  "dob": "2003-04-20",
  "salary": 18000,
  "branchno": "B003",
  "telephone": "555-7777",
  "mobile": "555-8888",
  "email": "joshua.gates@dreamhome.ca"
}
```

**Response:**
```javascript
{
  "message": "Staff hired successfully"
}
```

### Get Branch Address
**Request:**
```javascript
GET /api/branch/address/B003
```

**Response:**
```javascript
{
  "address": "163 Main St, Glasgow, G11 9QX"
}
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- Oracle Database (with sample DreamHome schema)
- Oracle Instant Client

### 1. Clone Repository
```bash
git clone <repository-url>
cd dreamhome-backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
```bash
# Copy the environment template
copy .env.example .env

# Edit .env file with your actual database credentials
notepad .env
```

**Important:** Never commit your `.env` file to version control. It contains sensitive database credentials.

### 4. Database Setup
```sql
-- Run the PL/SQL scripts in Oracle SQL Developer or SQL*Plus
@plsql-scripts/all_procedures.sql
```

### 5. Configure Database Connection
Create a `.env` file in the root directory with your Oracle database credentials:
```bash
# Database Configuration
DB_USER=your_oracle_username
DB_PASSWORD=your_oracle_password
DB_CONNECT_STRING=your_host:port/service_name

# Server Configuration
PORT=3000
```

**Security Note:** The `.env` file is included in `.gitignore` and will not be uploaded to GitHub.

### 6. Start the Server
```bash
node index.js
```

### 7. Access Application
Open your browser and navigate to:
```
http://localhost:3000
```

## 🧪 Testing the Application

### Manual Testing Steps

1. **Start Server:** `node index.js`
2. **Open Browser:** Go to `http://localhost:3000`
3. **Test Staff Management:**
   - Add new staff member
   - View staff list
   - Update staff information
4. **Test Branch Management:**
   - Add new branch
   - View all branches
   - Get formatted address
5. **Test Client Management:**
   - Add new client
   - View client list
   - Update client preferences

### Database Verification
```sql
-- Verify staff operations
SELECT * FROM DH_Staff ORDER BY staffno DESC;

-- Verify branch operations
SELECT * FROM DH_Branch ORDER BY branchno DESC;

-- Verify client operations
SELECT * FROM DH_Client ORDER BY clientno DESC;

-- Test Oracle function
SELECT get_branch_address_fn('B003') FROM dual;
```

## 🎨 UI/UX Features

### Design Elements
- **Modern Gradient Headers** - Professional color scheme
- **Card-Based Navigation** - Intuitive interface layout
- **Responsive Tables** - Data display adapts to screen size
- **Toast Notifications** - Real-time user feedback
- **Form Validation** - Immediate input validation feedback

### Accessibility
- **Semantic HTML** - Proper heading structure and labels
- **Keyboard Navigation** - Tab-accessible interface
- **Screen Reader Friendly** - ARIA labels and descriptions
- **Color Contrast** - Meets WCAG guidelines

## 📈 Advanced Features

### Error Handling
- **Client-Side Validation** - Immediate feedback for form errors
- **Server-Side Validation** - Business rule enforcement
- **Database Error Handling** - Graceful handling of database constraints
- **Network Error Recovery** - User-friendly error messages

### Performance Optimizations
- **Connection Pooling** - Efficient database connection management
- **Async/Await** - Non-blocking database operations
- **Static File Serving** - Optimized frontend delivery
- **CSS Grid/Flexbox** - Efficient layout rendering

## 🔒 Security Features

### Data Protection
- **Environment Variables** - Sensitive credentials stored in .env file (not tracked by git)
- **SQL Injection Prevention** - Parameterized queries
- **Input Sanitization** - Server-side data validation
- **Error Information Limiting** - Sanitized error messages
- **CORS Configuration** - Controlled cross-origin access

## 📝 Code Documentation

### Documentation Standards
- **JSDoc Comments** - Function and parameter documentation
- **Inline Comments** - Code explanation and business logic
- **API Documentation** - Request/response examples
- **Database Comments** - Procedure and function documentation

## 🚀 Deployment Considerations

### Production Checklist
- [ ] Environment variables for database credentials
- [ ] SSL/HTTPS configuration
- [ ] Error logging and monitoring
- [ ] Database connection pooling
- [ ] Static file compression
- [ ] Security headers implementation

## 🔐 GitHub Security Setup

### What's Protected
Your sensitive database credentials are secured and won't be uploaded to GitHub:

✅ **`.env` file** - Contains actual database credentials (in .gitignore)  
✅ **`.gitignore`** - Prevents sensitive files from being tracked  
✅ **`.env.example`** - Template file showing required variables (safe to upload)  
✅ **Environment variables** - db.js now reads from process.env instead of hardcoded values  

### Before Uploading to GitHub
1. **Never commit your `.env` file** - It's automatically ignored
2. **Use the `.env.example`** - Shows others what variables they need
3. **Your `db.js` is now safe** - No hardcoded credentials
4. **Add this to your README** - Explains setup process to others

### For Others to Use Your Project
```bash
# 1. Clone your repository
git clone your-repo-url
cd dreamhome-backend

# 2. Install dependencies  
npm install

# 3. Copy environment template
copy .env.example .env

# 4. Edit .env with their own database credentials
notepad .env

# 5. Run the application
node index.js
```

## 🐛 Troubleshooting

### Common Issues

**Database Connection Error:**
```
Solution: Verify Oracle database is running and credentials are correct
```

**Port Already in Use:**
```
Solution: Change PORT in index.js or kill process using port 3000
```

**Module Not Found:**
```
Solution: Run 'npm install' to install dependencies
```

## 📚 Learning Outcomes

This project demonstrates proficiency in:

### Technical Skills
- **Full-Stack Development** - Complete application architecture
- **Database Integration** - Oracle PL/SQL procedures and functions
- **RESTful API Design** - Professional API endpoints
- **Frontend Development** - Modern HTML/CSS/JavaScript
- **Error Handling** - Comprehensive error management

### Academic Objectives
- **Database Programming** - Advanced PL/SQL implementation
- **Web Development** - Client-server architecture
- **System Integration** - Database and web application integration
- **Professional Documentation** - Industry-standard code documentation

## 🎯 Future Enhancements

- **Authentication System** - User login and role-based access
- **Property Management** - Add property listing functionality
- **Reporting Dashboard** - Analytics and reporting features
- **Search and Filtering** - Advanced data search capabilities
- **Real-time Updates** - WebSocket integration for live updates

## 📄 License

This project is created for educational purposes as part of COMP214 coursework at Centennial College.

## 🤝 Contributing

This is an academic project. For questions or suggestions, please contact:
- **Student:** Joshua Gates
- **Course:** COMP214 - Database Programming
- **Institution:** Centennial College

---

**© 2025 Joshua Gates | COMP214 | Final Project | Summer 2025**

*Built with ❤️ for learning database programming and full-stack development*
