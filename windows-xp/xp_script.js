/* ========================================
   WINDOWS XP — FULL WINDOW MANAGER + PORTFOLIO
   ======================================== */

// ============ BOOT SEQUENCE ============
(function bootSequence() {
    const bootScreen = document.getElementById('boot-screen');
    const welcomeScreen = document.getElementById('welcome-screen');
    const desktop = document.getElementById('xp-desktop');

    // Animated loader blocks
    const loaderEl = document.querySelector('.boot-loader');
    const spans = document.querySelectorAll('.boot-loader span');
    if (loaderEl && spans.length) {
        let x = 1;
        const loaderAnim = setInterval(() => {
            if (x >= loaderEl.offsetWidth - 30) x = 0;
            x += 2;
            spans[0].style.marginLeft = x + 'px';
        }, 10);

        // Phase 1 → Phase 2: after ~4 seconds
        setTimeout(() => {
            clearInterval(loaderAnim);
            bootScreen.classList.add('phase-fade-out');
            setTimeout(() => {
                bootScreen.classList.add('phase-hidden');
                welcomeScreen.classList.remove('phase-hidden');

                // Phase 2 → Phase 3: after ~3 seconds
                setTimeout(() => {
                    welcomeScreen.classList.add('phase-fade-out');
                    setTimeout(() => {
                        welcomeScreen.classList.add('phase-hidden');
                        desktop.classList.remove('phase-hidden');
                        initDesktop();
                    }, 800);
                }, 3000);
            }, 800);
        }, 4000);
    } else {
        // Fallback: skip boot if elements missing
        if (bootScreen) bootScreen.classList.add('phase-hidden');
        if (welcomeScreen) welcomeScreen.classList.add('phase-hidden');
        if (desktop) desktop.classList.remove('phase-hidden');
        initDesktop();
    }
})();

