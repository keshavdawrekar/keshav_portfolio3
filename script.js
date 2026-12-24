// 1. LIVE TYPING ROLE ANIMATION
const roles = [
  "Java & C++ Software Developer",
  "DSA Problem Solver & Programmer",
  "Power BI & Data Analytics Builder",
  "Microsoft Azure Cloud Explorer"
];
let roleIdx = 0, charIdx = 0, deleting = false;

function typeLoop() {
  const el = document.getElementById('typingRole');
  if (!el) return;
  const current = roles[roleIdx];
  el.textContent = deleting ? current.slice(0, charIdx--) : current.slice(0, charIdx++);

  if (!deleting && charIdx > current.length) {
    deleting = true;
    setTimeout(typeLoop, 1400);
    return;
  }
  if (deleting && charIdx < 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    charIdx = 0;
  }
  setTimeout(typeLoop, deleting ? 40 : 75);
}
typeLoop();

// 2. INTERACTIVE TERMINAL COMMANDS
function handleTerminalKey(e) {
  if (e.key === 'Enter') {
    const val = e.target.value.trim();
    if (val) runCommand(val);
    e.target.value = '';
  }
}

function runCommand(cmd) {
  const out = document.getElementById('terminalOutput');
  const c = cmd.toLowerCase();
  if (c === 'clear') {
    out.innerHTML = `<div class="term-line"><span class="t-accent">keshav@portfolio:~$</span> Terminal cleared.</div>`;
    return;
  }

  let response = '';
  if (c === 'skills') {
    response = `[Languages]: C, C++, Core Java, Advance Java (In Progress), JavaScript | [Web]: HTML5, CSS3 | [Data/Cloud]: Power BI, Microsoft Azure, DSA`;
  } else if (c === 'projects') {
    response = `1. Carbon Sense (Power BI + Web)  |  2. HealthTech Smart Care (Java + DSA)  |  3. DSA & Core Logic Suite (C/C++)`;
  } else if (c === 'education') {
    response = `B.Tech in Computer Science & Engineering — Chameli Devi Group of Institutions (CDGI), Indore.`;
  } else {
    response = `Command '${cmd}' executed. Try: skills, projects, education, or clear.`;
  }

  out.innerHTML += `
    <div class="term-line"><span class="t-accent">keshav@portfolio:~$</span> ${cmd}</div>
    <div class="term-resp">${response}</div>
  `;
  out.scrollTop = out.scrollHeight;
}

// 3. PAGE SWITCHING
function switchPage(pageName) {
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  const targetPage = document.getElementById('page-' + pageName);
  if (targetPage) targetPage.classList.add('active');

  const activeBtn = document.querySelector(`.nav-btn[data-page="${pageName}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  document.getElementById('navLinks').classList.remove('show');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  document.getElementById('navLinks').classList.toggle('show');
}

// 4. GLOBAL SEARCH
const searchIndex = [
  { title: 'Carbon Sense (Power BI + Web)', page: 'projects' },
  { title: 'HealthTech Smart Care (Java + DSA)', page: 'projects' },
  { title: 'DSA & Core Logic Suite (C / C++)', page: 'projects' },
  { title: 'Core Java & Advance Java Skills', page: 'projects' },
  { title: 'Microsoft Azure Fundamentals Certificate', page: 'about' },
  { title: 'Power BI Data Analytics Certificate', page: 'about' },
  { title: 'DSA in C++ & Java Certificate', page: 'about' },
  { title: 'About Keshav Dawrekar (CDGI Indore)', page: 'about' },
  { title: 'Contact Keshav Dawrekar', page: 'contact' }
];

function handleSearch(query) {
  const box = document.getElementById('searchResults');
  const q = query.trim().toLowerCase();
  if (!q) return box.classList.add('hidden');

  const matches = searchIndex.filter(i => i.title.toLowerCase().includes(q));
  box.innerHTML = matches.length
    ? matches.map(m => `<div class="search-item" onclick="selectSearch('${m.page}')">⚡ ${m.title}</div>`).join('')
    : `<div class="search-item">No results found</div>`;
  box.classList.remove('hidden');
}

function selectSearch(page) {
  document.getElementById('searchResults').classList.add('hidden');
  document.getElementById('globalSearch').value = '';
  switchPage(page);
}

// 5. PROJECT FILTER
function filterProjects(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.project-card').forEach(card => {
    card.style.display = (category === 'all' || card.dataset.category === category) ? 'block' : 'none';
  });
}

// 6. DOWNLOAD RESUME
function downloadResume() {
  openModal(`
    <img src="./resume.png" alt="Keshav Dawrekar Resume" class="modal-cert-img" />
    <div style="text-align:right;">
      <a href="./resume.png" download="Keshav_Dawrekar_Resume.png" class="primary-btn small-btn" style="text-decoration:none; margin-right:8px;">⬇ Download Image</a>
      <button class="outline-btn small-btn" onclick="document.getElementById('globalModal').classList.add('hidden')">Close</button>
    </div>
  `);
}


// 7. IMAGE FALLBACK
function handleImgError(img) {
  img.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='260'><rect width='100%25' height='100%25' fill='%230f172a'/><text x='50%25' y='52%25' font-size='32' font-family='Arial' font-weight='bold' fill='%23c084fc' text-anchor='middle'>Image Not Found</text></svg>";
}

// 8. MODALS (PROJECT & FULL CERTIFICATE IMAGE)
function openProjectModal(title, stack, desc) {
  openModal(`
    <span class="tag">${stack}</span>
    <h3 style="margin:10px 0; font-size:1.4rem;">${title}</h3>
    <p style="color:var(--text-muted); line-height:1.65; margin-bottom:20px;">${desc}</p>
    <button class="primary-btn small-btn" onclick="document.getElementById('globalModal').classList.add('hidden')">Done</button>
  `);
}

function openCertImageModal(imgSrc, certTitle, issuer, certId) {
  openModal(`
    <img src="${imgSrc}" alt="${certTitle}" class="modal-cert-img" onerror="handleImgError(this)" />
    <p class="cert-badge">✓ VERIFIED CREDENTIAL • ${certId}</p>
    <h3 style="margin:6px 0; font-size:1.3rem;">${certTitle}</h3>
    <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:16px;">Issued by ${issuer}</p>
    <div style="text-align:right;">
      <button class="outline-btn small-btn" onclick="document.getElementById('globalModal').classList.add('hidden')">Close Preview</button>
    </div>
  `);
}

function openModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('globalModal').classList.remove('hidden');
}

function closeModal(e) {
  if (e.target.id === 'globalModal') {
    document.getElementById('globalModal').classList.add('hidden');
  }
}

// 9. CONTACT FORM & TOAST
function submitContact(e) {
  e.preventDefault();
  const name = document.getElementById('senderName').value;
  e.target.reset();
  showToast(`Message sent to Keshav from ${name}!`);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 3200);
}
