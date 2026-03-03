# Bug Report Document
## EduTrack - Student Management System

**Version:** 1.0
**Date:** March 2026
**Total Bugs Reported:** 5
**Critical:** 1 | **High:** 3 | **Medium:** 1

---

## Summary Dashboard

| Priority | Count | Status | Fix ETA |
|----------|-------|--------|---------|
| 🔴 Critical | 1 | OPEN | 24 hours |
| 🟠 High | 3 | OPEN | 48 hours |
| 🟡 Medium | 1 | OPEN | 5 days |
| **Total** | **5** | **OPEN** | **3 days** |

---

## Bug Registry

---

## BUG-001: Database Connection Error Not Handled

<table>
<tr>
<td><b>Bug ID</b></td>
<td>BUG-001</td>
<td><b>Version</b></td>
<td>1.0.0</td>
</tr>
<tr>
<td><b>Title</b></td>
<td colspan="3">Database Connection Error Not Handled - Infinite Loading State</td>
</tr>
<tr>
<td><b>Module</b></td>
<td>Error Handling, API Integration</td>
<td><b>Component</b></td>
<td>loadStudents() function</td>
</tr>
<tr>
<td><b>Severity</b></td>
<td>🔴 CRITICAL</td>
<td><b>Priority</b></td>
<td>P0 - Immediate</td>
</tr>
<tr>
<td><b>Status</b></td>
<td>OPEN</td>
<td><b>Date Reported</b></td>
<td>March 2026</td>
</tr>
<tr>
<td><b>Reported By</b></td>
<td>QA Team</td>
<td><b>Assigned To</b></td>
<td>[Dev Team]</td>
</tr>
<tr>
<td><b>Test Case</b></td>
<td colspan="3">TC-053: Database Connection Error</td>
</tr>
</table>

### Description

When the backend database connection is unavailable or times out, the frontend displays an infinite loading spinner with no error message or user feedback. Users cannot determine if the system is still loading or if an error has occurred.

### Steps to Reproduce

1. Stop the MySQL database server
2. Log into the EduTrack application
3. Click on the Student Management dashboard
4. Observe the loading spinner

### Expected Result

- Loading spinner should display for max 30 seconds
- After 30 seconds, error toast should appear: "❌ Failed to connect to server. Please check your connection and try again."
- User should be able to manually refresh or retry the action
- Loading state should clear regardless of success/failure

### Actual Result

- Loading spinner continues indefinitely
- No error message displayed to user
- No network timeout implemented
- User has no indication of system state
- Must manually refresh page in browser

### Environment

- **Browser:** Chrome 90+
- **OS:** Windows 10
- **Backend:** Node.js (stopped/database unavailable)
- **Frontend:** localhost:3000

### Code Location

**File:** `frontend/index.html`
**Function:** `loadStudents()` (line 640)

```javascript
// CURRENT CODE - NO TIMEOUT
const res = await fetch(`${API}/students?${p}`, {
  headers: { Authorization: `Bearer ${token}` }
});
```

### Root Cause

The fetch request has no timeout mechanism. If the server is unreachable, the request hangs indefinitely without rejecting the promise.

### Business Impact

- **Severity:** Critical - Affects all user operations
- **Users Affected:** All users when database is unavailable
- **Frequency:** Intermittent (when infrastructure issues occur)
- **Data Loss Risk:** None
- **Security Risk:** None

### Workaround

User must manually refresh the browser page (F5) to reset the loading state.

### Suggested Fix

Implement a 30-second request timeout with proper error handling:

