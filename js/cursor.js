function iniciarCursorCaixao() {
    const podeUsarCursorCustomizado = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!podeUsarCursorCustomizado) return;

    const cursor = document.createElement('div');
    cursor.className = 'cursor-caixao';

    const rastro = document.createElement('div');
    rastro.className = 'cursor-rastro';

    document.body.appendChild(rastro);
    document.body.appendChild(cursor);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let rastroX = mouseX;
    let rastroY = mouseY;

    document.addEventListener('mousemove', (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
    });

    document.addEventListener('mouseover', (event) => {
        const alvo = event.target;
        const elementoInterativo = alvo.closest ? alvo.closest('a, button, .card, .painel-aliada, input, textarea, select, [role="button"]') : null;
        cursor.classList.toggle('interativo', Boolean(elementoInterativo));
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        rastro.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        rastro.style.opacity = '1';
    });

    function animarCursor() {
        cursorX += (mouseX - cursorX) * 0.35;
        cursorY += (mouseY - cursorY) * 0.35;
        rastroX += (mouseX - rastroX) * 0.13;
        rastroY += (mouseY - rastroY) * 0.13;

        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
        rastro.style.transform = `translate(${rastroX}px, ${rastroY}px) translate(-50%, -50%)`;
        requestAnimationFrame(animarCursor);
    }

    animarCursor();
}

document.addEventListener('DOMContentLoaded', iniciarCursorCaixao);
