// دالة تصفية المشاريع حسب التصنيف
function filterProjects(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-item');

    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    projects.forEach(project => {
        if (category === 'all' || project.classList.contains(category)) {
            project.style.display = 'block';
        } else {
            project.style.display = 'none';
        }
    });
}