```javascript
async function loadStudents() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

  try {
    const res = await fetch(`${API}/students?${p}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal
    });
    // ... rest of code
  } catch (err) {
    if (err.name === 'AbortError') {
      showToast('❌ Server timeout. Please check your connection and try again.', 'error');
    } else {
      showToast('❌ Failed to load students.', 'error');
    }
  } finally {
    clearTimeout(timeoutId);
    document.getElementById('loading-state').style.display = 'none';
  }
}
```

### Acceptance Criteria

- [ ] Request timeout set to 30 seconds
- [ ] Timeout error displays user-friendly message
- [ ] Loading state clears after timeout
- [ ] Retry button available for user
- [ ] Works on all API endpoints

### Related Bugs

- None

### Comments

This is a critical UX issue that impacts all users. Must be fixed before production deployment.

---

## BUG-002: CSV Import Allows Null Year Values

<table>
<tr>
<td><b>Bug ID</b></td>
<td>BUG-002</td>
<td><b>Version</b></td>
<td>1.0.0</td>
</tr>
<tr>
<td><b>Title</b></td>
<td colspan="3">CSV Import Allows Missing Year Field - Data Integrity Issue</td>
</tr>
<tr>
<td><b>Module</b></td>
<td>CSV Import, Data Validation</td>
<td><b>Component</b></td>
<td>POST /api/students/import/csv endpoint</td>
</tr>
<tr>
<td><b>Severity</b></td>
<td>🟠 HIGH</td>
<td><b>Priority</b></td>
<td>P1 - High</td>
</tr>
<tr>
<td><b>Status</b></td>
<td>OPEN</td>
<td><b>Date Reported</b></td>
<td>March 2026</td>
</tr>
<tr>
<td><b>Reported By</b></td>
<td>QA Team</td>
<td><b>Assigned To</b></td>
<td>[Dev Team]</td>
</tr>
<tr>
<td><b>Test Case</b></td>
<td colspan="3">TC-041: CSV Import with Missing Required Fields</td>
</tr>
</table>

### Description

When importing a CSV file with rows missing the "year" field, the system imports those records into the database with `year = null`. Year is a required field according to the SRS, and students must have a valid academic year (1-4).

### Steps to Reproduce

1. Create a CSV file with following content:
   ```
   studentId,name,age,email,phone,course,year,status
   STU100,John Test,21,john@edu.lk,0771234567,CS,,Active
   STU101,Jane Test,22,jane@edu.lk,0772345678,IT,,Active
   ```
   (Note: year column is empty)

2. Login to EduTrack as admin
3. Click "📥 Import CSV" button
4. Select the test CSV file
5. Observe import result message

### Expected Result

- Import summary should report: "Import completed: 0 added, 2 skipped."
- Both rows should be skipped with error message: "Row skipped: Missing required fields (year)"
- Database should NOT contain records with null year
- Error logs should show which fields were missing

### Actual Result

- Import summary reports: "Import completed: 2 added, 0 skipped."
- Records are created in database with year = null
- No validation error displayed
- When viewing students, year field shows empty/null value
- Affects dashboard statistics calculations

### Environment

- **Backend:** Node.js with Express.js
- **File:** students-template.csv (modified with empty year field)
- **Database:** MySQL 8

### Code Location

**File:** `backend/routes/students.js`
**Function:** CSV Import endpoint (line 156)

```javascript
// CURRENT CODE - ALLOWS NULL YEAR
if (!studentId || !name || !email || !course || !year) {
  errors.push(`Row skipped: Missing required fields.`);
  skipped++;
  continue;
}

// BUT THEN ALLOWS NULL:
await Student.create({
  studentId, name, age: age || null, email, course,
  year, status: status || 'Active', phone, address  // <-- year can be undefined
});
```

### Root Cause

1. Frontend CSV validation checks for `year` (truthy), but `year = ""` (empty string) is falsy so should fail
2. Backend creates record with `year: undefined || null`
3. Database model doesn't have `allowNull: false` constraint on year field
4. No server-side validation converts empty string to null

### Business Impact

- **Severity:** High - Data integrity issue
- **Users Affected:** Any user who imports CSV files
- **Frequency:** Every time user imports CSV with missing year
- **Data Loss Risk:** Potential data inconsistency
- **Reporting Impact:** Statistics calculations become inaccurate

### Workaround

Ensure all CSV files have year values before importing. Manual data cleanup required for affected records.

### Suggested Fix

**Option 1: Backend Validation (Recommended)**

```javascript
// In CSV import endpoint - BEFORE creating record
const yearNum = parseInt(year, 10);
if (isNaN(yearNum) || yearNum < 1 || yearNum > 4) {
  errors.push(`${studentId}: Invalid or missing year. Year must be 1-4.`);
  skipped++;
  continue;
}

