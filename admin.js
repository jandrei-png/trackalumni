let currentTab = 'alumni';
let allAlumni = JSON.parse(localStorage.getItem("alumni")) || [];
let allStudents = JSON.parse(localStorage.getItem("students")) || [];
let currentFilteredRecords = []; // Store filtered results
const list = document.getElementById("list");

function switchTab(tab) {
  currentTab = tab;
  
  // Update tab buttons
  document.getElementById("alumniTab").classList.toggle("active", tab === "alumni");
  document.getElementById("studentsTab").classList.toggle("active", tab === "students");
  document.getElementById("eventsTab").classList.toggle("active", tab === "events");
  
  // Show/hide sections
  document.getElementById("recordsSection").style.display = tab === 'events' ? 'none' : 'block';
  document.getElementById("eventsSection").style.display = tab === 'events' ? 'block' : 'none';
  
  // Show/hide status filter for alumni only
  document.getElementById("filterStatus").style.display = tab === "alumni" ? "inline-block" : "none";
  
  if (tab !== 'events') {
    // Clear search
    document.getElementById("searchInput").value = "";
    document.getElementById("filterStrand").value = "";
    document.getElementById("filterYear").value = "";
    document.getElementById("filterStatus").value = "";
    
    searchRecords();
  }
}

function displayRecords(recordsToShow) {
  list.innerHTML = "";
  currentFilteredRecords = recordsToShow; // Store for view function
  
  if (recordsToShow.length === 0) {
    list.innerHTML = "<li class='no-results'>No records found matching your filters</li>";
    document.getElementById("showingRecords").textContent = "Showing: 0 filtered";
    return;
  }

  recordsToShow.forEach((record, index) => {
    const originalArray = currentTab === 'alumni' ? allAlumni : allStudents;
    const originalIndex = originalArray.findIndex(r => 
      r.lrn === record.lrn && r.name === record.name
    );

    // Determine avatar content
    const avatarContent = record.profileImage
      ? `<img src="${record.profileImage}" style="width: 50px; height: 50px; border-radius: 50%; object-fit: cover; margin-right: 15px;">`
      : `<div style="width: 50px; height: 50px; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; margin-right: 15px; font-size: 24px;">👤</div>`;

    if (currentTab === 'alumni') {
      // Alumni Record Display
      list.innerHTML += `
        <li class="record-item alumni-record">
          <div class="record-header" style="display: flex; align-items: center;">
            ${avatarContent}
            <div>
              <strong>${record.name}</strong>
              <span class="badge">${formatStrand(record.strand)}</span>
            </div>
          </div>
          <div class="record-details">
            <div class="detail-col">
              <p><b>LRN:</b> ${record.lrn}</p>
              <p><b>Age:</b> ${record.age || 'N/A'}</p>
              <p><b>Sex:</b> ${record.sex || 'N/A'}</p>
              <p><b>Year Graduated:</b> ${record.year || 'N/A'}</p>
            </div>
            <div class="detail-col">
              <p><b>Email:</b> ${record.email || 'N/A'}</p>
              <p><b>Status:</b> ${formatStatus(record.currentStatus)}</p>
              <p><b>Course:</b> ${record.courseTaken || 'N/A'}</p>
              <p><b>Aligned:</b> ${record.aligned || 'N/A'}</p>
            </div>
          </div>
          <div class="button-group">
            <button onclick="viewRecord(${index})" class="view-btn">👁️ View Full Profile</button>
            <button onclick="removeRecord(${originalIndex})" class="delete-btn">🗑️ Delete</button>
          </div>
        </li>
      `;
    } else {
      // Student Record Display
      list.innerHTML += `
        <li class="record-item student-record">
          <div class="record-header" style="display: flex; align-items: center;">
            ${avatarContent}
            <div>
              <strong>${record.name}</strong>
              <span class="badge student-badge">Student</span>
            </div>
          </div>
          <div class="record-details">
            <div class="detail-col">
              <p><b>LRN:</b> ${record.lrn}</p>
              <p><b>Strand:</b> ${formatStrand(record.strand)}</p>
              <p><b>Year:</b> ${record.year || 'N/A'}</p>
            </div>
            <div class="detail-col">
              <p><b>Email:</b> ${record.email || 'N/A'}</p>
              <p><b>Username:</b> ${record.username || 'N/A'}</p>
            </div>
          </div>
          <div class="button-group">
            <button onclick="viewRecord(${index})" class="view-btn">👁️ View Full Profile</button>
            <button onclick="removeStudent(${originalIndex})" class="delete-btn">🗑️ Delete</button>
          </div>
        </li>
      `;
    }
  });
  
  document.getElementById("showingRecords").textContent = `Showing: ${recordsToShow.length} filtered`;
}

