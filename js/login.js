document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const id = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const studentData = localStorage.getItem(`student_${id}`);
    if (studentData) {
        const student = JSON.parse(studentData);
        if (student.studentPassword === password) {
            localStorage.setItem('currentUser', JSON.stringify(student));
            window.location = 'profile.html';
            return;
        }
    }
    alert('Invalid ID or password.');
});