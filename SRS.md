# Software Requirement Specification (SRS)
## EduTrack - Student Management System

**Version:** 1.0
**Date:** March 2026
**Status:** Active Development

---

## 1. Executive Summary

EduTrack is a comprehensive web-based Student Management System designed to streamline student record management, enrollment tracking, and administrative operations. The system provides secure authentication, advanced filtering, sorting, and bulk data import capabilities through a modern, intuitive dark-themed interface.

---

## 2. Project Overview

### 2.1 Purpose
To develop an efficient, user-friendly application that allows educational institutions to:
- Centrally manage student records and information
- Quickly search, filter, and sort student data
- Import student data in bulk through CSV
- Track student status (Active/Inactive)
- Monitor enrollment across multiple courses and academic years

### 2.2 Scope
The system covers:
- User authentication and authorization
- Student CRUD operations (Create, Read, Update, Delete)
- Advanced filtering by course, year, and status
- Real-time search functionality
- Bulk CSV data import with validation
- Admin dashboard with statistics
- Responsive UI with dark theme

### 2.3 Stakeholders
- **Primary Users:** Admin staff, Educational Administrators
- **Secondary Users:** Academic department heads
- **System Owners:** Institution management

---

## 3. Functional Requirements

### 3.1 Authentication Module
**FR1.1:** User Login
- Admin users must authenticate with username and password
- Valid credentials: username=`admin`, password=`admin123`
- Successful login generates a JWT token stored in localStorage
- Invalid credentials display error message

**FR1.2:** Session Management
- Session tokens expire after 24 hours
- Logout clears authentication tokens
- Unauthorized access redirects to login page automatically

### 3.2 Student Records Management

**FR2.1:** Add New Student
- Form fields: Full Name*, Student ID*, Age, Email*, Phone, Course*, Year*, Status
- Required fields marked with asterisk (*)
- Email format validation
- Student ID and Email uniqueness validation
- Default status: "Active"
- Success notification on record creation

**FR2.2:** View Student Records
- Display all students in paginated table (8 records per page)
- Show columns: Student ID, Name, Email, Course, Year, Status
- Display total count and current page information
- Empty state message when no records found

**FR2.3:** Edit Student
- Click edit button (✏️) to populate form with existing data
- Update any field except studentId uniqueness check
- Cancel button to discard changes
- Success notification on update

**FR2.4:** Delete Student
- Click delete button (🗑️) to open confirmation modal
- Confirm deletion before removing record
- Cannot be undone warning message
- Success notification after deletion

### 3.3 Search and Filter Module

**FR3.1:** Search Functionality
- Real-time search across Student ID, Name, and Email fields
- Search input updates results instantly
- Case-insensitive search

**FR3.2:** Filter by Course
- Dropdown filter with options: CS, IT, BM, ENG, MATH
- "All Courses" default option
- Combine with other filters

**FR3.3:** Filter by Academic Year
- Dropdown filter with options: Year 1-4
- "All Years" default option
- Combine with other filters

**FR3.4:** Filter by Status
- Dropdown filter: Active, Inactive
- "All Status" default option
- Combine with other filters

### 3.4 Sorting Module

**FR4.1:** Column-Based Sorting
- Sortable columns: Student ID, Name, Email, Course, Year, Status
- Click header to toggle between ASC/DESC
- Visual indicators (↑ for ascending, ↓ for descending)
- Active sort column highlighted

**FR4.2:** Sort Persistence
- Sort order maintained during pagination
- Resets on filter/search change

### 3.5 Pagination Module

**FR5.1:** Paginated Display
- 8 records per page
- Navigation buttons: 1, 2, 3, 4, 5
- Current page highlighted
- "Showing X of Y students" text

**FR5.2:** Auto-Pagination on Scroll
- Scroll down to 85% of table → auto-load next page
- Scroll up to 15% of table → auto-load previous page
- 600ms cooldown between page changes
- Scroll position resets appropriately
- No visible page scrollbar (hidden)

### 3.6 Data Import Module

**FR6.1:** CSV Import
- Import button opens file picker
- Accept only .csv files
- File size limit: 5MB
- Parse CSV with headers: studentId, name, age, email, course, year, status, phone

**FR6.2:** Validation on Import
- Required fields: studentId, name, email, course, year
- Validate email format
- Check Student ID uniqueness
- Check Email uniqueness
- Skip duplicate records with error logging
- Return summary: X added, Y skipped

**FR6.3:** Error Handling
- Display import summary with success count
- Log skipped records with reasons
- Show warning messages for duplicates

### 3.7 Dashboard Module

**FR7.1:** Statistics Display
- Total Students count
- Active Students count
- Inactive Students count
- Unique Courses count
- Real-time updates after CRUD operations

### 3.8 Notifications

**FR8.1:** Toast Notifications
- Success: Green border (✅ messages)
- Error: Red border (❌ messages)
- Warning: Yellow border (⚠️ messages)
- Auto-dismiss after 3 seconds
- Smooth slide-in animation

