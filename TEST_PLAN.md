# Test Plan Document
## EduTrack - Student Management System

**Version:** 1.0
**Date:** March 2026
**Test Lead:** QA Team
**Status:** Ready for Testing

---

## 1. Introduction

This Test Plan outlines the testing strategy, scope, approach, and resources for the EduTrack Student Management System. It defines the testing types, coverage areas, test cases, and acceptance criteria to ensure the system meets all functional and non-functional requirements.

---

## 2. Scope of Testing

### 2.1 In Scope
- ✅ Authentication and login functionality
- ✅ Student CRUD operations (Create, Read, Update, Delete)
- ✅ Search and filtering operations
- ✅ Column-based sorting
- ✅ Pagination and auto-pagination on scroll
- ✅ CSV bulk data import
- ✅ Dashboard statistics display
- ✅ Form validation (client and server side)
- ✅ Error handling and notifications
- ✅ Database operations and data persistence
- ✅ API endpoint responses

### 2.2 Out of Scope
- ❌ Third-party library testing (Express.js, MySQL, JWT)
- ❌ Load testing beyond 10,000 records
- ❌ Mobile application testing
- ❌ Browser compatibility testing for legacy browsers
- ❌ Security penetration testing

---

## 3. Testing Types

### 3.1 Functional Testing
Testing that system functions work as specified in requirements.

**Coverage:**
- Login/logout functionality
- CRUD operations for students
- Search and filter operations
- Sorting functionality
- Pagination
- CSV import process
- Form validation
- Notification system

### 3.2 Regression Testing
Testing to ensure new changes don't break existing functionality.

**Triggers:**
- After code modifications
- After dependency updates
- Before deployment to production

### 3.3 UI/UX Testing
Testing user interface and user experience.

**Coverage:**
- Page layout and responsiveness
- Button functionality
- Form field interactions
- Navigation flow
- Visual consistency
- Dark theme application
- Scrollbar functionality

### 3.4 Integration Testing
Testing interactions between frontend and backend.

**Coverage:**
- API authentication flow
- Student data flow from UI to database
- Filter and search with API
- CSV import processing
- Statistics calculation

### 3.5 Database Testing
Testing data persistence and integrity.

**Coverage:**
- Data insertion and retrieval
- Unique constraint enforcement
- Foreign key relationships
- Data updates and deletions
- Transaction handling

### 3.6 Performance Testing
Testing system performance and response times.

**Criteria:**
- Page load time < 2 seconds
- Search response < 500ms
- Pagination response < 300ms
- Database query optimization

### 3.7 Error Handling Testing
Testing system behavior under error conditions.

**Coverage:**
- Invalid login attempts
- Form validation errors
- Database connection failures
- Invalid file uploads
- Network timeouts

---

## 4. Test Approach

### 4.1 Test Methodology
- **Manual Testing:** For UI/UX and exploratory testing
- **Automated Testing:** For regression and API testing (future)
- **Black Box Testing:** User functionality without code knowledge
- **White Box Testing:** Code paths and logic verification

### 4.2 Testing Phases

#### Phase 1: Unit Testing (Developer)
- Individual function testing
- Code path coverage
- Edge case validation

#### Phase 2: Integration Testing (QA)
- Component interaction testing
- API endpoint testing
- Database operation verification

#### Phase 3: System Testing (QA)
- End-to-end workflow testing
- Full feature testing
- Cross-browser testing

#### Phase 4: User Acceptance Testing (Admin)
- Real-world scenario testing
- User workflow validation
- Feedback collection

---

## 5. Test Cases

### 5.1 Authentication Testing

| TC# | Test Case | Steps | Expected Result | Status |
|-----|-----------|-------|-----------------|--------|
| TC-001 | Valid Login | 1. Enter username: admin 2. Enter password: admin123 3. Click Sign In | JWT token generated, redirected to dashboard | Pending |
| TC-002 | Invalid Username | 1. Enter invalid username 2. Enter correct password 3. Click Sign In | Error message displayed, login fails | Pending |
| TC-003 | Invalid Password | 1. Enter correct username 2. Enter wrong password 3. Click Sign In | Error message displayed, login fails | Pending |
| TC-004 | Empty Fields | 1. Leave username/password blank 2. Click Sign In | Validation error: "Please enter username and password" | Pending |
| TC-005 | Logout | 1. Click logout button | Session cleared, redirected to login page | Pending |