function viewRecord(index) {
  const record = currentFilteredRecords[index];
  if (!record) return;
  
  const modal = document.getElementById("viewModal");
  const modalBody = document.getElementById("modalBody");
  
  // Determine avatar content for modal
  const avatarContent = record.profileImage
    ? `<img src="${record.profileImage}" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; margin-bottom: 15px; border: 4px solid rgba(255,255,255,0.3);">`
    : `<div style="width: 120px; height: 120px; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; margin-bottom: 15px; font-size: 60px; border: 4px solid rgba(255,255,255,0.3);">👤</div>`;
  
  if (currentTab === 'alumni') {
    modalBody.innerHTML = `
      <div style="text-align: center;">
        ${avatarContent}
        <h3 style="margin-bottom: 5px;">${record.name || 'Unknown'}</h3>
        <span style="background: #4CAF50; color: white; padding: 5px 15px; border-radius: 20px; font-size: 12px;">Alumni</span>
      </div>
      <div class="info-section" style="margin-top: 20px;">
        <h4>Personal Information</h4>
        <div class="info-row"><span class="info-label">Full Name:</span><span class="info-value">${record.name || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">Last Name:</span><span class="info-value">${record.lastName || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">First Name:</span><span class="info-value">${record.firstName || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">Middle Name:</span><span class="info-value">${record.middleName || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">Age:</span><span class="info-value">${record.age || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">Sex:</span><span class="info-value">${record.sex || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">LRN:</span><span class="info-value">${record.lrn || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">Email:</span><span class="info-value">${record.email || 'N/A'}</span></div>
      </div>
      <div class="info-section">
        <h4>Education Background</h4>
        <div class="info-row"><span class="info-label">Strand:</span><span class="info-value">${formatStrand(record.strand)}</span></div>
        <div class="info-row"><span class="info-label">Year Graduated:</span><span class="info-value">${record.year || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">Current Status:</span><span class="info-value">${formatStatus(record.currentStatus)}</span></div>
        <div class="info-row"><span class="info-label">Course Taken:</span><span class="info-value">${record.courseTaken || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">Course Aligned:</span><span class="info-value">${record.aligned || 'N/A'}</span></div>
      </div>
    `;
  } else {
    modalBody.innerHTML = `
      <div style="text-align: center;">
        ${avatarContent}
        <h3 style="margin-bottom: 5px;">${record.name || 'Unknown'}</h3>
        <span style="background: #2196F3; color: white; padding: 5px 15px; border-radius: 20px; font-size: 12px;">Student</span>
      </div>
      <div class="info-section" style="margin-top: 20px;">
        <h4>Personal Information</h4>
        <div class="info-row"><span class="info-label">Full Name:</span><span class="info-value">${record.name || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">LRN:</span><span class="info-value">${record.lrn || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">Email:</span><span class="info-value">${record.email || 'N/A'}</span></div>
        <div class="info-row"><span class="info-label">Username:</span><span class="info-value">${record.username || 'N/A'}</span></div>
      </div>
      <div class="info-section">
        <h4>Academic Information</h4>
        <div class="info-row"><span class="info-label">Strand:</span><span class="info-value">${formatStrand(record.strand)}</span></div>
        <div class="info-row"><span class="info-label">Year:</span><span class="info-value">${record.year || 'N/A'}</span></div>
      </div>
    `;
  }
  
  modal.style.display = "flex";
}

function closeModal(event) {
  if (!event || event.target.id === "viewModal" || event.target.className === "close-modal") {
    document.getElementById("viewModal").style.display = "none";
  }
}

function formatStrand(strand) {
  const strandMap = {
    'programming': 'TVL - Programming',
    'fbs-cookery': 'TVL - FBS/Cookery',
    'animation': 'TVL - Animation',
    'beautycare': 'TVL - Beauty Care',
    'eim': 'TVL - EIM',
    'stem': 'STEM',
    'abm': 'ABM',
    'humss': 'HUMSS'
  };
  return strandMap[strand] || strand || 'N/A';
}

function formatStatus(status) {
  const statusMap = {
    'currently-enrolled': 'Currently Enrolled',
    'completed-college': 'Completed College',
    'never-pursued': 'Never Pursued College'
  };
  return statusMap[status] || status || 'N/A';
}

function searchRecords() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const strandFilter = document.getElementById("filterStrand").value;
  const yearFilter = document.getElementById("filterYear").value;
  const statusFilter = document.getElementById("filterStatus").value;

  // Refresh data from localStorage
  allAlumni = JSON.parse(localStorage.getItem("alumni")) || [];
  allStudents = JSON.parse(localStorage.getItem("students")) || [];
  
  let records = currentTab === 'alumni' ? [...allAlumni] : [...allStudents];
  
  const filtered = records.filter(r => {
    const matchesSearch = !searchTerm || 
      (r.name && r.name.toLowerCase().includes(searchTerm)) ||
      (r.lrn && r.lrn.includes(searchTerm)) ||
      (r.strand && r.strand.toLowerCase().includes(searchTerm)) ||
      (r.year && r.year.toString().includes(searchTerm)) ||
      (r.firstName && r.firstName.toLowerCase().includes(searchTerm)) ||
      (r.lastName && r.lastName.toLowerCase().includes(searchTerm));
    
    const matchesStrand = !strandFilter || r.strand === strandFilter;
    const matchesYear = !yearFilter || r.year === yearFilter;
    const matchesStatus = !statusFilter || r.currentStatus === statusFilter;
    
    return matchesSearch && matchesStrand && matchesYear && matchesStatus;
  });

  displayRecords(filtered);
  updateStats();
}

function removeRecord(index) {
  if(confirm("Are you sure you want to delete this alumni record?")) {
    allAlumni.splice(index, 1);
    localStorage.setItem("alumni", JSON.stringify(allAlumni));
    searchRecords();
    updateStats();
  }
}

function removeStudent(index) {
  if(confirm("Are you sure you want to delete this student record?")) {
    allStudents.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(allStudents));
    searchRecords();
    updateStats();
  }
}

function updateStats() {
  const total = currentTab === 'alumni' ? allAlumni.length : allStudents.length;
  const showing = currentFilteredRecords ? currentFilteredRecords.length : 0;
  document.getElementById("totalRecords").textContent = `Total ${currentTab}: ${total} records`;
  document.getElementById("showingRecords").textContent = `Showing: ${showing} filtered`;
}

function exportData() {
  const data = currentTab === 'alumni' ? allAlumni : allStudents;
  const dataStr = JSON.stringify(data, null, 2);
  const blob = new Blob([dataStr], {type: "application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${currentTab}_data.json`;
  a.click();
}

// Initialize
switchTab('alumni');