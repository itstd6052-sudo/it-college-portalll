let currentDept = 'default';

document.addEventListener('DOMContentLoaded', () => {
    if (typeof loadHeader === 'function') loadHeader();
    if (typeof loadFooter === 'function') loadFooter();

    const urlParams = new URLSearchParams(window.location.search);
    currentDept = urlParams.get('dept') || 'default';

    document.getElementById('pageTitle').textContent = 
        currentDept === 'default' ? 'All Teachers' : `Teachers - ${currentDept.toUpperCase()}`;

    initTeachers();
    loadTeachers();

    const addBtn = document.getElementById('addTeacherBtn');
    if (addBtn) {
        addBtn.addEventListener('click', addTeacher);
    }
});

function initTeachers() {
    if (!localStorage.getItem('teachers')) {
        localStorage.setItem('teachers', JSON.stringify([
            { id: 'T001', dept: 'cs', prefix: 'Dr.', enName: 'Ali Mahmoud', arbName: 'علي محمود', degree: 'Associate Professor' },
            { id: 'T002', dept: 'is', prefix: 'Prof.', enName: 'Sara Khalid', arbName: 'سارة خالد', degree: 'Professor' }
        ]));
    }
}

function loadTeachers() {
    const container = document.getElementById('teachersContainer');
    if (!container) return;

    const all = JSON.parse(localStorage.getItem('teachers')) || [];
    const filtered = all.filter(t => t.dept === currentDept || currentDept === 'default');

    container.innerHTML = filtered.length === 0 
        ? '<p>No teachers found for this department.</p>'
        : filtered.map(t => `
            <div class="card">
                <div class="card-header">
                    ${t.prefix} ${t.enName}
                </div>
                <div class="card-body">
                    <p><strong>Arabic Name:</strong> ${t.arbName}</p>
                    <p><strong>Degree:</strong> ${t.degree}</p>
                    <p><strong>ID:</strong> ${t.id}</p>
                </div>
                <div class="card-footer">
                    <span>Dept: ${t.dept}</span>
                    <div class="context-menu-trigger" onclick="openTeacherMenu(event, '${t.id}')">⋯</div>
                    <ul class="context-menu" id="menu-${t.id}">
                        <li onclick="editTeacher('${t.id}')">Edit</li>
                        <li onclick="deleteTeacher('${t.id}')">Delete</li>
                    </ul>
                </div>
            </div>
        `).join('');

    document.addEventListener('click', () => {
        document.querySelectorAll('.context-menu').forEach(m => m.style.display = 'none');
    });
}

function openTeacherMenu(event, id) {
    event.stopPropagation();
    document.querySelectorAll('.context-menu').forEach(m => m.style.display = 'none');
    const menu = document.getElementById(`menu-${id}`);
    if (menu) menu.style.display = 'block';
}

function addTeacher() {
    const id = document.getElementById('teacherID')?.value.trim();
    const prefix = document.getElementById('teacherPrefix')?.value.trim() || '';
    const en = document.getElementById('teacherEnName')?.value.trim();
    const arb = document.getElementById('teacherArbName')?.value.trim();
    const deg = document.getElementById('teacherDegree')?.value;

    if (!id || !en || !arb || !deg) {
        alert('Please fill all required fields.');
        return;
    }

    const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    if (teachers.some(t => t.id === id)) {
        alert('Teacher ID already exists!');
        return;
    }

    teachers.push({ id, dept: currentDept, prefix, enName: en, arbName: arb, degree: deg });
    localStorage.setItem('teachers', JSON.stringify(teachers));
    loadTeachers();

    ['teacherID', 'teacherPrefix', 'teacherEnName', 'teacherArbName'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    document.getElementById('teacherDegree').value = '';

    alert('Teacher added successfully!');
}

function deleteTeacher(id) {
    if (!confirm('Are you sure you want to delete this teacher?')) return;
    let teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    teachers = teachers.filter(t => t.id !== id);
    localStorage.setItem('teachers', JSON.stringify(teachers));
    loadTeachers();
}

function editTeacher(id) {
    alert(`Edit feature for teacher ID: ${id}`);
}