### 5.2 Student Management Testing

| TC# | Test Case | Steps | Expected Result | Status |
|-----|-----------|-------|-----------------|--------|
| TC-006 | Add Valid Student | 1. Fill all required fields 2. Click "Add Student" | Student created successfully, success notification | Pending |
| TC-007 | Add with Duplicate Student ID | 1. Enter existing Student ID 2. Fill other fields 3. Click Add | Error: "Student ID already exists" | Pending |
| TC-008 | Add with Duplicate Email | 1. Enter existing email 2. Fill other fields 3. Click Add | Error: "Email already registered" | Pending |
| TC-009 | Add with Invalid Email | 1. Enter invalid email format 2. Click Add | Error: "Invalid email format" | Pending |
| TC-010 | Add Missing Required Field | 1. Leave required field empty 2. Click Add | Error message for missing field | Pending |
| TC-011 | Edit Student | 1. Click edit button ✏️ 2. Update fields 3. Click "Update Student" | Student updated successfully | Pending |
| TC-012 | Delete Student | 1. Click delete button 🗑️ 2. Confirm deletion | Student deleted successfully | Pending |
| TC-013 | Cancel Delete | 1. Click delete button 2. Click Cancel | Deletion cancelled, record remains | Pending |

### 5.3 Search & Filter Testing

| TC# | Test Case | Steps | Expected Result | Status |
|-----|-----------|-------|-----------------|--------|
| TC-014 | Search by Name | 1. Type student name in search box | Results filtered to matching name(s) | Pending |
| TC-015 | Search by Student ID | 1. Type Student ID in search box | Results filtered to matching ID | Pending |
| TC-016 | Search by Email | 1. Type email in search box | Results filtered to matching email | Pending |
| TC-017 | Filter by Course | 1. Select course from dropdown | Results filtered by course | Pending |
| TC-018 | Filter by Year | 1. Select year from dropdown | Results filtered by year | Pending |
| TC-019 | Filter by Status | 1. Select status from dropdown | Results filtered by status (Active/Inactive) | Pending |
| TC-020 | Combined Filters | 1. Apply multiple filters 2. Search term | Results match all criteria | Pending |
| TC-021 | Clear Filters | 1. Apply filters 2. Select "All" option | All records displayed | Pending |

### 5.4 Sorting Testing

| TC# | Test Case | Steps | Expected Result | Status |
|-----|-----------|-------|-----------------|--------|
| TC-022 | Sort by Name ASC | 1. Click Name header | Records sorted A-Z, ↑ indicator shown | Pending |
| TC-023 | Sort by Name DESC | 1. Click Name twice | Records sorted Z-A, ↓ indicator shown | Pending |
| TC-024 | Sort by Student ID | 1. Click Student ID header | Records sorted by ID | Pending |
| TC-025 | Sort by Email | 1. Click Email header | Records sorted alphabetically by email | Pending |
| TC-026 | Sort by Course | 1. Click Course header | Records sorted by course code | Pending |
| TC-027 | Sort by Year | 1. Click Year header | Records sorted by year (1-4) | Pending |
| TC-028 | Sort by Status | 1. Click Status header | Records sorted (Active/Inactive) | Pending |

### 5.5 Pagination Testing

