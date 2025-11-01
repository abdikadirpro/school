const renderListSection = (section) => {
 






  const content = document.getElementById("content");

  // ---------------- DASHBOARD ----------------
  if (section === "dashboard") {
    content.innerHTML = `
      <div class="overView">
        <div class="view student">
          <div class="view-sub"><i class="fas fa-user-graduate"></i><p>Student</p></div>
          <p>${data.student.length}</p>
        </div>
        <div class="view teacher">
          <div class="view-sub"><i class="fas fa-chalkboard-teacher"></i><p>Teachers</p></div>
          <p>${data.teacher.length}</p>
        </div>
        <div class="view class">
          <div class="view-sub"><i class="fas fa-book-open"></i><p>Classes</p></div>
          <p>${data.class.length}</p>
        </div>
        <div class="view attendance">
          <div class="view-sub"><i class="fas fa-calendar-alt"></i><p>Attendance</p></div>
          <p>${data.attendance.length}</p>
        </div>
      </div>`;
    return;
  }

  // ---------------- ATTENDANCE / EXAMS / TIMETABLE ----------------
  if (section === 'attendance') return renderAttendanceUi();
  if (section === 'exam') return displayExams();
  if (section === 'teacherattendance') return renderTeacherAttendance();

  if (section === 'timetable') return DisplayTimetable();
  if (section === 'view') {
    viewAttendance();
    document.getElementById('btn-add')?.classList.add('hidden');
    return;
  }
  if (section === 'search') {
    searchAttendance();
    document.getElementById('btn-add')?.classList.add('hidden');
    return;
  }
  if (section === 'settings') {
    renderSettings();
    document.getElementById('btn-add')?.classList.add('hidden');
    return;
  }

  // ---------------- LIST DATA ----------------
  let list = section === 'adminuser' ? data.admin : data[section];

  if (!list || list.length === 0) {
    content.innerHTML = `<p>No data found for ${section}</p>`;
    return;
  }

  let html = "";

  // ---------------- STUDENT ----------------
  if (section === 'student') {
    html += `<table>
      <tr>
        <th>Name</th><th>Grade</th><th>Class</th><th>Address</th>
        <th>Gender</th><th>Parent</th><th>Parent Phone</th><th>Actions</th>
      </tr>`;
    list.forEach(item => {
      html += `<tr>
        <td>${item.name}</td>
        <td>${item.grade}</td>
        <td>${item.class?.name || ""}</td>
        <td>${item.address || ""}</td>
        <td>${item.gender || ""}</td>
        <td>${item.parent || ""}</td>
        <td>${item.parentPhone || ""}</td>
        <td style="display:flex;gap:4px">
          <button class="edit-btn" onclick="editItem('${item._id}')">Edit</button>
          <button class="delete-btn" onclick="deleteItem('${item._id}')">Delete</button>
        </td>
      </tr>`;
    });
    html += `</table>`;
  }

  // ---------------- TEACHER ----------------
  else if (section === 'teacher') {
    html += `<table>
      <tr>
        <th>Name</th><th>Subject</th><th>Phone</th><th>Email</th><th>Actions</th>
      </tr>`;
    list.forEach(item => {
      html += `<tr>
        <td>${item.name}</td>
        <td>${item.subject}</td>
        <td>${item.phone || ""}</td>
        <td>${item.email || ""}</td>
        <td>
          <button class="edit-btn" onclick="editItem('${item._id}')">Edit</button>
          <button class="delete-btn" onclick="deleteItem('${item._id}')">Delete</button>
        </td>
      </tr>`;
    });
    html += `</table>`;
  }

  // ---------------- PARENT ----------------
  else if (section === 'parent') {
    html += `<table>
      <tr>
        <th>Name</th><th>Email</th><th>Address</th><th>Phone</th><th>Gender</th><th>Actions</th>
      </tr>`;
    list.forEach(item => {
      html += `<tr>
        <td>${item.name}</td>
        <td>${item.email || ""}</td>
        <td>${item.address || ""}</td>
        <td>${item.phone || ""}</td>
        <td>${item.gender || ""}</td>
        <td style="display:flex;gap:4px">
          <button class="edit-btn" onclick="editItem('${item._id}')">Edit</button>
          <button class="edit-btn" onclick="viewParentStudents('${item._id}')">My Student</button>
          <button class="delete-btn" onclick="deleteItem('${item._id}')">Delete</button>
        </td>
      </tr>`;
    });
    html += `</table>`;
  }

  // ---------------- ADMINUSER ----------------
  else if (section === 'adminuser') {
    html += `<table>
      <tr>
        <th>Name</th><th>Email</th><th>Actions</th>
      </tr>`;
    list.forEach(item => {
      html += `<tr>
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td style="display:flex;gap:4px">
          <button class="edit-btn" onclick="editAdmin('${item._id}')">Edit</button>
          <button class="delete-btn" onclick="deleteItem('${item._id}')">Delete</button>
        </td>
      </tr>`;
    });
    html += `</table>`;
  }
  else if (section === 'userfee') {
    html += `<table>
      <tr>
        <th>Name</th><th>Email</th><th>Actions</th>
      </tr>`;
    list.forEach(item => {
      html += `<tr>
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td style="display:flex;gap:4px">
          <button class="edit-btn" onclick="editAdmin('${item._id}')">Edit</button>
          <button class="delete-btn" onclick="deleteItem('${item._id}')">Delete</button>
        </td>
      </tr>`;
    });
    html += `</table>`;
  }

  // ---------------- CLASS ----------------
  else if (section === 'class') {
    html += `<table><tr><th>Name</th><th>Actions</th></tr>`;
    list.forEach(item => {
      html += `<tr>
        <td>${item.name}</td>
        <td>
          <button class="edit-btn" onclick="editItem('${item._id}')">Edit</button>
          <button class="delete-btn" onclick="deleteItem('${item._id}')">Delete</button>
        </td>
      </tr>`;
    });
    html += `</table>`;
  }

  // ---------------- USER ----------------
  else if (section === 'user') {
    html += `<table>
      <tr>
        <th>Username</th><th>Email</th><th>Phone</th><th>Profile</th><th>Actions</th>
      </tr>`;
    list.forEach(item => {
      html += `<tr>
        <td>${item.username}</td>
        <td>${item.email}</td>
        <td>${item.phone}</td>
        <td>${item.profile ? `<img src="${item.profile}" style="width:40px;height:40px;border-radius:50%">` : ""}</td>
        <td>
          <button class="edit-btn" onclick="editItem('${item._id}')">Edit</button>
          <button class="delete-btn" onclick="deleteItem('${item._id}')">Delete</button>
        </td>
      </tr>`;
    });
    html += `</table>`;
  }

  content.innerHTML = html; // render final HTML
};