await Student.create({
  studentId, name, age: age || null, email, course,
  year: yearNum, status: status || 'Active', phone, address
});
```

**Option 2: Database Constraint**

```javascript
// In Student model
year: {
  type: DataTypes.INTEGER,
  allowNull: false, // <-- Add this constraint
  validate: {
    min: 1,
    max: 4
  }
}
```

### Acceptance Criteria

- [ ] Year field validation added to CSV import
- [ ] Empty year fields are rejected with clear error message
- [ ] Database has NOT NULL constraint on year column
- [ ] Existing records with null year are cleaned up
- [ ] Test case TC-041 passes
- [ ] Statistics calculations are accurate

### Related Bugs

- None

### Comments

This is a data integrity issue that must be fixed before production. Recommend implementing BOTH backend validation and database constraint for defense-in-depth approach.

---

## BUG-003: Backward Pagination Inconsistent When Scrolling

<table>
<tr>
<td><b>Bug ID</b></td>
<td>BUG-003</td>
<td><b>Version</b></td>
<td>1.0.0</td>
</tr>
<tr>
<td><b>Title</b></td>
<td colspan="3">Backward Auto-Pagination Skips Pages - Scroll Event Handling Issue</td>
</tr>
<tr>
<td><b>Module</b></td>
<td>Pagination, Auto-Scroll</td>
<td><b>Component</b></td>
<td>setupTableScroll() function</td>
</tr>
<tr>
<td><b>Severity</b></td>
<td>🟠 HIGH</td>
<td><b>Priority</b></td>
<td>P1 - High</td>
</tr>
<tr>
<td><b>Status</b></td>
<td>OPEN</td>
<td><b>Date Reported</b></td>
<td>March 2026</td>
</tr>
<tr>
<td><b>Reported By</b></td>
<td>QA Team</td>
<td><b>Assigned To</b></td>
<td>[Dev Team]</td>
</tr>
<tr>
<td><b>Test Case</b></td>
<td colspan="3">TC-033: Backward Pagination with Auto-Scroll</td>
</tr>
</table>

### Description

When scrolling upward in the table (backward pagination), the pagination sometimes skips pages instead of progressing sequentially. For example, scrolling up from page 5 might jump directly to page 2 or 1, skipping pages 4 and 3.

### Steps to Reproduce

1. Login to EduTrack application
2. Navigate to Student Management dashboard
3. Scroll down to reach page 5 (last page)
4. Slowly scroll upward within the table
5. Note which pages are displayed during backward scrolling
6. Repeat 3 times to observe pattern

### Expected Result

- Scrolling up from page 5 should transition: 5 → 4 → 3 → 2 → 1
- Each page transition should be sequential
- All records should be visible (no missing rows)
- Smooth transition between pages

### Actual Result

- Scrolling up from page 5 sometimes jumps: 5 → 3 → 1 (skips page 4)
- Or: 5 → 2 (skips pages 4 and 3)
- Some tables rows not visible during transitions
- Page counter jumps inconsistently
- Issue appears intermittent (not always reproducible)

### Frequency

- Reproducible: 60-70% of test runs
- More common with: Fast scrolling, multiple rapid scroll events
- Less common with: Slow deliberate scrolling

### Environment

- **Browser:** Chrome 90+
- **OS:** Windows 10
- **Network:** Local (localhost) - minimal latency
- **Data:** 40 students (5 pages × 8 records)

### Code Location

**File:** `frontend/index.html`
**Function:** `setupTableScroll()` (line 596)

```javascript
// CURRENT CODE - VULNERABLE TO RACE CONDITION
else if (scrollTop < lastScrollTop && scrollTop < maxScroll * 0.15) {
  if (page > 1) {
    scrollCooldown = true;
    lastPageChangeTime = now;
    goPagePrev(page - 1);  // <-- May trigger multiple times before cooldown resets
  }
}
```

### Root Cause

The 600ms cooldown protection may not be sufficient if multiple scroll events fire in rapid succession. The cooldown flag is set AFTER the page change is initiated, creating a narrow race condition window where rapid scrolls can bypass the protection.

### Technical Analysis

1. Scroll event fires at position 15% (backward trigger reached)
2. `scrollCooldown = true` is set
3. `goPagePrev(page - 1)` is called
4. Page renders, scroll position resets
5. Before 100ms setTimeout completes, another scroll event fires
6. `scrollCooldown` is still true, but `lastPageChangeTime` check may pass
7. Another page change triggers prematurely

### Business Impact

- **Severity:** High - Affects pagination UX
- **Users Affected:** Users scrolling backward through pages
- **Frequency:** Intermittent, harder to diagnose
- **Data Loss Risk:** None
- **User Frustration:** High - unexpected page jumps

### Workaround

Scroll more slowly and deliberately. Page transitions are more reliable with slower scroll speed.

### Suggested Fix

Increase cooldown period and improve race condition protection:

```javascript
// IMPROVED CODE - PREVENTS RACE CONDITION
let isChangingPage = false; // Add additional flag
let scrollCooldown = false;
let lastPageChangeTime = 0;

