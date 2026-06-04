// js/mobile.js — v1.0 Adaptação Mobile
// Ajustes de viewport, menu, toque e conforto em celulares.

(function () {
    const MOBILE_QUERY = '(max-width: 760px), (hover: none), (pointer: coarse)';
    const mq = window.matchMedia(MOBILE_QUERY);

    function qs(selector, root = document) {
        try { return root.querySelector(selector); } catch { return null; }
    }

    function qsa(selector, root = document) {
        try { return Array.from(root.querySelectorAll(selector)); } catch { return []; }
    }

    function isMobile() {
        return mq.matches;
    }

    function setViewportHeight() {
        document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
    }

    function updateMobileClass() {
        document.body.classList.toggle('mobile-device', isMobile());
    }

    function closeMenu() {
        const menu = qs('.menu');
        const button = qs('.menu-botao');
        if (!menu || !button) return;

        menu.classList.remove('ativo');
        button.classList.remove('ativo');
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', 'Abrir menu');
    }

    function enhanceMobileMenu() {
        const header = qs('.cabecalho');
        const menu = qs('.menu');
        const button = qs('.menu-botao');
        if (!header || !menu || !button) return;

        document.addEventListener('click', (event) => {
            if (!isMobile()) return;
            const clickedInsideMenu = menu.contains(event.target);
            const clickedButton = button.contains(event.target);
            if (!clickedInsideMenu && !clickedButton) closeMenu();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeMenu();
        });

        qsa('.menu a').forEach((link) => {
            const current = normalizePath(window.location.pathname);
            const target = normalizePath(new URL(link.getAttribute('href'), window.location.href).pathname);
            if (current === target) link.classList.add('is-active');
        });

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(() => {
                header.classList.toggle('is-scrolled-mobile', window.scrollY > 18);
                ticking = false;
            });
        }, { passive: true });
    }

    function normalizePath(path) {
        return path.replace(/\/index\.html$/, '/').replace(/\/$/, '');
    }

    function createTopButton() {
        if (qs('.mobile-top-button')) return;

        const button = document.createElement('button');
        button.className = 'mobile-top-button';
        button.type = 'button';
        button.setAttribute('aria-label', 'Voltar ao topo');
        button.textContent = '↑';
        document.body.appendChild(button);

        button.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: isMobile() ? 'smooth' : 'smooth' });
        });

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(() => {
                button.classList.toggle('is-visible', isMobile() && window.scrollY > 520);
                ticking = false;
            });
        }, { passive: true });
    }

    function addTouchFeedback() {
        const selector = 'a, button, .card, .path-card, .world-card, .db-card, .character-card, .identity-card';

        document.addEventListener('touchstart', (event) => {
            const target = event.target.closest ? event.target.closest(selector) : null;
            if (!target) return;
            target.classList.add('touch-press');
        }, { passive: true });

        document.addEventListener('touchend', clearTouchFeedback, { passive: true });
        document.addEventListener('touchcancel', clearTouchFeedback, { passive: true });
    }

    function clearTouchFeedback() {
        qsa('.touch-press').forEach((item) => item.classList.remove('touch-press'));
    }

    function improveModalOnMobile() {
        qsa('.character-modal').forEach((modal) => {
            modal.addEventListener('click', (event) => {
                if (!isMobile()) return;
                if (event.target === modal) {
                    modal.classList.remove('active');
                    document.body.classList.remove('modal-open');
                }
            });
        });
    }

    function reduceHeavyEffectsOnMobile() {
        if (!isMobile()) return;
        document.documentElement.style.setProperty('--mouse-x', '50%');
        document.documentElement.style.setProperty('--mouse-y', '18%');
    }

    function init() {
        setViewportHeight();
        updateMobileClass();
        enhanceMobileMenu();
        createTopButton();
        addTouchFeedback();
        improveModalOnMobile();
        reduceHeavyEffectsOnMobile();

        window.addEventListener('resize', () => {
            setViewportHeight();
            updateMobileClass();
            reduceHeavyEffectsOnMobile();
        }, { passive: true });

        window.addEventListener('orientationchange', () => {
            window.setTimeout(() => {
                setViewportHeight();
                closeMenu();
            }, 180);
        }, { passive: true });
    }

    document.addEventListener('DOMContentLoaded', init);
}());