function initDesktop() {


    let topZ = 100;
    const MIN_W = 280, MIN_H = 180;
    const startMenu = document.getElementById('xp-start-menu');
    const ctxMenu = document.getElementById('context-menu');
    const tasksBar = document.getElementById('xp-tasks');
    const windowsEl = document.getElementById('xp-windows');

    // ============ CLOCK ============
    function tickClock() {
        const el = document.getElementById('xp-clock');
        if (!el) return;
        const d = new Date();
        el.textContent = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
    }
    setInterval(tickClock, 1000);
    tickClock();

    // ============ PORTFOLIO DATA ============
    const APPS = {
        about: {
            title: 'About Me.txt — Notepad',
            icon: './assets/notepad.png',
            type: 'notepad',
            content: `MUSA ANNAGULYÝEW
============================
Android Developer & AR Engineer
Balkanabat, Turkmenistan

I started coding at 12 years old — no mentor, no team, no resources. Just curiosity and Android Studio.

I build apps that solve real problems. My medicinal plants app "Dermanlyk" has 455+ active users. My next project is Görüm — an AR marketplace that lets people see products in real space before buying.

SKILLS:
  • Java, Kotlin, Android Studio
  • HTML, CSS, JavaScript
  • Laravel, PHP, MySQL
  • Firebase, REST APIs
  • Autodesk 3ds Max, Corona Renderer
  • ARCore, Filament (learning)
  • Git, GitHub

GOAL: MEXT Scholarship → University of Tokyo
Department of Computer Science

"Every app I build is one step closer."
`,
            w: 750, h: 600
        },
        projects: {
            title: 'My Projects',
            icon: './assets/folder.png',
            type: 'explorer',
            files: [
                { name: 'Görüm (AR)', icon: './assets/folder.png', desc: 'AR Marketplace — see products in real space before buying. Built with ARCore & Filament.' },
                { name: 'Dermanlyk', icon: './assets/folder.png', desc: '455+ users. Medicinal plants app with AI assistant, plant recognition, and offline database.' },
                { name: 'Berkbilim', icon: './assets/folder.png', desc: 'Educational platform app for "Gunbatar Shapagy" center. Published on Google Play.' },
                { name: 'IOSPO Portal', icon: './assets/file.png', desc: 'Student & Admin portal for International Online Subject and Project Olympiad. Full-stack web app.' },
                { name: 'Portfolio Site', icon: './assets/ie.png', desc: 'This portfolio — built as a Windows XP desktop experience. Pure vanilla JS.' },
            ],
            sidebar: ['System Tasks', 'File and Folder Tasks', 'Other Places', 'Details'],
            w: 850, h: 700
        },
        computer: {
            title: 'My Computer',
            icon: './assets/computer.png',
            type: 'explorer',
            files: [
                { name: 'Local Disk (C:)', icon: './assets/computer.png', desc: '52.4 GB used, 147 GB free' },
                { name: 'Data (D:)', icon: './assets/computer.png', desc: 'Projects and Documents' },
                { name: 'CD Drive (E:)', icon: './assets/computer.png', desc: 'No disc inserted' },
            ],
            sidebar: ['System Tasks', 'Other Places', 'Details'],
            w: 850, h: 700
        },
        contact: {
            title: 'Contact.txt — Notepad',
            icon: './assets/notepad.png',
            type: 'notepad',
            content: `CONTACT — Musa Annagulyýew
============================

Email:     musa.annaguliev@gmail.com
GitHub:    github.com/MUSA-ANN1
Telegram:  @Mu4asa
Instagram: @musa.annaguliev

Location:  Balkanabat, Turkmenistan 🇹🇲

I'm open to collaboration, research opportunities,
and scholarship connections. Reach out!
`,
            w: 750, h: 600
        },
        recycle: {
            title: 'Recycle Bin',
            icon: './assets/recycle.png',
            type: 'explorer',
            files: [],
            sidebar: ['Recycle Bin Tasks', 'Other Places'],
            w: 850, h: 700
        },
        documents: {
            title: 'My Documents',
            icon: './assets/documents.png',
            type: 'explorer',
            files: [
                { name: 'Resume.doc', icon: './assets/file.png', desc: 'Last modified: Mar 2026' },
                { name: 'Projects', icon: './assets/folder.png', desc: 'Folder' },
                { name: 'Certificates', icon: './assets/folder.png', desc: 'MergeHack certificate' },
            ],
            sidebar: ['File and Folder Tasks', 'Other Places'],
            w: 850, h: 700
        },
        experience: {
            title: 'Experience.txt — Notepad',
            icon: './assets/notepad.png',
            type: 'notepad',
            content: `WORK EXPERIENCE — Musa Annagulyýew
=====================================

IOSPO — Web Developer
Balkanabat, Turkmenistan
Apr. 2025 — Aug. 2025
• Built official IOSPO website from scratch
• Developed student and admin portals with CRUD
• Implemented login/password authentication
• Designed and managed MySQL database

"Gunbatar Shapagy" Education Center — Software Developer
Balkanabat, Turkmenistan
Jan. 2024 — Feb. 2025
• Full-stack web app (HTML/CSS/JS + Laravel/PHP)
• Online registration with validation
• Student & Teacher portals with role-based access
• Mobile app (Java + Firebase) published on Play Store
• Server deployment and hosting

BERK MEBEL — 3D Design Specialist
Balkanabat, Turkmenistan
Sep. 2023 — Present
• 190+ 3D furniture models (3ds Max + Corona Renderer)
• Photorealistic renders for client presentations
• 3D printing prototypes for automotive parts
`,
            w: 750, h: 600
        },
        education: {
            title: 'Education.txt — Notepad',
            icon: './assets/notepad.png',
            type: 'notepad',
            content: `EDUCATION — Musa Annagulyýew
===============================

"Gunbatar Shapagy" Education Center
Sep. 2022 — May 2027
• Computer science, Android development, web tech
• Database design, algorithm fundamentals
• English language proficiency

Specialized School #3 of Balkanabat
Sep. 2016 — May 2028
• Secondary school specialized in foreign languages
`,
            w: 750, h: 600
        }
    };

    // ============ WINDOW MANAGER ============
    const openWindows = {}; // appId -> { el, taskBtn, savedPos }

    function openApp(appId) {
        if (openWindows[appId]) {
            const w = openWindows[appId];
            w.el.classList.remove('minimized');
            focusWin(appId);
            return;
        }
        const app = APPS[appId];
        if (!app) return;

        const win = document.createElement('div');
        win.className = 'xp-window';
        win.dataset.appId = appId;
        win.style.width = app.w + 'px';
        win.style.height = app.h + 'px';
        // Stagger position
        const count = Object.keys(openWindows).length;
        win.style.left = (80 + count * 28) + 'px';
        win.style.top = (40 + count * 28) + 'px';

        // Build HTML
        win.innerHTML = buildWindowHTML(app, appId);

        // Resize handles
        ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].forEach(dir => {
            const h = document.createElement('div');
            h.className = 'resize-handle ' + dir;
            h.dataset.dir = dir;
            win.appendChild(h);
        });

        windowsEl.appendChild(win);

        // Task button
        const taskBtn = document.createElement('div');
        taskBtn.className = 'xp-task-btn active';
        taskBtn.innerHTML = `<img src="${app.icon}"><span>${app.title.split(' — ')[0]}</span>`;
        taskBtn.onclick = () => toggleMinimize(appId);
        tasksBar.appendChild(taskBtn);

        openWindows[appId] = { el: win, taskBtn, savedPos: null };

        // Attach behaviors
        attachDrag(win);
        attachResize(win);
        win.addEventListener('mousedown', () => focusWin(appId));
        attachControls(win, appId);

        focusWin(appId);
    }

    function buildWindowHTML(app, appId) {
        let content = '';
        if (app.type === 'notepad') {
            content = `<textarea class="notepad-content">${app.content}</textarea>`;
        } else if (app.type === 'explorer') {
            const sidebarHTML = (app.sidebar || []).map(s =>
                `<div class="explorer-sidebar-block"><h4>${s}</h4>${s === 'Details' ? '<div class="explorer-sidebar-link">View details</div>' : ''}</div>`
            ).join('');
            const filesHTML = app.files.length === 0
                ? '<div style="padding:20px;text-align:center;color:#888;font-size:12px;">This folder is empty.</div>'
                : app.files.map(f =>
                    `<div class="explorer-file" title="${f.desc || ''}"><img src="${f.icon}"><span>${f.name}</span></div>`
                ).join('');
            content = `
            <div class="explorer-toolbar">
                <span style="cursor:pointer;">← Back</span>
                <span style="cursor:pointer;">→</span>
                <span style="cursor:pointer;">↑</span>
                <span>|</span>
                <span style="cursor:pointer;">Search</span>
                <span style="cursor:pointer;">Folders</span>
            </div>
            <div class="explorer-address">
                <img src="${app.icon}"> ${app.title}
            </div>
            <div style="display:flex;flex-grow:1;overflow:hidden;">
                <div class="explorer-sidebar">${sidebarHTML}</div>
                <div class="explorer-files">${filesHTML}</div>
            </div>
        `;
        }

        return `
        <div class="xp-titlebar">
            <div class="xp-titlebar-left">
                <img src="${app.icon}">
                <span>${app.title}</span>
            </div>
            <div class="xp-controls">
                <button class="btn-min" title="Minimize"></button>
                <button class="btn-max" title="Maximize"></button>
                <button class="btn-close" title="Close"></button>
            </div>
        </div>
        <div class="xp-content" style="${app.type === 'explorer' ? 'padding:0;display:flex;flex-direction:column;' : ''}">${content}</div>
    `;
    }

    function focusWin(appId) {
        Object.keys(openWindows).forEach(id => {
            const w = openWindows[id];
            w.el.classList.add('inactive');
            w.taskBtn.classList.remove('active');
        });
        const w = openWindows[appId];
        if (!w) return;
        topZ++;
        w.el.style.zIndex = topZ;
        w.el.classList.remove('inactive');
        w.taskBtn.classList.add('active');
    }

    function closeWin(appId) {
        const w = openWindows[appId];
        if (!w) return;
        w.el.remove();
        w.taskBtn.remove();
        delete openWindows[appId];
    }

    function toggleMinimize(appId) {
        const w = openWindows[appId];
        if (!w) return;
        if (w.el.classList.contains('minimized')) {
            w.el.classList.remove('minimized');
            focusWin(appId);
        } else if (!w.el.classList.contains('inactive')) {
            w.el.classList.add('minimized');
            w.taskBtn.classList.remove('active');
        } else {
            w.el.classList.remove('minimized');
            focusWin(appId);
        }
    }

    function attachControls(win, appId) {
        win.querySelector('.btn-close').onclick = (e) => { e.stopPropagation(); closeWin(appId); };
        win.querySelector('.btn-min').onclick = (e) => {
            e.stopPropagation();
            win.classList.add('minimized');
            openWindows[appId].taskBtn.classList.remove('active');
        };
        win.querySelector('.btn-max').onclick = (e) => {
            e.stopPropagation();
            const w = openWindows[appId];
            if (win.classList.contains('maximized')) {
                win.classList.remove('maximized');
                if (w.savedPos) {
                    win.style.left = w.savedPos.left;
                    win.style.top = w.savedPos.top;
                    win.style.width = w.savedPos.width;
                    win.style.height = w.savedPos.height;
                }
            } else {
                w.savedPos = {
                    left: win.style.left, top: win.style.top,
                    width: win.style.width, height: win.style.height
                };
                win.classList.add('maximized');
            }
            focusWin(appId);
        };
    }

    // ============ DRAG (rAF, offset-tracked, no lag) ============
    function attachDrag(win) {
        const titlebar = win.querySelector('.xp-titlebar');
        let dragging = false, offX, offY, rafId;

        function onMove(e) {
            if (!dragging) return;
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                win.style.left = (e.clientX - offX) + 'px';
                win.style.top = (e.clientY - offY) + 'px';
            });
        }
        function onUp() {
            dragging = false;
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
        }

        titlebar.addEventListener('mousedown', (e) => {
            if (e.target.closest('.xp-controls')) return;
            if (win.classList.contains('maximized')) return;
            dragging = true;
            offX = e.clientX - win.offsetLeft;
            offY = e.clientY - win.offsetTop;
            focusWin(win.dataset.appId);
            document.addEventListener('mousemove', onMove);
            document.addEventListener('mouseup', onUp);
        });
    }

    // ============ RESIZE (8-direction) ============
    function attachResize(win) {
        win.querySelectorAll('.resize-handle').forEach(handle => {
            handle.addEventListener('mousedown', (e) => {
                if (win.classList.contains('maximized')) return;
                e.preventDefault();
                e.stopPropagation();
                const dir = handle.dataset.dir;
                const startX = e.clientX, startY = e.clientY;
                const startW = win.offsetWidth, startH = win.offsetHeight;
                const startL = win.offsetLeft, startT = win.offsetTop;
                let rafId;

                function onMove(ev) {
                    cancelAnimationFrame(rafId);
                    rafId = requestAnimationFrame(() => {
                        const dx = ev.clientX - startX;
                        const dy = ev.clientY - startY;
                        let newW = startW, newH = startH, newL = startL, newT = startT;

                        if (dir.includes('e')) newW = Math.max(MIN_W, startW + dx);
                        if (dir.includes('s')) newH = Math.max(MIN_H, startH + dy);
                        if (dir.includes('w')) {
                            newW = Math.max(MIN_W, startW - dx);
                            if (newW > MIN_W) newL = startL + dx;
                        }
                        if (dir.includes('n')) {
                            newH = Math.max(MIN_H, startH - dy);
                            if (newH > MIN_H) newT = startT + dy;
                        }

                        win.style.width = newW + 'px';
                        win.style.height = newH + 'px';
                        win.style.left = newL + 'px';
                        win.style.top = newT + 'px';
                    });
                }
                function onUp() {
                    document.removeEventListener('mousemove', onMove);
                    document.removeEventListener('mouseup', onUp);
                }
                document.addEventListener('mousemove', onMove);
                document.addEventListener('mouseup', onUp);
            });
        });
    }

    // ============ DESKTOP ICONS ============
    document.querySelectorAll('.xp-icon').forEach(icon => {
        icon.addEventListener('click', (e) => {
            e.stopPropagation();
            document.querySelectorAll('.xp-icon').forEach(i => i.classList.remove('selected'));
            icon.classList.add('selected');
            hideMenus();
        });
        icon.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            openApp(icon.dataset.app);
        });
    });

    // ============ START MENU ============
    document.getElementById('xp-start-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        ctxMenu.classList.add('hidden');
        startMenu.classList.toggle('hidden');
    });
    startMenu.addEventListener('click', (e) => e.stopPropagation());
    document.querySelectorAll('#xp-start-menu .start-item').forEach(item => {
        item.addEventListener('click', () => {
            const app = item.dataset.app;
            if (app && APPS[app]) {
                openApp(app);
                startMenu.classList.add('hidden');
            }
        });
    });

    // Log Off / Turn Off
    document.querySelector('.log-off').addEventListener('click', () => {
        if (confirm('Log off?')) location.reload();
    });
    document.querySelector('.turn-off').addEventListener('click', () => {
        if (confirm('Shut down Windows XP?')) {
            // Apply a nice fade out to the screen content
            document.body.style.transition = 'filter 1.5s ease-in, opacity 1.5s ease-in';
            document.body.style.filter = 'grayscale(1) brightness(0)';
            document.body.style.opacity = '0';

            setTimeout(() => {
                // Signal the 3D world to zoom back out
                window.parent.postMessage('xp_shutdown', '*');

                // Reset state for next time it boots
                setTimeout(() => {
                    location.reload();
                }, 500);
            }, 1500);
        }
    });

    // ============ RIGHT CLICK CONTEXT MENU ============
    document.getElementById('xp-desktop').addEventListener('contextmenu', (e) => {
        if (e.target.closest('.xp-window') || e.target.closest('#xp-taskbar') || e.target.closest('#xp-start-menu')) return;
        e.preventDefault();
        startMenu.classList.add('hidden');
        ctxMenu.classList.remove('hidden');
        ctxMenu.style.left = e.clientX + 'px';
        ctxMenu.style.top = e.clientY + 'px';
        // Keep in viewport
        const r = ctxMenu.getBoundingClientRect();
        if (r.right > window.innerWidth) ctxMenu.style.left = (e.clientX - r.width) + 'px';
        if (r.bottom > window.innerHeight - 30) ctxMenu.style.top = (e.clientY - r.height) + 'px';
    });
    document.querySelectorAll('.ctx-item').forEach(item => {
        item.addEventListener('click', () => {
            const action = item.dataset.action;
            if (action === 'refresh') location.reload();
            else if (action === 'properties') openApp('computer');
            else if (action === 'newfolder') alert('Created: New Folder');
            ctxMenu.classList.add('hidden');
        });
    });

    // ============ GLOBAL CLICK → CLOSE MENUS ============
    function hideMenus() {
        startMenu.classList.add('hidden');
        ctxMenu.classList.add('hidden');
    }
    document.getElementById('xp-desktop').addEventListener('click', (e) => {
        if (!e.target.closest('#xp-start-btn') && !e.target.closest('#xp-start-menu')) {
            startMenu.classList.add('hidden');
        }
        ctxMenu.classList.add('hidden');
        if (!e.target.closest('.xp-icon')) {
            document.querySelectorAll('.xp-icon').forEach(i => i.classList.remove('selected'));
        }
    });
}
