// js/page-flow.js — v0.9 Arquivo Vivo

(function () {
    function qs(selector, root = document) {
        try { return root.querySelector(selector); } catch { return null; }
    }

    function qsa(selector, root = document) {
        try { return Array.from(root.querySelectorAll(selector)); } catch { return []; }
    }

    function updateMouseVars(event) {
        const x = `${event.clientX}px`;
        const y = `${event.clientY}px`;
        document.documentElement.style.setProperty('--mouse-x', x);
        document.documentElement.style.setProperty('--mouse-y', y);
    }

    function startMouseAura() {
        document.addEventListener('mousemove', updateMouseVars, { passive: true });
    }

    function startMagneticPanels() {
        const panels = qsa('.split-panel, .archive-panel, .limbo-panel, .path-card, .world-card, .identity-card, .db-card');
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

        panels.forEach((panel) => {
            panel.addEventListener('mousemove', (event) => {
                const rect = panel.getBoundingClientRect();
                const x = ((event.clientX - rect.left) / rect.width - .5) * 10;
                const y = ((event.clientY - rect.top) / rect.height - .5) * -10;
                panel.style.transform = `translateY(-5px) rotateX(${y}deg) rotateY(${x}deg)`;
            });

            panel.addEventListener('mouseleave', () => {
                panel.style.transform = '';
            });
        });
    }

    function startCoverRefuseButton() {
        const button = qs('[data-cover-refuse]');
        if (!button) return;

        const lines = [
            'A tampa não aceita recuo tão fácil.',
            'Você pode sair. Mas agora sabe que o caixão existe.',
            'O silêncio te observou de volta.',
            'Nem todo medo expulsa. Às vezes ele chama.'
        ];

        let index = 0;
        button.addEventListener('click', () => {
            index = (index + 1) % lines.length;
            if (typeof window.mostrarAvisoCaixao === 'function') {
                window.mostrarAvisoCaixao(lines[index]);
            }
            button.textContent = index % 2 ? 'Ainda estou aqui' : 'Fechar a tampa';
        });
    }

    function startDataWhispers() {
        qsa('[data-whisper]').forEach((el) => {
            el.addEventListener('mouseenter', () => {
                const msg = el.dataset.whisper;
                if (!msg || typeof window.mostrarAvisoCaixao !== 'function') return;
                window.mostrarAvisoCaixao(msg);
            }, { once: false });
        });
    }

    function startTransmissionButtons() {
        qsa('[data-transmission]').forEach((button) => {
            button.addEventListener('click', () => {
                const target = qs(button.dataset.transmission);
                if (!target) return;
                target.classList.toggle('is-open');
                button.textContent = target.classList.contains('is-open') ? 'Ocultar transmissão' : 'Abrir transmissão';
            });
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        startMouseAura();
        startMagneticPanels();
        startCoverRefuseButton();
        startDataWhispers();
        startTransmissionButtons();
    });
}());