| TC# | Test Case | Steps | Expected Result | Status |
|-----|-----------|-------|-----------------|--------|
| TC-029 | Page 1 Display | 1. Login to dashboard | Page 1 shows first 8 records | Pending |
| TC-030 | Navigate to Page 2 | 1. Click page 2 button | Page 2 displays records 9-16 | Pending |
| TC-031 | Navigate to Page 5 | 1. Click page 5 button | Page 5 displays final records | Pending |
| TC-032 | Auto-Pagination Down | 1. On page 1, scroll to 85% | Auto-load page 2 | Pending |
| TC-033 | Auto-Pagination Up | 1. On page 2, scroll to top 15% | Auto-load page 1 | Pending |
| TC-034 | Pagination Info | 1. View footer text | "Showing X of Y students" displayed | Pending |
| TC-035 | Full Scroll Cycle | 1. Page 1 scroll down to page 5 2. Scroll back up to page 1 | All pages load correctly | Pending |

### 5.6 CSV Import Testing

| TC# | Test Case | Steps | Expected Result | Status |
|-----|-----------|-------|-----------------|--------|
| TC-036 | Valid CSV Import | 1. Click Import CSV 2. Select valid CSV file | Import summary: X added, Y skipped | Pending |
| TC-037 | CSV with Duplicates | 1. Import CSV with duplicate IDs | Duplicates skipped with error message | Pending |
| TC-038 | CSV Missing Headers | 1. Select CSV without headers | Parse error displayed | Pending |
| TC-039 | CSV Invalid Format | 1. Select non-CSV file | Error: "Please select a valid CSV file" | Pending |
| TC-040 | CSV Oversized | 1. Select file > 5MB | Error: "File too large" | Pending |
| TC-041 | CSV with Missing Fields | 1. Import CSV missing required fields | Rows skipped with reasons listed | Pending |
| TC-042 | CSV Import Success | 1. Import valid CSV 2. Verify records | All new records appear in table | Pending |

### 5.7 Dashboard Statistics Testing

| TC# | Test Case | Steps | Expected Result | Status |
|-----|-----------|-------|-----------------|--------|
| TC-043 | Initial Stats | 1. Login to dashboard | Stats show correct counts | Pending |
| TC-044 | Stats After Add | 1. Add new student | Total count increments by 1 | Pending |
| TC-045 | Stats After Delete | 1. Delete student | Total count decrements by 1 | Pending |
| TC-046 | Active/Inactive Count | 1. View inactive count | Correct count of inactive students | Pending |
| TC-047 | Unique Courses | 1. View courses count | Correct number of distinct courses | Pending |

### 5.8 Form Validation Testing

| TC# | Test Case | Steps | Expected Result | Status |
|-----|-----------|-------|-----------------|--------|
| TC-048 | Email Format Validation | 1. Enter invalid email 2. Try to submit | Error: "Invalid email format" | Pending |
| TC-049 | Required Fields | 1. Leave required field blank 2. Submit | Error message displayed | Pending |
| TC-050 | Age Range | 1. Enter age < 15 | Accept/Reject per requirements | Pending |
| TC-051 | Phone Format | 1. Enter phone number | Accepts standard formats | Pending |
| TC-052 | Student ID Format | 1. Enter Student ID | Uppercase conversion applied | Pending |

### 5.9 Error Handling Testing

| TC# | Test Case | Steps | Expected Result | Status |
|-----|-----------|-------|-----------------|--------|
| TC-053 | Database Connection Error | 1. Disconnect database 2. Try to load students | Error message: "Failed to load students" | Pending |
| TC-054 | Network Timeout | 1. Slow network 2. Request hangs | Timeout error displayed | Pending |
| TC-055 | Invalid Token | 1. Modify JWT token 2. Make request | 401 error, redirect to login | Pending |
| TC-056 | Null Pointer Exception | 1. Trigger edge case | Graceful error, no crash | Pending |

### 5.10 UI/UX Testing

| TC# | Test Case | Steps | Expected Result | Status |
|-----|-----------|-------|-----------------|--------|
| TC-057 | Dark Theme | 1. View application | Dark theme applied consistently | Pending |
| TC-058 | Scrollbar Visibility | 1. Check scrollbars | Table scrollbar visible, page scrollbar hidden | Pending |
| TC-059 | Notification Display | 1. Perform action that shows notification | Toast appears, auto-dismisses after 3s | Pending |
| TC-060 | Sticky Headers | 1. Scroll table down | Headers remain visible | Pending |