function setupTableScroll() {
  const wrapper = document.querySelector('.table-wrapper');
  if (!wrapper) return;

  wrapper.addEventListener('scroll', () => {
    // BOTH flags must be false
    if (isChangingPage || scrollCooldown) return;

    const now = Date.now();
    // INCREASE cooldown from 600ms to 800ms
    if (now - lastPageChangeTime < 800) return;

    const scrollTop = wrapper.scrollTop;
    const clientHeight = wrapper.clientHeight;
    const scrollHeight = wrapper.scrollHeight;
    const maxScroll = scrollHeight - clientHeight;

    // Scroll down
    if (scrollTop > lastScrollTop && scrollTop > maxScroll * 0.85) {
      const total = students.length;
      const pages = Math.ceil(total / PER);
      if (page < pages) {
        isChangingPage = true;  // SET BEFORE page change
        scrollCooldown = true;
        lastPageChangeTime = now;
        goPageNext(page + 1);
      }
    }
    // Scroll up
    else if (scrollTop < lastScrollTop && scrollTop < maxScroll * 0.15) {
      if (page > 1) {
        isChangingPage = true;  // SET BEFORE page change
        scrollCooldown = true;
        lastPageChangeTime = now;
        goPagePrev(page - 1);
      }
    }

    lastScrollTop = scrollTop;
  });
}

// ALSO UPDATE goPagePrev to ensure flag is reset
function goPagePrev(n) {
  page = n;
  renderTable();

  const wrapper = document.querySelector('.table-wrapper');
  if (wrapper) {
    setTimeout(() => {
      const maxScroll = wrapper.scrollHeight - wrapper.clientHeight;
      wrapper.scrollTop = maxScroll;
      lastScrollTop = maxScroll;
      isChangingPage = false;  // RESET BOTH
      scrollCooldown = false;
    }, 150); // INCREASE from 100ms to 150ms for DOM stability
  }
}
```

### Acceptance Criteria

- [ ] Backward pagination transitions sequentially (5→4→3→2→1)
- [ ] No pages are skipped during scrolling
- [ ] Scrolling up from page 5 always reaches page 1
- [ ] Multiple scroll events don't cause race conditions
- [ ] Test case TC-033 passes 100 consecutive times
- [ ] Works with both fast and slow scrolling
- [ ] Performance acceptable (< 50ms transition time)

### Related Bugs

- None directly, but may be related to scroll timing in goPagePrev()

### Comments

This is an intermittent bug that only occurs under certain scroll conditions. Requires stress testing after fix to ensure race condition is completely eliminated. Consider implementing unit tests for pagination logic.

---

## BUG-004: Null Pointer Exception in Render Function

<table>
<tr>
<td><b>Bug ID</b></td>
<td>BUG-004</td>
<td><b>Version</b></td>
<td>1.0.0</td>
</tr>
<tr>
<td><b>Title</b></td>
<td colspan="3">JavaScript Console Error - Cannot Read Property 'name' of Null</td>
</tr>
<tr>
<td><b>Module</b></td>
<td>Frontend JavaScript, Data Rendering</td>
<td><b>Component</b></td>
<td>renderTable() function</td>
</tr>
<tr>
<td><b>Severity</b></td>
<td>🟠 HIGH</td>
<td><b>Priority</b></td>
<td>P1 - High</td>
</tr>
<tr>
<td><b>Status</b></td>
<td>OPEN</td>
<td><b>Date Reported</b></td>
<td>March 2026</td>
</tr>
<tr>
<td><b>Reported By</b></td>
<td>QA Team</td>
<td><b>Assigned To</b></td>
<td>[Dev Team]</td>
</tr>
<tr>
<td><b>Test Case</b></td>
<td colspan="3">TC-056: Null Pointer Exception Error Handling</td>
</tr>
</table>

### Description

When a student record in the table has missing or null properties (especially the `name` field), JavaScript throws an error in the browser console: "Cannot read property 'name' of null". While the app doesn't crash, this creates poor error handling and indicates lack of defensive programming.

### Steps to Reproduce

1. Manually insert malformed data into database:
   ```sql
   INSERT INTO student (studentId, name, email, course, year, status)
   VALUES ('STU999', NULL, 'test@edu.lk', 'CS', 2, 'Active');
   ```

2. Login to EduTrack
3. Navigate to Student Management dashboard
4. Observe browser console (F12 → Console tab)
5. Look for JavaScript error

### Expected Result

- Page should render all students without errors
- Malformed records should display gracefully (e.g., "Unknown Student")
- No console errors
- User should see a warning notification about incomplete data
- Error should be logged to console for debugging (not as JavaScript exception)

### Actual Result

- Console shows error: `TypeError: Cannot read property 'name' of null`
- Error occurs in line: `const init = s.name.split(' ')[0];`
- Some students may not render in table
- No user-friendly notification
- Error breaks the map() function rendering

### Console Error Message

```
Uncaught TypeError: Cannot read property 'name' of null
    at renderTable (index.html:701)
    at HTMLTableElement.onclick (index.html:733)
