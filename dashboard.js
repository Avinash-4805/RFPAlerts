document.addEventListener('DOMContentLoaded', () => {
    // 1. Sidebar Toggle Logic
    const sidebar = document.getElementById('sidebar');
    const collapseBtn = document.getElementById('collapse-btn');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileToggle = document.getElementById('mobile-toggle');

    // Desktop Collapse
    if (collapseBtn) {
        collapseBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });
    }

    // Mobile Overlay Toggle
    if (menuToggle && mobileToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.add('mobile-open');
        });

        mobileToggle.addEventListener('click', () => {
            sidebar.classList.remove('mobile-open');
        });
    }

    // 2. Theme Toggle Logic (Dark/Light Mode)
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check local storage for preference
    const savedTheme = localStorage.getItem('rfp-theme');
    if (savedTheme) {
        body.className = savedTheme;
    } else {
        // Check system preference
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            body.className = 'dark-theme';
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (body.classList.contains('dark-theme')) {
                body.className = 'light-theme';
                localStorage.setItem('rfp-theme', 'light-theme');
            } else {
                body.className = 'dark-theme';
                localStorage.setItem('rfp-theme', 'dark-theme');
            }
        });
    }

    // 3. Dynamic Current Date
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = new Date().toLocaleDateString('en-US', options);
    }

    // 4. Number Counter Animation for Stats
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;

            // Lower inc to slow and higher to fast
            const inc = target / speed;

            // Check if target is reached
            if (count < target) {
                // Add inc to count and output in counter
                counter.innerText = Math.ceil(count + inc);
                // Call function every ms
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target;
            }
        };

        // Start animation when scrolled into view (simple version)
        setTimeout(updateCount, 300);
    });

    // 5. Refresh Button Spin Effect
    const refreshBtn = document.getElementById('refresh-btn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            icon.style.transition = 'transform 0.5s ease';
            icon.style.transform = 'rotate(360deg)';
            
            // Generate some random fake updates for the counters
            counters.forEach(counter => {
                let current = parseInt(counter.getAttribute('data-target'));
                let change = Math.floor(Math.random() * 5); // 0-4
                let newTarget = current + change;
                counter.setAttribute('data-target', newTarget);
                counter.innerText = '0'; // reset to re-animate
            });
            
            // re-trigger animation
            counters.forEach(counter => {
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = target / 30; // faster update on refresh

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            });

            setTimeout(() => {
                icon.style.transition = 'none';
                icon.style.transform = 'rotate(0deg)';
            }, 500);
        });
    }
});
