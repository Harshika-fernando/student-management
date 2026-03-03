# Test Cases Document
## EduTrack - Student Management System

**Version:** 1.0
**Date:** March 2026
**Test Environment:** Windows 10/11, Chrome 90+, Firefox 88+

---

## Quick Reference Format

| Field | Description |
|-------|-------------|
| **TC ID** | Unique Test Case Identifier (TC-001, etc.) |
| **Test Scenario** | High-level scenario from TEST_SCENARIOS.md |
| **Test Case** | Specific test case name/title |
| **Test Steps** | Detailed sequential steps to execute |
| **Test Data** | Input data required for the test |
| **Expected Result** | What should happen if system works correctly |
| **Actual Result** | What actually happened (filled during execution) |
| **Status** | Pass / Fail / Blocked |

---

## Test Case Execution Template

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-XXX                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: [Scenario Name]                                  │
│ Test Case: [Test Case Title]                                    │
│ Priority: [Critical/High/Medium/Low]                            │
│ Module: [Module Name]                                           │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. [Step 1]                                                     │
│ 2. [Step 2]                                                     │
│ ...                                                             │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Input 1: [Value]                                              │
│ • Input 2: [Value]                                              │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ [Expected behavior/output]                                      │
│                                                                 │
│ Actual Result:                                                  │
│ [Actual behavior/output - to be filled during execution]        │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments: [Any notes or observations]                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## Test Cases

---

