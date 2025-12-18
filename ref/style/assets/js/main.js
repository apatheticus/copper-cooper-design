/* ============================================================
   COPPER COOPER STYLE GUIDE v5
   Main JavaScript
   ============================================================ */

// ============================================================
// THEME MANAGEMENT
// ============================================================

const ThemeManager = {
    init() {
        const savedTheme = localStorage.getItem('copper-cooper-theme') || 
            (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
        
        this.setTheme(savedTheme);
        this.bindEvents();
    },
    
    setTheme(theme) {
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('copper-cooper-theme', theme);
        
        const themeIcon = document.getElementById('theme-icon');
        const themeLabel = document.getElementById('theme-label');
        
        if (themeIcon) themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        if (themeLabel) themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
    },
    
    toggle() {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
        ToastManager.show('Theme changed successfully!', 'success');
    },
    
    bindEvents() {
        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
            if (!localStorage.getItem('copper-cooper-theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }
};

// Global toggle function
function toggleTheme() {
    ThemeManager.toggle();
}

// ============================================================
// NAVIGATION
// ============================================================

const NavigationManager = {
    init() {
        this.initScrollBehavior();
        this.initSmoothScroll();
        this.initActiveLinks();
        this.initMobileMenu();
    },
    
    initScrollBehavior() {
        const nav = document.getElementById('mainNav');
        if (!nav) return;
        
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
            
            // Hide/show on scroll
            if (window.scrollY > lastScrollY && window.scrollY > 200) {
                nav.style.transform = 'translateY(-100%)';
            } else {
                nav.style.transform = 'translateY(0)';
            }
            lastScrollY = window.scrollY;
        });
    },
    
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offset = 100;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                }
            });
        });
    },
    
    initActiveLinks() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link, .sidebar-link');
        
        if (sections.length === 0 || navLinks.length === 0) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, { threshold: 0.3, rootMargin: '-100px 0px -50% 0px' });
        
        sections.forEach(section => observer.observe(section));
    },
    
    initMobileMenu() {
        const menuToggle = document.getElementById('mobileMenuToggle');
        const mobileMenu = document.getElementById('mobileMenu');
        
        if (!menuToggle || !mobileMenu) return;
        
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', mobileMenu.classList.contains('active'));
        });
        
        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                mobileMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
};

// ============================================================
// MODAL MANAGEMENT
// ============================================================

const ModalManager = {
    activeModal: null,
    
    show(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.activeModal = modal;
        
        // Focus trap
        const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (focusableElements.length > 0) {
            focusableElements[0].focus();
        }
    },
    
    hide(modalId) {
        const modal = modalId ? document.getElementById(modalId) : this.activeModal;
        if (!modal) return;
        
        modal.classList.remove('active');
        document.body.style.overflow = '';
        this.activeModal = null;
    },
    
    init() {
        // Close on backdrop click
        document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
            backdrop.addEventListener('click', (e) => {
                if (e.target.classList.contains('modal-backdrop')) {
                    this.hide();
                }
            });
        });
        
        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.activeModal) {
                this.hide();
            }
        });
        
        // Close buttons
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => this.hide());
        });
    }
};

// Global functions for backwards compatibility
function showModal(id = 'exampleModal') { ModalManager.show(id); }
function hideModal(id) { ModalManager.hide(id); }

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================

const ToastManager = {
    container: null,
    
    init() {
        // Create container if doesn't exist
        if (!document.getElementById('toast-container')) {
            this.container = document.createElement('div');
            this.container.id = 'toast-container';
            this.container.style.cssText = `
                position: fixed;
                bottom: var(--space-6);
                right: var(--space-6);
                display: flex;
                flex-direction: column;
                gap: var(--space-3);
                z-index: var(--z-notification);
            `;
            document.body.appendChild(this.container);
        } else {
            this.container = document.getElementById('toast-container');
        }
    },
    
    show(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = 'toast show';
        
        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        };
        
        toast.innerHTML = `
            <span class="text-${type}">${icons[type] || icons.info}</span>
            <span>${message}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
        `;
        
        // Use container if available, else use legacy toast element
        if (this.container) {
            this.container.appendChild(toast);
        } else {
            const legacyToast = document.getElementById('toast');
            if (legacyToast) {
                legacyToast.innerHTML = toast.innerHTML;
                legacyToast.classList.add('show');
            }
        }
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
};

// Legacy function
function showToast() {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
}
function hideToast() {
    const toast = document.getElementById('toast');
    if (toast) toast.classList.remove('show');
}

// ============================================================
// TABS
// ============================================================

