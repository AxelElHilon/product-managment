function showSection(id) {
  document
    .querySelectorAll('.section')
    .forEach((s) => s.classList.remove('active'));
  document
    .querySelectorAll('.nav-item')
    .forEach((n) => n.classList.remove('active'));
  const sec = document.getElementById(id);
  if (sec) {
    sec.classList.add('active');
    document.getElementById('content').scrollTop = 0;
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('.nav-item').forEach((n) => {
    if (
      n.getAttribute('onclick') &&
      n.getAttribute('onclick').includes("'" + id + "'")
    ) {
      n.classList.add('active');
    }
  });
  const sidebar = document.getElementById('sidebar');
  if (window.innerWidth <= 900) sidebar.classList.remove('open');
}

function toggleExercise(header) {
  const content = header.nextElementSibling;
  const toggle = header.querySelector('.exercise-toggle');
  content.classList.toggle('open');
  toggle.classList.toggle('open');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Progress bar
window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  document.getElementById('progress-bar').style.width = progress + '%';
  const backTop = document.getElementById('back-top');
  backTop.classList.toggle('visible', scrollTop > 300);
});

// Checklist persistence
document.addEventListener('change', (e) => {
  if (e.target.type === 'checkbox') {
    const item = e.target.closest('.checklist-item');
    if (item) item.classList.toggle('checked', e.target.checked);
  }
});

// Click outside sidebar on mobile
document.addEventListener('click', (e) => {
  const sidebar = document.getElementById('sidebar');
  const toggle = document.getElementById('sidebar-toggle');
  if (window.innerWidth <= 900 && sidebar.classList.contains('open')) {
    if (!sidebar.contains(e.target) && e.target !== toggle) {
      sidebar.classList.remove('open');
    }
  }
});
