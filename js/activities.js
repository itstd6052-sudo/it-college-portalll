// Initialize sample activities if none exist
function initActivities() {
    if (!localStorage.getItem('activities')) {
        const sample = [
            {
                id: 1,
                title: "Annual Hackathon 2026",
                date: "2026-01-15",
                content: "Join our biggest coding competition of the year! Teams of 3-4 students will compete in AI, Web, and Mobile tracks.",
                isRead: false
            },
            {
                id: 2,
                title: "Guest Lecture: Future of AI",
                date: "2026-01-10",
                content: "Dr. Ahmed Al-Farsi will discuss ethical challenges in generative AI and its impact on education.",
                isRead: true
            },
            {
                id: 3,
                title: "Internship Fair",
                date: "2026-01-05",
                content: "Over 20 tech companies will be present to offer summer internships for CS and IT students.",
                isRead: false
            }
        ];
        localStorage.setItem('activities', JSON.stringify(sample));
    }
}

// Load and render all activities
function loadActivities() {
    initActivities();
    const container = document.getElementById('activitiesContainer');
    if (!container) return;

    let activities = JSON.parse(localStorage.getItem('activities')) || [];
    
    // Sort by date (newest first)
    activities.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (activities.length === 0) {
        container.innerHTML = '<p>No activities found.</p>';
        return;
    }

    container.innerHTML = '';

    activities.forEach(act => {
        const card = document.createElement('div');
        card.className = 'card';
        if (act.isRead) card.classList.add('read');

        card.innerHTML = `
            <div class="card-header">
                ${act.title}
            </div>
            <div class="card-body">
                <p>${act.content}</p>
            </div>
            <div class="card-footer">
                <span>${formatDate(act.date)}</span>
                <div class="context-menu-trigger" onclick="openActivityMenu(event, ${act.id})">⋯</div>
                <ul class="context-menu" id="menu-${act.id}">
                    <li onclick="showActivityDetail(${act.id})">Detail</li>
                    <li onclick="deleteActivity(${act.id})">Delete</li>
                    <li onclick="toggleReadStatus(${act.id}, true)">Read</li>
                    <li onclick="toggleReadStatus(${act.id}, false)">Unread</li>
                </ul>
            </div>
        `;
        container.appendChild(card);
    });

    // Close menus when clicking outside
    document.addEventListener('click', () => {
        document.querySelectorAll('.context-menu').forEach(m => m.style.display = 'none');
    });
}

function formatDate(dateStr) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
}

function openActivityMenu(event, id) {
    event.stopPropagation();
    document.querySelectorAll('.context-menu').forEach(m => m.style.display = 'none');
    document.getElementById(`menu-${id}`).style.display = 'block';
}

function showActivityDetail(id) {
    const activities = JSON.parse(localStorage.getItem('activities')) || [];
    const act = activities.find(a => a.id === id);
    if (act) {
        const formattedDate = formatDate(act.date);
        alert(`Title: ${act.title}\nDate: ${formattedDate}\n\n${act.content}`);
    }
}

function deleteActivity(id) {
    if (!confirm('Are you sure you want to delete this activity?')) return;
    
    let activities = JSON.parse(localStorage.getItem('activities')) || [];
    activities = activities.filter(a => a.id !== id);
    localStorage.setItem('activities', JSON.stringify(activities));
    loadActivities();
}

function toggleReadStatus(id, isRead) {
    let activities = JSON.parse(localStorage.getItem('activities')) || [];
    activities = activities.map(a => 
        a.id === id ? { ...a, isRead } : a
    );
    localStorage.setItem('activities', JSON.stringify(activities));
    loadActivities(); 
}

document.addEventListener('DOMContentLoaded', loadActivities);