### TC-001: Valid Admin Login

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-001                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Admin User Login Process                         │
│ Test Case: Valid Login with Correct Credentials                 │
│ Priority: Critical                                              │
│ Module: Authentication                                          │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Open application URL http://localhost:3000                   │
│ 2. Verify login page displays                                   │
│ 3. Click on "Username" input field                              │
│ 4. Enter username: "admin"                                      │
│ 5. Click on "Password" input field                              │
│ 6. Enter password: "admin123"                                   │
│ 7. Click "Sign In" button                                       │
│ 8. Wait for 2 seconds for page load                             │
│ 9. Verify dashboard displays with student records               │
│ 10. Verify navigation menu is accessible                        │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Username: admin                                               │
│ • Password: admin123                                            │
│ • Browser: Chrome v90+                                          │
│ • Network: Stable internet connection                           │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Login page accepts credentials without validation errors      │
│ • JWT token is generated and stored in localStorage             │
│ • Admin user object stored in localStorage                      │
│ • User is redirected to dashboard page                          │
│ • Dashboard displays with all student records                   │
│ • Admin name "admin" displays in header                         │
│ • Statistics cards show correct counts                          │
│ • No console errors                                             │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-002: Invalid Username Login

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-002                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Admin User Login Process                         │
│ Test Case: Login with Invalid Username                          │
│ Priority: Critical                                              │
│ Module: Authentication                                          │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Open application URL http://localhost:3000                   │
│ 2. Enter username: "invaliduser"                                │
│ 3. Enter password: "admin123"                                   │
│ 4. Click "Sign In" button                                       │
│ 5. Observe error message                                        │
│ 6. Verify login page is still displayed                         │
│ 7. Verify user is NOT redirected to dashboard                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Username: invaliduser                                         │
│ • Password: admin123                                            │
│ • Expected error: "Login failed" or similar                     │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Error message displays: "❗ Login failed" or similar           │
│ • Error message has red styling (danger color)                  │
│ • Login button re-enables for retry                             │
│ • User remains on login page                                    │
│ • No token generated in localStorage                            │
│ • User cannot access dashboard                                  │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-003: Invalid Password Login

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-003                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Admin User Login Process                         │
│ Test Case: Login with Invalid Password                          │
│ Priority: Critical                                              │
│ Module: Authentication                                          │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Open application URL                                         │
│ 2. Enter username: "admin"                                      │
│ 3. Enter password: "wrongpassword"                              │
│ 4. Click "Sign In" button                                       │
│ 5. Observe error message                                        │
│ 6. Verify login page is still displayed                         │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Username: admin                                               │
│ • Password: wrongpassword                                       │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Error message displays: "❗ Login failed" or similar           │
│ • Error displayed with red styling                              │
│ • User remains on login page                                    │
│ • No authentication token generated                             │
│ • User cannot access dashboard                                  │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-004: Empty Login Fields

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-004                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Admin User Login Process                         │
│ Test Case: Login with Empty Username and Password              │
│ Priority: Critical                                              │
│ Module: Form Validation, Authentication                         │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Open application login page                                  │
│ 2. Leave username field empty                                   │
│ 3. Leave password field empty                                   │
│ 4. Click "Sign In" button                                       │
│ 5. Observe validation message                                   │
│ 6. Verify no API call is made                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Username: [empty]                                             │
│ • Password: [empty]                                             │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Client-side validation catches empty fields                   │
│ • Error message: "Please enter username and password"           │
│ • Error displayed with red styling                              │
│ • No API request sent to backend                                │
│ • User remains on login page                                    │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-005: Logout Functionality

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-005                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Admin User Login Process                         │
│ Test Case: Logout and Session Termination                       │
│ Priority: Critical                                              │
│ Module: Session Management, Authentication                      │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login successfully with admin/admin123                       │
│ 2. Verify dashboard displays                                    │
│ 3. Click "Logout" button in top-right header                    │
│ 4. Observe logout process                                       │
│ 5. Verify redirected to login page                              │
│ 6. Verify localStorage tokens are cleared                       │
│ 7. Attempt to access dashboard directly - should fail           │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Initial login: admin/admin123                                 │
│ • localStorage keys to check: sms_token, sms_admin              │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Logout button click is registered                             │
│ • Success notification: "👋 Logged out"                         │
│ • JWT token removed from localStorage                           │
│ • Admin user object removed from localStorage                   │
│ • User redirected to login page                                 │
│ • Direct access to dashboard only shows login page              │
│ • Browser back button doesn't restore session                   │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-006: Add New Valid Student

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-006                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Complete Student Lifecycle                       │
│ Test Case: Create New Student with Valid Data                   │
│ Priority: Critical                                              │
│ Module: CRUD Operations, Form Handling, Validation              │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login successfully                                           │
│ 2. Verify form is in "Add New Student" mode                     │
│ 3. Fill Full Name: "John Williams"                              │
│ 4. Fill Student ID: "STU100"                                    │
│ 5. Fill Age: "21"                                               │
│ 6. Fill Email: "john.williams@edu.lk"                           │
│ 7. Fill Phone: "0771234567"                                     │
│ 8. Select Course: "CS"                                          │
│ 9. Select Year: "2"                                             │
│ 10. Keep Status: "Active"                                       │
│ 11. Click "Add Student" button                                  │
│ 12. Observe success notification                                │
│ 13. Verify form clears                                          │
│ 14. Scroll to find new student in table                         │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Full Name: John Williams                                      │
│ • Student ID: STU100                                            │
│ • Age: 21                                                       │
│ • Email: john.williams@edu.lk                                   │
│ • Phone: 0771234567                                             │
│ • Course: CS (Computer Science)                                 │
│ • Year: 2                                                       │
│ • Status: Active                                                │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Form validation passes without errors                         │
│ • API call succeeds (201 Created)                               │
│ • Success notification: "✅ John Williams added!"               │
│ • Notification auto-dismisses after 3 seconds                   │
│ • All form fields clear                                         │
│ • New student appears in table with correct data                │
│ • Avatar with initials "JW" displays                            │
│ • Total student count increments by 1                           │
│ • New student visible when searching for "John"                 │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-007: Add Student with Duplicate ID

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-007                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Duplicate Student Prevention                     │
│ Test Case: Prevent Creation with Duplicate Student ID           │
│ Priority: Critical                                              │
│ Module: Validation, Database Constraints                        │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login and navigate to add student form                       │
│ 2. Fill Full Name: "Test Student"                               │
│ 3. Fill Student ID: "STU006" (existing ID)                      │
│ 4. Fill Email: "newunique@edu.lk"                               │
│ 5. Fill other required fields                                   │
│ 6. Click "Add Student" button                                   │
│ 7. Observe error response                                       │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Student ID: STU006 (already exists in DB)                     │
│ • Email: newunique@edu.lk (unique)                              │
│ • Other fields: valid data                                      │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • API returns 409 Conflict error                                │
│ • Error message: "❗ Student ID already exists"                 │
│ • Error displays with red styling (danger)                      │
│ • Form fields retain user input                                 │
│ • Student is NOT added to database                              │
│ • Total count remains unchanged                                 │
│ • User can correct and retry                                    │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-008: Add Student with Duplicate Email

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-008                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Duplicate Student Prevention                     │
│ Test Case: Prevent Creation with Duplicate Email                │
│ Priority: Critical                                              │
│ Module: Validation, Database Constraints                        │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login and navigate to add student form                       │
│ 2. Fill Full Name: "Another Student"                            │
│ 3. Fill Student ID: "STU200" (unique)                           │
│ 4. Fill Email: "harsha@edu.lk" (existing email)                 │
│ 5. Fill other required fields validly                           │
│ 6. Click "Add Student" button                                   │
│ 7. Observe error response                                       │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Student ID: STU200 (unique)                                   │
│ • Email: harsha@edu.lk (already exists)                         │
│ • Other fields: valid                                           │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • API returns 409 Conflict error                                │
│ • Error message: "❗ Email already registered"                  │
│ • Error displays with danger styling                            │
│ • Form fields retain input                                      │
│ • Student NOT added                                             │
│ • Total count unchanged                                         │
│ • User can correct and retry with new email                     │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-009: Add Student with Missing Required Field

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-009                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Form Validation on Student Entry                 │
│ Test Case: Validation Error for Missing Required Fields         │
│ Priority: High                                                  │
│ Module: Form Validation                                         │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login and open add student form                              │
│ 2. Fill Full Name: "Test Student"                               │
│ 3. SKIP Student ID field (required)                             │
│ 4. Fill Email: "test@edu.lk"                                    │
│ 5. Select Course: "IT"                                          │
│ 6. Click "Add Student" button                                   │
│ 7. Observe validation response                                  │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Full Name: Test Student (filled)                              │
│ • Student ID: [empty] (required field)                          │
│ • Email: test@edu.lk (filled)                                   │
│ • Course: IT (filled)                                           │
│ • Year: [empty] (required field)                                │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Client-side validation catches missing fields                 │
│ • Error message: "❗ Student ID is required"                    │
│ • Form prevents submission                                      │
│ • No API call made                                              │
│ • Form retains entered data                                     │
│ • User can add missing fields and retry                         │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-010: Add Student with Invalid Email Format

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-010                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Form Validation on Student Entry                 │
│ Test Case: Email Format Validation                              │
│ Priority: High                                                  │
│ Module: Form Validation                                         │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login and open add student form                              │
│ 2. Fill all required fields with valid data                     │
│ 3. Fill Email with invalid format: "notanemail"                 │
│ 4. Click "Add Student" button                                   │
│ 5. Observe validation error                                     │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • All fields: valid                                             │
│ • Email: "notanemail" (invalid format - no @)                   │
│ • Email: "test@" (invalid - no domain)                          │
│ • Email: "@edu.lk" (invalid - no username)                      │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Client-side validation triggers                               │
│ • Error message: "❗ Invalid email format"                      │
│ • Form prevents API submission                                  │
│ • Form retains all data entered                                 │
│ • User can correct email and retry                              │
│ • Valid emails like "test@edu.lk" accept without error          │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-011: Edit Student Record

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-011                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Complete Student Lifecycle                       │
│ Test Case: Update Existing Student Record                       │
│ Priority: Critical                                              │
│ Module: CRUD Operations, Form Handling                          │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login and view student table                                 │
│ 2. Click edit button (✏️) for student "John Williams"           │
│ 3. Verify form loads with student data                          │
│ 4. Verify form title changed to "Edit Student"                  │
│ 5. Verify button changed to "Update Student"                    │
│ 6. Change Year from 2 to 3                                      │
│ 7. Change Status from Active to Inactive                        │
│ 8. Click "Update Student" button                                │
│ 9. Observe success notification                                 │
│ 10. Verify changes reflected in table                           │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Student to edit: John Williams (STU100)                       │
│ • Original Year: 2                                              │
│ • New Year: 3                                                   │
│ • Original Status: Active                                       │
│ • New Status: Inactive                                          │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Edit button click populates form with student data            │
│ • Form title changes to "Edit Student"                          │
│ • Mode badge changes to "EDIT" with yellow styling              │
│ • Button icon and text update to "💾 Update Student"            │
│ • Form retains all original data                                │
│ • Submit button calls UPDATE endpoint (PUT)                     │
│ • Success notification: "✏️ John Williams updated!"             │
│ • Form clears after update                                      │
│ • Table shows updated record immediately                        │
│ • Database reflects changes                                     │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-012: Delete Student Record

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-012                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Complete Student Lifecycle                       │
│ Test Case: Delete Student with Confirmation                     │
│ Priority: Critical                                              │
│ Module: CRUD Operations, Modal Handling                         │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login and view student table                                 │
│ 2. Find student "John Williams" in table                        │
│ 3. Click delete button (🗑️) for the student                     │
│ 4. Observe confirmation modal opens                             │
│ 5. Verify modal shows: "Are you sure...?"                       │
│ 6. Verify modal shows student name: "John Williams"             │
│ 7. Verify "Cancel" and "Delete" buttons in modal                │
│ 8. Click "Delete" button to confirm                             │
│ 9. Observe deletion process                                     │
│ 10. Verify student removed from table                           │
│ 11. Verify success notification                                 │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Student to delete: John Williams (STU100)                     │
│ • Confirmation modal title: "🗑️ Delete Student?"                │
│ • Warning text: "This cannot be undone"                         │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Delete button click opens confirmation modal                  │
│ • Modal displays correct student name                           │
│ • Modal contains "Cannot be undone" warning                     │
│ • Cancel button closes modal without deletion                   │
│ • Delete button confirms and removes record                     │
│ • API DELETE call successful                                    │
│ • Warning notification: "🗑️ Student deleted"                   │
│ • Student disappears from table immediately                     │
│ • Total count decrements by 1                                   │
│ • Record removed from database                                  │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-013: Cancel Student Deletion

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-013                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Complete Student Lifecycle                       │
│ Test Case: Cancel Deletion from Confirmation Modal              │
│ Priority: High                                                  │
│ Module: Modal Handling, Data Integrity                          │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login and view student table                                 │
│ 2. Click delete button (🗑️) for any student                     │
│ 3. Confirm modal opens                                          │
│ 4. Click "Cancel" button                                        │
│ 5. Verify modal closes                                          │
│ 6. Verify student still visible in table                        │
│ 7. Verify database was not modified                             │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Student to test with: Any student in table                    │
│ • Initial count: Note total before test                         │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Delete button triggers confirmation modal                     │
│ • Cancel button click closes modal                              │
│ • Modal dismissed without any action                            │
│ • Student record remains in table                               │
│ • Student count unchanged                                       │
│ • Database unchanged                                            │
│ • No DELETE API call made                                       │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-014: Search Student by Name

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-014                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Real-Time Student Search                         │
│ Test Case: Search Students by Name                              │
│ Priority: High                                                  │
│ Module: Search Engine, Real-time Filtering                      │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login to dashboard                                           │
│ 2. Locate search box in table header                            │
│ 3. Click search box and type "Harsha"                           │
│ 4. Observe table filters in real-time                           │
│ 5. Verify only matching students display                        │
│ 6. Clear search box                                             │
│ 7. Verify all students display again                            │
│ 8. Test with partial name: "Ha" → should show matches           │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Search term: "Harsha" (existing student name)                 │
│ • Partial search: "Ha"                                          │
│ • Case test: "harsha" (lowercase)                               │
│ • No match: "ZZZZ"                                              │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Search box accepts input in real-time                         │
│ • Table filters immediately as typing happens                   │
│ • Results match search term (case-insensitive)                  │
│ • Partial matches show relevant students                        │
│ • Search is not case-sensitive                                  │
│ • Clearing search restores all records                          │
│ • No match returns empty state                                  │
│ • Response time < 500ms                                         │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-015: Filter Students by Course

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-015                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Multi-Criteria Filtering                         │
│ Test Case: Filter Student Records by Course                     │
│ Priority: High                                                  │
│ Module: Filter Engine, Data Filtering                           │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login to dashboard                                           │
│ 2. Locate "All Courses" dropdown                                │
│ 3. Click dropdown to expand options                             │
│ 4. Select "CS" from dropdown                                    │
│ 5. Observe table filters immediately                            │
│ 6. Verify only CS students display                              │
│ 7. Change to "IT" course                                        │
│ 8. Verify new results show only IT students                     │
│ 9. Select "All Courses" to reset                                │
│ 10. Verify all students display again                           │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Courses: CS, IT, BM, ENG, MATH                                │
│ • Valid selections: Each course option                          │
│ • Reset option: "All Courses"                                   │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Dropdown opens with all course options                        │
│ • Selecting course filters table in real-time                   │
│ • Only matching course students display                         │
│ • Each course selection works correctly                         │
│ • "All Courses" option resets filter                            │
│ • Statistics update to show filtered counts                     │
│ • Page resets to page 1 on filter change                        │
│ • All other filters remain intact                               │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-016: Sort by Name Column

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-016                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Column-Based Sorting                             │
│ Test Case: Sort Students by Name Ascending/Descending           │
│ Priority: High                                                  │
│ Module: Sorting Engine, Data Ordering                           │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login to dashboard                                           │
│ 2. Locate "Student" column header                               │
│ 3. Click on column header                                       │
│ 4. Observe sort order changes to A→Z (ascending)                │
│ 5. Verify ↑ indicator shows next to "Student"                   │
│ 6. Verify table re-sorts with first name A-Z                    │
│ 7. Click "Student" header again                                 │
│ 8. Verify sort switches to Z→A (descending)                     │
│ 9. Verify ↓ indicator shows next to "Student"                   │
│ 10. Verify different column deselects previous sort             │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Students with names: Amandi, Arjun, Harsha, John, etc.        │
│ • Expected A-Z order: Amandi, Arjun, Dinesha, ...               │
│ • Expected Z-A order: Vikram, Tharusha, Sineth, ...             │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Clicking column header initiates sort                         │
│ • First click: A-Z ascending sort (↑ indicator)                 │
│ • Second click: Z-A descending sort (↓ indicator)               │
│ • Third click: Returns to original or applies other logic       │
│ • Students ordered correctly (alphabetically)                   │
│ • Other sort indicators clear when new column selected          │
│ • Sort persists during pagination                               │
│ • Sorting works with filters applied                            │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-017: Forward Pagination with Auto-Scroll

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-017                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Auto-Pagination on Scroll (Forward)              │
│ Test Case: Automatic Page Advancement on Downward Scroll        │
│ Priority: High                                                  │
│ Module: Pagination Engine, Scroll Handling                      │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login to dashboard                                           │
│ 2. Verify Page 1 displayed (records 1-8, e.g., STU006-STU013)   │
│ 3. Slowly scroll down within table wrapper                      │
│ 4. Continue scrolling until reaching 85% of table height        │
│ 5. Wait for automatic page transition                           │
│ 6. Observe Page 2 loads (records 9-16, STU014-STU021)           │
│ 7. Scroll position resets to top of Page 2 data                 │
│ 8. Continue scrolling down on Page 2                            │
│ 9. Reach 85% scroll → triggers Page 3 load                      │
│ 10. Verify can reach Page 5 through continuous scrolling        │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Total students: 40 (5 pages × 8 per page)                     │
│ • Page 1: Records 1-8 (STU006-STU013)                           │
│ • Page 2: Records 9-16 (STU014-STU021)                          │
│ • Page 3: Records 17-24 (STU022-STU029)                         │
│ • Page 4: Records 25-32 (STU030-STU037)                         │
│ • Page 5: Records 33-40 (STU038-STU040 +3)                      │
│ • Scroll threshold: 85%                                         │
│ • Cooldown: 600ms between page transitions                      │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Page 1 displays records 1-8 initially                         │
│ • Scrolling down to 85% triggers page transition                │
│ • Smooth transition to Page 2 with records 9-16                 │
│ • Scroll position resets to reasonable position in new page     │
│ • Can continue scrolling to reach subsequent pages              │
│ • Each page transition happens automatically                    │
│ • 600ms cooldown prevents multiple rapid transitions            │
│ • Page counter updates (e.g., "2" button highlights)            │
│ • All 5 pages accessible through continuous scrolling           │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-018: Backward Pagination with Auto-Scroll

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-018                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: Auto-Pagination on Scroll (Backward)             │
│ Test Case: Automatic Page Reversion on Upward Scroll            │
│ Priority: High                                                  │
│ Module: Pagination Engine, Scroll Handling                      │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Navigate to Page 5 (records 33-40)                           │
│ 2. Scroll up within the table                                   │
│ 3. Continue scrolling until reaching 15% from top               │
│ 4. Wait for automatic page transition                           │
│ 5. Observe Page 4 loads (records 25-32)                         │
│ 6. Scroll position sets to bottom of Page 4 data                │
│ 7. Continue scrolling up                                        │
│ 8. Reach 15% scroll → triggers Page 3 load                      │
│ 9. Verify can reach Page 1 through continuous scrolling up      │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • Starting page: Page 5 (records 33-40)                         │
│ • Expected path: Page 5 → 4 → 3 → 2 → 1                         │
│ • Scroll threshold: 15% from top                                │
│ • Cooldown: 600ms between transitions                           │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Page 5 displays initially (records 33-40)                     │
│ • Scrolling up to 15% triggers backward transition              │
│ • Smooth transition to Page 4 with records 25-32                │
│ • Scroll position sets to visible position in new page          │
│ • Can continue scrolling up for previous pages                  │
│ • All backward transitions trigger automatically                │
│ • Each page loads with correct data                             │
│ • Reaches Page 1 successfully                                   │
│ • Page counter updates accordingly                              │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-019: CSV Import with Valid Data

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-019                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: CSV File Import (Valid Data)                     │
│ Test Case: Successfully Import Valid CSV File                   │
│ Priority: High                                                  │
│ Module: File Upload, CSV Parsing, Data Import                   │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Login to dashboard                                           │
│ 2. Locate "📥 Import CSV" button in table header                │
│ 3. Click import button                                          │
│ 4. File picker dialog opens                                     │
│ 5. Navigate to valid CSV file: students-template.csv            │
│ 6. Select file and click Open                                   │
│ 7. Wait for import process to complete                          │
│ 8. Observe success notification                                 │
│ 9. Verify import summary message                                │
│ 10. Check new students appear in table                          │
│ 11. Verify database updated with new records                    │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • CSV File: students-template.csv (35 students)                 │
│ • All records are valid with required fields                    │
│ • No duplicates in import file                                  │
│ • Expected: 35 added, 0 skipped                                 │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Import button click opens file picker                         │
│ • CSV file selection accepted                                   │
│ • File upload succeeds (no size errors)                         │
│ • CSV parsing completes without errors                          │
│ • All 35 records imported successfully                          │
│ • Success notification: "✅ Import completed: 35 added, 0 skipped" │
│ • New students immediately visible in table                     │
│ • Total student count increases by 35                           │
│ • All imported records have correct data                         │
│ • Statistics update to reflect new count                        │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