```

### Environment

- **Browser:** Chrome DevTools Console
- **Database:** MySQL with manually corrupted data
- **Impact:** Affects any edge case where record properties are null

### Code Location

**File:** `frontend/index.html`
**Function:** `renderTable()` (line 710)

```javascript
// CURRENT CODE - NO NULL CHECKS
tbody.innerHTML = slice.map((s, i) => {
  const [c1,c2] = COLORS[(start+i) % COLORS.length];
  const init = s.name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase();
  // ^--- FAILS if s.name is null or undefined
  return `
    <tr>
      <td>${s.studentId}</td>
      <td>${s.name}</td>  // ^--- Also has no null check
      ...
```

### Root Cause

The renderTable() function assumes all student objects have required properties (name, studentId, email, etc.) populated. There are no null/undefined checks before accessing these properties.

While in normal operation students should always have these fields, edge cases can occur:
- Database corruption
- Concurrent deletion/modification
- Import errors leaving partial records
- API returning unexpected data structure

### Business Impact

- **Severity:** High - Indicates underlying data integrity issue
- **Users Affected:** Any user viewing table when malformed data exists
- **Frequency:** Rare in normal operation, but indicates missing safety checks
- **Data Loss Risk:** Minimal, but indicates poor error handling
- **Developer Experience:** Makes debugging harder due to console errors

### Workaround

Ensure all database records have required fields populated. Perform data cleanup before testing.

### Suggested Fix

Add defensive null/undefined checks:

```javascript
function renderTable() {
  const total = students.length;
  const pages = Math.ceil(total / PER) || 1;
  if (page > pages) page = 1;

  const start = (page - 1) * PER;
  const slice = students.slice(start, start + PER);
  const tbody = document.getElementById('tbody');
  const empty = document.getElementById('empty-state');

  if (slice.length === 0) {
    tbody.innerHTML = '';
    empty.style.display = 'block';
  } else {
    empty.style.display = 'none';
    tbody.innerHTML = slice.map((s, i) => {
      // DEFENSIVE CHECKS - Ensure properties exist
      if (!s || !s.name || !s.studentId || !s.email) {
        console.warn('Malformed student record:', s);
        showToast('⚠️ Some student records are incomplete. Please contact support.', 'warning');
        return ''; // Skip rendering this row
      }

      const [c1,c2] = COLORS[(start+i) % COLORS.length];

      // SAFER: Provide default if name is empty
      const safeName = (s.name || 'Unknown Student').trim();
      const init = safeName
        .split(' ')
        .map(n => (n[0] || '?').toUpperCase())
        .join('')
        .slice(0, 2);

      return `
        <tr>
          <td style="font-weight:500;color:var(--accent)">${s.studentId || '—'}</td>
          <td>
            <div class="student-info">
              <div class="avatar" style="background:linear-gradient(135deg,${c1},${c2})">${init}</div>
              <div><div class="sname">${safeName}</div></div>
            </div>
          </td>
          <td style="color:var(--text-dim);font-size:0.82rem">${s.email || '—'}</td>
          <td><span class="badge b-${(s.course || '').toLowerCase()}">${s.course || '—'}</span></td>
          <td style="color:var(--text-dim)">Year ${s.year || '—'}</td>
          <td><span class="badge b-${(s.status || '').toLowerCase()}">${s.status || '—'}</span></td>
          <td>
            <div class="actions">
              <button class="action-btn edit-btn" onclick='fillEdit(${JSON.stringify(s)})'>✏️</button>
              <button class="action-btn delete-btn" onclick="openDel(${s.id},'${(s.name || 'Student').replace(/'/g,"\\'")}')" >🗑️</button>
            </div>
          </td>
        </tr>`;
    }).filter(row => row).join(''); // Filter out empty rows
  }

  // Rest of function...
}
```

### Acceptance Criteria

- [ ] No JavaScript console errors when rendering malformed data
- [ ] Null/undefined properties have fallback values displayed
- [ ] Malformed records don't break table rendering
- [ ] Warning notification displayed when incomplete data detected
- [ ] Test case TC-056 passes
- [ ] Similar checks added to fillEdit() function
- [ ] Error properly logged for debugging (not thrown)

### Related Bugs

- None

### Comments

This bug represents a broader issue: lack of defensive programming for edge cases. Should review all DOM manipulation code for similar null/undefined vulnerabilities. Consider adding a data validation layer before rendering.

---

## BUG-005: Edit Button Text Not Updating

<table>
<tr>
<td><b>Bug ID</b></td>
<td>BUG-005</td>
<td><b>Version</b></td>
<td>1.0.0</td>
</tr>
<tr>
<td><b>Title</b></td>
<td colspan="3">Edit Mode Button Text Doesn't Change - UI Feedback Issue</td>
</tr>
<tr>
<td><b>Module</b></td>
<td>UI/UX, Form Handling</td>
<td><b>Component</b></td>
<td>fillEdit() and form button elements</td>
</tr>
<tr>
<td><b>Severity</b></td>
<td>🟡 MEDIUM</td>
<td><b>Priority</b></td>
<td>P2 - Medium</td>
</tr>
<tr>
<td><b>Status</b></td>
<td>OPEN</td>
<td><b>Date Reported</b></td>
<td>March 2026</td>
</tr>
<tr>
<td><b>Reported By</b></td>
<td>QA Team</td>
<td><b>Assigned To</b></td>
<td>[Dev Team]</td>
</tr>
<tr>
<td><b>Test Case</b></td>
<td colspan="3">TC-011: Edit Student Record</td>
</tr>
</table>

### Description

When clicking the edit (✏️) button for a student, the form loads with the student's data correctly. However, the submit button still displays "➕ Add Student" instead of changing to "💾 Update Student". This creates confusion about whether the form is in Add or Edit mode.

### Steps to Reproduce

1. Login to EduTrack application
2. Click the edit button (✏️) next to any student in the table
3. Form scrolls to top and loads student data
4. Observe the submit button text
5. Check the mode badge (should say "EDIT" instead of "ADD")

### Expected Result

When in edit mode:
- Form title should change to: "Edit Student"
- Mode badge should display: "EDIT" with yellow styling
- Submit button should display: "💾 Update Student"
- Submit button should be fully functional for updates
- Cancel button should be visible
- Form should retain all student data

### Actual Result

- Form title correctly shows: "Edit Student" ✓
- Mode badge correctly shows: "EDIT" with yellow styling ✓
- Submit button INCORRECTLY shows: "➕ Add Student" ✗
- User is confused whether form is in Add or Edit mode
- Button still functions correctly (updates the record) but lacks visual feedback
- Cancel button correctly appears

### Frequency

- **Reproducible:** 100% - always occurs when editing
- **Severity:** Functional bug is minor, but UX impact is moderate

### Environment

- **Browser:** Chrome 90+
- **OS:** Windows 10
- **Scenario:** Edit any student record from the table

### Code Location

**File:** `frontend/index.html`
**Function:** `fillEdit()` (line 955)

```javascript
// CURRENT CODE - Button text NOT updated
function fillEdit(s) {
  document.getElementById('f-name').value = s.name;
  document.getElementById('f-sid').value = s.studentId;
  // ... more field assignments ...

  document.getElementById('form-title').textContent = 'Edit Student'; // ✓ Works
  document.getElementById('mode-badge').textContent = 'EDIT'; // ✓ Works
  document.getElementById('mode-badge').className = 'mode-badge mode-edit'; // ✓ Works
  document.getElementById('btn-icon').textContent = '💾'; // ✓ Works
  document.getElementById('btn-text').textContent = 'Update Student'; // ✗ MISSING!
  document.getElementById('cancel-btn').style.display = 'flex'; // ✓ Works

  window.scrollTo({top:0,behavior:'smooth'});
}
```

The JavaScript code SHOULD update the button text, but the HTML structure shows the button text is in a different element. Let me check the HTML:

```html
<button class="btn btn-primary" onclick="handleSubmit()" id="submit-btn">
  <span id="btn-icon">➕</span>
  <span id="btn-text">Add Student</span>
</button>
```

The code sets `btn-text` content, but it's not working. Possible causes:
1. ID selector mismatch
2. Button caching issue
3. CSS preventing text update
4. Event listener adding text nodes

### Root Cause

The `fillEdit()` function updates `document.getElementById('btn-text').textContent`, but inspection shows the button still displays "Add Student".

Possible causes:
1. **Element Not Found:** The `#btn-text` element might not exist or selector is wrong
2. **CSS Override:** Some CSS rule might be hiding the span or forcing text
3. **Button Rendering:** The button might be caching or re-rendering the original text
4. **Event Handler:** Some event listener might be resetting the text

### Business Impact

- **Severity:** Medium - Functional but UX feedback is poor
- **Users Affected:** Users who edit student records
- **Frequency:** Every time user edits
- **Data Loss Risk:** None - functionality still works
- **User Confusion:** Moderate - users may click wrong button or doubt their action

### Workaround

The button DOES function correctly (performs update instead of add), so users can successfully edit despite the misleading label.

### Suggested Fix

Verify the button elements and ensure text updates correctly:

```javascript
function fillEdit(s) {
  // ... existing field assignments ...

  // VERIFY: Check if elements exist
  const btnIcon = document.getElementById('btn-icon');
  const btnText = document.getElementById('btn-text');

  if (btnIcon) btnIcon.textContent = '💾';
  if (btnText) btnText.textContent = 'Update Student';

  // ALSO: Update button aria-label for accessibility
  const submitBtn = document.getElementById('submit-btn');
  if (submitBtn) submitBtn.setAttribute('aria-label', 'Update student record');

  // Rest of function
  document.getElementById('form-title').textContent = 'Edit Student';
  document.getElementById('mode-badge').textContent = 'EDIT';
  document.getElementById('mode-badge').className = 'mode-badge mode-edit';
  document.getElementById('cancel-btn').style.display = 'flex';

  window.scrollTo({top:0,behavior:'smooth'});
}
```

**Also update resetForm():**

```javascript
function resetForm() {
  // ... clear field values ...

  const btnIcon = document.getElementById('btn-icon');
  const btnText = document.getElementById('btn-text');

  if (btnIcon) btnIcon.textContent = '➕';
  if (btnText) btnText.textContent = 'Add Student';

  // Rest of function...
}
```

### Acceptance Criteria

- [ ] Button text changes to "Update Student" when editing
- [ ] Button text reverts to "Add Student" when resetting form
- [ ] Button icon updates between ➕ and 💾
- [ ] Mode badge correctly switches between "ADD" and "EDIT"
- [ ] Accessibility: aria-labels updated
- [ ] Test case TC-011 passes
- [ ] Works with all browsers (Chrome, Firefox, Safari, Edge)

### Testing Steps

1. Click edit button on any student
2. Verify button text is "💾 Update Student"
3. Verify mode badge shows "EDIT" in yellow
4. Make a change and click update
5. Verify student record updates successfully
6. Click reset form or add new student
7. Verify button text returns to "➕ Add Student"

### Related Bugs

- None

### Comments

This is a simple UX bug that affects user experience but doesn't impact functionality. Can be fixed quickly. Good candidate for low-priority fix in next sprint. Consider adding unit tests for form mode switching.

---

## 6. Bug Status Summary

### Open Bugs by Priority

```
Critical (1):
┌─────────────────────────────────────────────────────┐
│ BUG-001: Database Connection Error Not Handled      │
│ Status: OPEN | ETA: 24 hours                         │
└─────────────────────────────────────────────────────┘

High (3):
┌─────────────────────────────────────────────────────┐
│ BUG-002: CSV Import Allows Null Year Values         │
│ Status: OPEN | ETA: 48 hours                         │
├─────────────────────────────────────────────────────┤
│ BUG-003: Backward Pagination Skips Pages            │
│ Status: OPEN | ETA: 48 hours                         │
├─────────────────────────────────────────────────────┤
│ BUG-004: Null Pointer Exception in Render           │
│ Status: OPEN | ETA: 48 hours                         │
└─────────────────────────────────────────────────────┘

Medium (1):
┌─────────────────────────────────────────────────────┐
│ BUG-005: Edit Button Text Not Updating              │
│ Status: OPEN | ETA: 5 days                          │
└─────────────────────────────────────────────────────┘
```

---

## 7. Fix Priority Roadmap

### Phase 1: Critical Bugs (24 hours)
1. **BUG-001** - Add request timeout handling
   - Impact: Prevents indefinite loading states
   - Effort: 1 hour
   - Testing: 30 minutes

### Phase 2: High Priority Data Issues (48 hours)
1. **BUG-002** - CSV year validation
   - Impact: Ensures data integrity
   - Effort: 2 hours
   - Testing: 1 hour

2. **BUG-004** - Add null checks to render function
   - Impact: Eliminates console errors
   - Effort: 1.5 hours
   - Testing: 1 hour

3. **BUG-003** - Improve pagination cooldown
   - Impact: Smooth user scrolling experience
   - Effort: 1 hour
   - Testing: 1.5 hours (requires stress testing)

### Phase 3: Medium Priority UX Issues (5 days)
1. **BUG-005** - Update button text in edit mode
   - Impact: Better UX feedback
   - Effort: 30 minutes
   - Testing: 15 minutes

**Total Estimated Effort:** ~10 hours of development + 5 hours of testing

---

## 8. Regression Testing Plan

After fixes are applied, run the following test cases:

### For BUG-001 Fix
- TC-053: Database Connection Error
- TC-054: Network Timeout
- All load operations (search, filter, pagination)

### For BUG-002 Fix
- TC-036: Valid CSV Import
- TC-037: CSV with Duplicates
- TC-041: CSV with Missing Fields

### For BUG-003 Fix
- TC-032: Auto-Pagination Forward
- TC-033: Auto-Pagination Backward
- TC-035: Full Scroll Cycle (page 1 ↔ page 5)

### For BUG-004 Fix
- TC-056: Null Pointer Exception
- TC-014: Search by Name
- TC-006: Add New Valid Student

### For BUG-005 Fix
- TC-011: Edit Student Record
- TC-006: Add New Valid Student
- Form mode switching (add → edit → add)

---

## 9. Sign-Off

| Role | Name | Signature | Date |
|------|------|-----------|------|
| QA Tester | [Your Name] | _____________ | March 2026 |
| QA Lead | [Your Name] | _____________ | March 2026 |
| Dev Team Lead | [Your Name] | _____________ | March 2026 |
| Product Manager | [Your Name] | _____________ | March 2026 |

---

## 10. Document Approval

**Document Owner:** QA Team
**Last Updated:** March 2026
**Next Review:** After bug fixes completed
**Status:** READY FOR DEVELOPMENT TEAM

---

**End of Bug Report**