---

## 4. Non-Functional Requirements

### 4.1 Performance
- **NFR1.1:** Page load time < 2 seconds
- **NFR1.2:** Search results display < 500ms
- **NFR1.3:** Pagination response < 300ms
- **NFR1.4:** CSV import process handles 1000+ records

### 4.2 Security
- **NFR2.1:** Password stored using bcryptjs hashing
- **NFR2.2:** JWT tokens for stateless authentication
- **NFR2.3:** Input validation on all forms (server + client side)
- **NFR2.4:** SQL injection protection via Sequelize ORM
- **NFR2.5:** CORS enabled for API endpoints

### 4.3 Usability
- **NFR3.1:** Intuitive dark theme UI with 12pt+ readable fonts
- **NFR3.2:** Responsive design for desktop browsers
- **NFR3.3:** Keyboard navigation support
- **NFR3.4:** Clear error messages for user guidance
- **NFR3.5:** Visual feedback for loading states

### 4.4 Reliability
- **NFR4.1:** 99.5% uptime for backend API
- **NFR4.2:** Error logging for debugging
- **NFR4.3:** Database connection pooling
- **NFR4.4:** Graceful error handling without crashes

### 4.5 Maintainability
- **NFR5.1:** Clean code structure with modular organization
- **NFR5.2:** Comments for complex business logic
- **NFR5.3:** Consistent naming conventions
- **NFR5.4:** API documentation via comments

### 4.6 Scalability
- **NFR6.1:** Support for 10,000+ student records
- **NFR6.2:** Database indexing on frequently queried fields
- **NFR6.3:** Pagination to prevent memory overload

---

## 5. System Architecture

### 5.1 Technology Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js 5.2.1
- **Database:** MySQL with Sequelize ORM
- **Authentication:** JWT (jsonwebtoken)
- **File Upload:** Multer (CSV parsing)
- **Utilities:** bcryptjs (password hashing), csv-parser

### 5.2 High-Level Architecture
```
┌─────────────────────┐
│   Frontend (HTML)   │ ← User Interface
├─────────────────────┤
│  JavaScript (ES6)   │ ← Business Logic
├─────────────────────┤
│   HTTP REST API     │ ← Backend endpoints
├─────────────────────┤
│  Express.js Server  │ ← Request handling
├─────────────────────┤
│  Sequelize ORM      │ ← Data mapping
├─────────────────────┤
│   MySQL Database    │ ← Data persistence
└─────────────────────┘
```

### 5.3 API Endpoints
- `POST /api/auth/login` - User authentication
- `GET /api/students` - Fetch students with filters/sort
- `GET /api/students/stats/summary` - Dashboard statistics
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student
- `POST /api/students/import/csv` - Bulk CSV import

---

## 6. Data Models

### 6.1 Student Entity
```
{
  id: Integer (Primary Key),
  studentId: String (Unique),
  name: String (Required),
  age: Integer,
  email: String (Unique, Required),
  phone: String,
  course: String (Required) - CS|IT|BM|ENG|MATH,
  year: Integer (Required) - 1-4,
  status: String (Required) - Active|Inactive,
  address: String,
  createdAt: DateTime,
  updatedAt: DateTime
}
```

### 6.2 Admin User Entity
```
{
  id: Integer (Primary Key),
  username: String (Unique, Required),
  password: String (Hashed, Required),
  email: String,
  createdAt: DateTime
}
```

---

## 7. Use Cases

### UC1: Admin Login
1. Admin enters username and password
2. System validates credentials
3. System generates JWT token
4. Token stored in localStorage
5. Redirect to dashboard

### UC2: Search Students
1. Admin types search query
2. System queries database in real-time
3. Results filtered by name, studentId, or email
4. Table updates immediately

### UC3: Add Student
1. Admin fills form with student details
2. System validates required fields and email
3. System checks Student ID and Email uniqueness
4. If valid, insert record in database
5. Show success notification
6. Clear form and update statistics

### UC4: Import CSV
1. Admin clicks Import CSV button
2. File picker opens, admin selects .csv file
3. System parses CSV line by line
4. Validates each row for required fields
5. Checks for duplicate studentId and email
6. Creates records for valid rows
7. Returns import summary (X added, Y skipped)

---

## 8. Constraints & Assumptions

### 8.1 Constraints
- Single admin user authentication only
- MySQL database must be accessible
- CSV files limited to 5MB
- Supported browsers: Chrome, Firefox, Safari, Edge (desktop)

### 8.2 Assumptions
- All student data is stored in single MySQL database
- Admin credentials are pre-configured in system
- Network connectivity available for backend API
- Browsers support ES6 JavaScript features

---

## 9. Future Enhancements

- Multi-user authentication with role-based access
- Email notifications for student records
- PDF export of student lists
- Student portal for personal information update
- Advanced reporting and analytics
- Mobile app for iOS/Android

---

## 10. Sign-Off

**Document Owner:** Development Team
**Last Updated:** March 2026
**Next Review:** May 2026