### TC-020: CSV Import with Duplicate Records

```
┌─────────────────────────────────────────────────────────────────┐
│ TC ID: TC-020                                                   │
├─────────────────────────────────────────────────────────────────┤
│ Test Scenario: CSV Import with Duplicates                       │
│ Test Case: Handle Duplicate Records During CSV Import           │
│ Priority: High                                                  │
│ Module: Validation, Error Handling, Data Integrity              │
│ Tester: _________________    Date: _________________            │
├─────────────────────────────────────────────────────────────────┤
│ Test Steps:                                                     │
│ 1. Create test CSV with 10 new students + 5 duplicates         │
│ 2. Login and open Import CSV dialog                             │
│ 3. Select test CSV file                                         │
│ 4. Wait for import to complete                                  │
│ 5. Observe import summary notification                          │
│ 6. Verify message shows "10 added, 5 skipped"                   │
│ 7. Check table shows only new 10 records added                  │
│ 8. Verify duplicates rejected with error reasons                │
├─────────────────────────────────────────────────────────────────┤
│ Test Data:                                                      │
│ • CSV records: 15 total (10 new + 5 duplicates)                 │
│ • Duplicate types: Same StudentId, Same Email                   │
│ • Expected result: 10 added, 5 skipped                          │
├─────────────────────────────────────────────────────────────────┤
│ Expected Result:                                                │
│ • Import validates each record before insertion                 │
│ • Duplicate StudentId detected and skipped                      │
│ • Duplicate Email detected and skipped                          │
│ • Import summary: "✅ Import completed: 10 added, 5 skipped"    │
│ • Error details logged for debugging                            │
│ • Only valid new records inserted into database                 │
│ • All duplicates remain skipped (not inserted)                  │
│ • Total count increases by exactly 10                           │
│ • Database integrity maintained                                 │
│                                                                 │
│ Actual Result:                                                  │
│ ____________________________________                            │
│                                                                 │
│ Status: [ ] PASS  [ ] FAIL  [ ] BLOCKED                         │
│                                                                 │
│ Comments:                                                       │
│ ____________________________________                            │
└─────────────────────────────────────────────────────────────────┘
```

