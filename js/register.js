document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const student = {
        studentID: document.getElementById('studentID').value,
        studentEnName: document.getElementById('studentEnName').value,
        studentArbName: document.getElementById('studentArbName').value,
        studentEmail: document.getElementById('studentEmail').value,
        studentPassword: document.getElementById('studentPassword').value,
        studentPhone: document.getElementById('studentPhone').value,
        studentGender: document.getElementById('studentGender').value,
        studentBoD: document.getElementById('studentBoD').value,
        studentDept: document.getElementById('studentDept').value
    };

    // Save to localStorage
    localStorage.setItem(`student_${student.studentID}`, JSON.stringify(student));
    alert('Student registered successfully!');
    this.reset();
});

function showStudent() {
    const id = document.getElementById('searchID').value;
    const data = localStorage.getItem(`student_${id}`);
    const infoDiv = document.getElementById('studentInfo');

    if (data) {
        const s = JSON.parse(data);
        infoDiv.innerHTML = `
            <div class="profile-card">
                <h3>${s.studentEnName} (${s.studentArbName})</h3>
                <p><strong>ID:</strong> ${s.studentID}</p>
                <p><strong>Department:</strong> ${s.studentDept}</p>
                <p><strong>Email:</strong> ${s.studentEmail}</p>
            </div>
        `;
    } else {
        infoDiv.innerHTML = '<p style="color:red;">Student not found.</p>';
    }
}

function deleteStudent() {
    const id = document.getElementById('searchID').value;
    if (confirm('Are you sure you want to delete this student?')) {
        localStorage.removeItem(`student_${id}`);
        document.getElementById('studentInfo').innerHTML = '';
        alert('Student deleted.');
    }
}