const TabManager = {
    init() {
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const panelId = tab.dataset.panel || tab.getAttribute('aria-controls');
                this.switchTab(tab, panelId);
            });
        });
    },
    
    switchTab(clickedTab, panelId) {
        const tabList = clickedTab.parentElement;
        
        // Deactivate all tabs
        tabList.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        });
        
        // Activate clicked tab
        clickedTab.classList.add('active');
        clickedTab.setAttribute('aria-selected', 'true');
        
        // Hide all panels
        const container = tabList.closest('.tabs') || tabList.parentElement;
        container.querySelectorAll('.tab-panel').forEach(panel => {
            panel.hidden = true;
        });
        
        // Show selected panel
        const selectedPanel = document.getElementById(panelId);
        if (selectedPanel) selectedPanel.hidden = false;
    }
};

// Legacy function
function switchTab(clickedTab, panelId) {
    TabManager.switchTab(clickedTab, panelId);
}

// ============================================================
// DROPDOWN
// ============================================================

const DropdownManager = {
    init() {
        document.querySelectorAll('.dropdown').forEach(dropdown => {
            const trigger = dropdown.querySelector('.dropdown-trigger');
            if (trigger) {
                trigger.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.toggle(dropdown);
                });
            }
        });
        
        // Close on outside click
        document.addEventListener('click', () => {
            document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
        });
        
        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
            }
        });
    },
    
    toggle(dropdown) {
        const isOpen = dropdown.classList.contains('open');
        
        // Close all dropdowns
        document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
        
        // Toggle this one
        if (!isOpen) {
            dropdown.classList.add('open');
        }
    }
};

// ============================================================
// RIPPLE EFFECT
// ============================================================

const RippleEffect = {
    init() {
        document.querySelectorAll('.btn-ripple').forEach(button => {
            button.addEventListener('click', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    width: 0;
                    height: 0;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.3);
                    transform: translate(-50%, -50%);
                    left: ${x}px;
                    top: ${y}px;
                    animation: rippleEffect 0.6s ease-out;
                    pointer-events: none;
                `;
                
                this.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            });
        });
    }
};

// Add ripple keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        to {
            width: 400px;
            height: 400px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================================
// CODE COPY
// ============================================================

const CodeCopyManager = {
    init() {
        document.querySelectorAll('pre code').forEach(block => {
            const wrapper = block.parentElement;
            if (wrapper.querySelector('.copy-btn')) return;
            
            const copyBtn = document.createElement('button');
            copyBtn.className = 'copy-btn btn btn-ghost btn-xs';
            copyBtn.innerHTML = '📋 Copy';
            copyBtn.style.cssText = 'position: absolute; top: var(--space-2); right: var(--space-2);';
            
            wrapper.style.position = 'relative';
            wrapper.appendChild(copyBtn);
            
            copyBtn.addEventListener('click', () => {
                navigator.clipboard.writeText(block.textContent).then(() => {
                    copyBtn.innerHTML = '✓ Copied!';
                    setTimeout(() => copyBtn.innerHTML = '📋 Copy', 2000);
                });
            });
        });
    }
};

// ============================================================
// SCROLL ANIMATIONS
// ============================================================

const ScrollAnimations = {
    init() {
        const animatedElements = document.querySelectorAll('[data-animate]');
        
        if (animatedElements.length === 0) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }
};

// ============================================================
// COUNTER ANIMATION
// ============================================================

const CounterAnimation = {
    init() {
        const counters = document.querySelectorAll('[data-counter]');
        
        if (counters.length === 0) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animate(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => observer.observe(counter));
    },
    
    animate(element) {
        const target = parseInt(element.dataset.counter, 10);
        const duration = parseInt(element.dataset.duration, 10) || 2000;
        const start = 0;
        const startTime = performance.now();
        
        const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeProgress * (target - start) + start);
            
            element.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                element.textContent = target.toLocaleString();
            }
        };
        
        requestAnimationFrame(step);
    }
};

// ============================================================
// INITIALIZATION
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
    NavigationManager.init();
    ModalManager.init();
    ToastManager.init();
    TabManager.init();
    DropdownManager.init();
    RippleEffect.init();
    CodeCopyManager.init();
    ScrollAnimations.init();
    CounterAnimation.init();
    
    // Initialize charts if available
    if (typeof ChartManager !== 'undefined') {
        ChartManager.init();
    }
});

// Export for external use
if (typeof window !== 'undefined') {
    window.CopperCooper = {
        Theme: ThemeManager,
        Navigation: NavigationManager,
        Modal: ModalManager,
        Toast: ToastManager,
        Tab: TabManager,
        Dropdown: DropdownManager
    };
}
