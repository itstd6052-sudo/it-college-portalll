let currentDept = 'default';

document.addEventListener('DOMContentLoaded', () => {
    if (typeof loadHeader === 'function') loadHeader();
    if (typeof loadFooter === 'function') loadFooter();

    const urlParams = new URLSearchParams(window.location.search);
    currentDept = urlParams.get('dept') || 'default';

    document.getElementById('pageTitle').textContent = 
        currentDept === 'default' ? 'All Courses' : `Courses - ${currentDept.toUpperCase()}`;

    initCourses();
    loadCourses();

    const addBtn = document.getElementById('addCourseBtn');
    if (addBtn) {
        addBtn.addEventListener('click', addCourse);
    }
});

function initCourses() {
    if (!localStorage.getItem('courses')) {
        localStorage.setItem('courses', JSON.stringify([
            { id: 'CS101', dept: 'cs', enName: 'Introduction to Programming', arbName: 'مقدمة في البرمجة', credit: 3, status: 'Active', isCore: true },
            { id: 'IS202', dept: 'is', enName: 'Database Systems', arbName: 'نظم قواعد البيانات', credit: 4, status: 'Active', isCore: false }
        ]));
    }
}

function loadCourses() {
    const container = document.getElementById('coursesContainer');
    if (!container) return;

    const all = JSON.parse(localStorage.getItem('courses')) || [];
    const filtered = all.filter(c => c.dept === currentDept || currentDept === 'default');

    container.innerHTML = filtered.length === 0 
        ? '<p>No courses found for this department.</p>'
        : filtered.map(c => `
            <div class="card">
                <div class="card-header">
                    ${c.enName}
                </div>
                <div class="card-body">
                    <p><strong>Arabic:</strong> ${c.arbName}</p>
                    <p><strong>Credits:</strong> ${c.credit}</p>
                    <p><strong>Status:</strong> ${c.status}</p>
                    <p><strong>Core Course:</strong> ${c.isCore ? 'Yes' : 'No'}</p>
                </div>
                <div class="card-footer">
                    <span>ID: ${c.id}</span>
                    <div class="context-menu-trigger" onclick="openCourseMenu(event, '${c.id}')">⋯</div>
                    <ul class="context-menu" id="menu-${c.id}">
                        <li onclick="editCourse('${c.id}')">Edit</li>
                        <li onclick="deleteCourse('${c.id}')">Delete</li>
                    </ul>
                </div>
            </div>
        `).join('');

    document.addEventListener('click', () => {
        document.querySelectorAll('.context-menu').forEach(m => m.style.display = 'none');
    });
}

function openCourseMenu(event, id) {
    event.stopPropagation();
    document.querySelectorAll('.context-menu').forEach(m => m.style.display = 'none');
    const menu = document.getElementById(`menu-${id}`);
    if (menu) menu.style.display = 'block';
}

function addCourse() {
    const id = document.getElementById('courseID')?.value.trim();
    const en = document.getElementById('courseEnName')?.value.trim();
    const arb = document.getElementById('courseArbName')?.value.trim();
    const credit = document.getElementById('courseCredit')?.value;
    const status = document.getElementById('courseStatus')?.value;
    const isCore = document.getElementById('isCore')?.value === 'true';

    if (!id || !en || !arb || !credit || !status) {
        alert('Please fill all required fields.');
        return;
    }

    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    if (courses.some(c => c.id === id)) {
        alert('Course ID already exists!');
        return;
    }

    courses.push({ id, dept: currentDept, enName: en, arbName: arb, credit: parseInt(credit), status, isCore });
    localStorage.setItem('courses', JSON.stringify(courses));
    loadCourses();

    ['courseID', 'courseEnName', 'courseArbName', 'courseCredit'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    document.getElementById('courseStatus').value = '';
    document.getElementById('isCore').value = 'true';

    alert('Course added successfully!');
}

function deleteCourse(id) {
    if (!confirm('Are you sure you want to delete this course?')) return;
    let courses = JSON.parse(localStorage.getItem('courses')) || [];
    courses = courses.filter(c => c.id !== id);
    localStorage.setItem('courses', JSON.stringify(courses));
    loadCourses();
}

function editCourse(id) {
    alert(`Edit course: ${id}`);
}