---

## Summary Table

| TC ID | Test Case | Priority | Module | Status |
|-------|-----------|----------|--------|--------|
| TC-001 | Valid Admin Login | Critical | Authentication | Pending |
| TC-002 | Invalid Username | Critical | Authentication | Pending |
| TC-003 | Invalid Password | Critical | Authentication | Pending |
| TC-004 | Empty Login Fields | Critical | Validation | Pending |
| TC-005 | Logout Functionality | Critical | Session Mgmt | Pending |
| TC-006 | Add New Student | Critical | CRUD | Pending |
| TC-007 | Duplicate Student ID | Critical | Validation | Pending |
| TC-008 | Duplicate Email | Critical | Validation | Pending |
| TC-009 | Missing Required Field | High | Validation | Pending |
| TC-010 | Invalid Email Format | High | Validation | Pending |
| TC-011 | Edit Student Record | Critical | CRUD | Pending |
| TC-012 | Delete Student | Critical | CRUD | Pending |
| TC-013 | Cancel Delete | High | Modal | Pending |
| TC-014 | Search by Name | High | Search | Pending |
| TC-015 | Filter by Course | High | Filter | Pending |
| TC-016 | Sort by Name | High | Sort | Pending |
| TC-017 | Forward Pagination | High | Pagination | Pending |
| TC-018 | Backward Pagination | High | Pagination | Pending |
| TC-019 | CSV Import Valid | High | Import | Pending |
| TC-020 | CSV Import Duplicates | High | Import | Pending |

**Total Test Cases: 20+ (expandable with additional cases)**

---

## Test Execution Instructions

### Before Testing:
1. ✅ Verify backend is running (http://localhost:5000)
2. ✅ Verify frontend is running (http://localhost:3000)
3. ✅ Verify database is accessible and populated with sample data
4. ✅ Clear browser localStorage to ensure clean login state
5. ✅ Print this document or open in browser

### During Testing:
1. Execute each test case in sequence
2. Document actual results in "Actual Result" section
3. Mark status: PASS / FAIL / BLOCKED
4. Add any comments or observations
5. If FAIL encountered, document exact error and steps to reproduce

### After Testing:
1. Count total PASS / FAIL / BLOCKED
2. Calculate Pass Rate = (PASS / Total) × 100
3. Document all critical failures for immediate fix
4. Schedule re-test for fixed issues
5. Prepare test summary report

---

## Sign-Off

**Document Prepared By:** QA Lead
**Ready for Testing:** ✅ Yes
**Test Environment:** Windows 10/11, Chrome 90+, Firefox 88+
**Date:**  _________________

--

This detailed test case document provides everything needed for systematic testing of the EduTrack application!
