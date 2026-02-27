window.onload = function() {
    displayEvents();
};

function displayEvents() {
    const eventList = document.getElementById('eventList');
    const savedEvents = JSON.parse(localStorage.getItem('global_events')) || [];

    eventList.innerHTML = ''; 

    if (savedEvents.length === 0) {
        eventList.innerHTML = '<p class="subtitle" style="text-align:center; color:#8b9dc3;">No events posted yet.</p>';
        return;
    }

    savedEvents.forEach(event => {
        const dateParts = event.date ? event.date.split(' ') : ["--", "--"];
        
        const card = document.createElement('div');
        card.className = 'event-card';
        card.onclick = () => openLiveEvent(event.id);
        
        card.innerHTML = `
            <div class="event-date">
                <span class="day">${dateParts[1]}</span>
                <span class="month">${dateParts[0]}</span>
            </div>
            <div class="event-info">
                <h3>${event.title}</h3>
                <p>${event.description.substring(0, 100)}...</p>
                <span class="tag">School News</span>
            </div>
        `;
        eventList.appendChild(card);
    });
}

function openLiveEvent(eventId) {
    const savedEvents = JSON.parse(localStorage.getItem('global_events')) || [];
    const event = savedEvents.find(e => e.id === eventId);
    
    if (!event) return;

    const modal = document.getElementById('eventModal');
    const modalBody = document.getElementById('modalBody');
    const modalContent = document.querySelector('.modal-content');

    // Reset layout flows
    modalBody.style.display = "block";
    modalBody.style.padding = "0";
    
    // Ensure the main box allows scrolling
    if (modalContent) {
        modalContent.style.overflowY = "auto";
        modalContent.style.display = "flex";
        modalContent.style.flexDirection = "column";
    }

    let mediaHtml = '';
    if (event.media) {
        if (event.type && event.type.includes('video')) {
            mediaHtml = `<div class="modal-media" style="width:100%; background: #000; line-height: 0; flex-shrink: 0;">
                            <video controls autoplay style="width:100%; height: auto; max-height: 65vh; display:block;">
                                <source src="${event.media}" type="${event.type}">
                            </video>
                         </div>`;
        } else {
            mediaHtml = `<div class="modal-media" style="width:100%; background: #000; line-height: 0; flex-shrink: 0;">
                            <img src="${event.media}" alt="event image" style="width:100%; height: auto; max-height: 65vh; display:block; object-fit: contain;">
                         </div>`;
        }
    }

    modalBody.innerHTML = `
        ${mediaHtml}
        <div class="modal-text" style="padding: 30px; color: white; background: #1a2332; position: relative; min-height: min-content;">
            <span style="color: #4a90e2; font-weight: bold; font-size: 14px; display: block; margin-bottom: 5px;">${event.date}</span>
            <h2 style="margin: 0; font-size: 26px; line-height: 1.3; text-align: left; color: white;">${event.title}</h2>
            <hr style="border: 0; border-top: 1px solid #2d3748; margin: 15px 0;">
            <p style="white-space: pre-wrap; line-height: 1.6; color: #cbd5e0; font-size: 16px; margin: 0; padding-bottom: 20px;">${event.description}</p>
        </div>
    `;

    modal.style.display = "block";
    
    // Force scroll to top so they see the video first
    if (modalContent) {
        modalContent.scrollTop = 0;
    }
}

function closeEvent() {
    document.getElementById('eventModal').style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById('eventModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}