---

## 6. Entry and Exit Criteria

### 6.1 Entry Criteria
- ✅ System development complete
- ✅ Database setup and populated with test data
- ✅ Backend API fully functional
- ✅ Frontend application deployed locally
- ✅ Test cases documented and approved
- ✅ Test environment stable and accessible

### 6.2 Exit Criteria
- ✅ All critical test cases passed (100%)
- ✅ All high-priority bugs fixed and verified
- ✅ Medium-priority bugs marked for future release
- ✅ Code coverage > 80%
- ✅ Performance benchmarks met
- ✅ Security vulnerabilities addressed
- ✅ UAT sign-off from stakeholders

---

## 7. Test Data

### 7.1 Test Users
| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | Administrator |

### 7.2 Sample Student Data
- Initial dataset: 35 students (STU006-STU040)
- Courses: CS, IT, BM, ENG, MATH (5 courses)
- Years: 1-4
- Status: Mix of Active and Inactive

### 7.3 CSV Test Files
- **valid_students.csv** - 10 new students, all valid
- **duplicate_students.csv** - Contains duplicate studentIds
- **invalid_format.csv** - Missing required headers
- **missing_fields.csv** - Some rows missing required fields

---

## 8. Resources

### 8.1 Test Environment
- **OS:** Windows 10/11
- **Browsers:** Chrome 90+, Firefox 88+
- **Server:** localhost:5000
- **Frontend:** localhost:3000
- **Database:** MySQL 5.7+

### 8.2 Test Tools
- Manual Testing: Web Browser + Testing Checklist
- API Testing: Postman (for manual API testing)
- Database Testing: MySQL Workbench
- Logging: Browser DevTools Console

### 8.3 Team Composition
- **QA Engineer:** 1 person
- **Developer:** 1 person
- **Product Owner:** 1 person

---

## 9. Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| Database not accessible | Low | High | Maintain database backups, verify connection before testing |
| CSV parsing errors | Medium | Medium | Test with various CSV formats, error logging |
| Performance degradation | Low | High | Load test with large datasets, optimize queries |
| Forgotten edge cases | Medium | Medium | Code review, peer testing, exploratory testing |
| Browser compatibility | Low | Medium | Test on multiple browsers, use polyfills if needed |

---

## 10. Test Execution Timeline

| Phase | Duration | Start Date | End Date |
|-------|----------|-----------|----------|
| Unit Testing | 3 days | March 1 | March 3 |
| Integration Testing | 4 days | March 4 | March 7 |
| System Testing | 5 days | March 8 | March 12 |
| UAT | 3 days | March 13 | March 15 |
| Bug Fixes & Retesting | 2 days | March 16 | March 17 |
| Deployment Readiness | 1 day | March 18 | March 18 |

---

## 11. Bug Severity Classification

| Severity | Description | Resolution Time |
|----------|-------------|-----------------|
| **Critical** | System crashes, data loss, security breach | Immediate (same day) |
| **High** | Major functionality not working | 1-2 days |
| **Medium** | Minor functionality issues, workaround exists | 3-5 days |
| **Low** | Cosmetic issues, no functional impact | Next release |

---

## 12. Test Report Template

```
Test Execution Report - EduTrack SMS
Date: [Date]
Tester: [Name]
Build Version: [Version]

Summary:
- Total Test Cases: 60
- Passed: __
- Failed: __
- Blocked: __
- Pass Rate: __%

Critical Issues: __
High Issues: __
Medium Issues: __
Low Issues: __

Notes:
[Additional observations]

Sign-Off: [Tester Name] - [Date]
```

---

## 13. Sign-Off

**Prepared By:** QA Lead
**Reviewed By:** Product Manager
**Approved By:** Project Manager
**Date:** March 2026

---

## 14. Approval

| Role | Name | Signature | Date |
|------|------|-----------|------|
| QA Lead | [Name] | __________ | ______ |
| Dev Lead | [Name] | __________ | ______ |
| PM | [Name] | __________ | ______ |
