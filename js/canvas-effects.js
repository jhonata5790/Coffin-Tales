function iniciarSangueNaEscuridao() {
    const canvas = document.getElementById('sangueEscuridaoCanvas');
    if (!canvas) return;

    const contexto = canvas.getContext('2d');
    const particulas = [];
    const quantidade = 42;

    function redimensionar() {
        canvas.width = window.innerWidth * window.devicePixelRatio;
        canvas.height = window.innerHeight * window.devicePixelRatio;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        contexto.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    }

    function criarParticula() {
        return {
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            raio: 0.8 + Math.random() * 2.2,
            velocidade: 0.08 + Math.random() * 0.28,
            opacidade: 0.08 + Math.random() * 0.18,
            fase: Math.random() * Math.PI * 2
        };
    }

    function prepararParticulas() {
        particulas.length = 0;
        for (let i = 0; i < quantidade; i += 1) particulas.push(criarParticula());
    }

    function animar() {
        contexto.clearRect(0, 0, window.innerWidth, window.innerHeight);

        const pulso = 0.5 + Math.sin(Date.now() * 0.0012) * 0.5;
        const gradiente = contexto.createRadialGradient(window.innerWidth / 2, window.innerHeight / 2, 80, window.innerWidth / 2, window.innerHeight / 2, Math.max(window.innerWidth, window.innerHeight));
        gradiente.addColorStop(0, `rgba(80, 0, 0, ${0.02 + pulso * 0.025})`);
        gradiente.addColorStop(1, 'rgba(0, 0, 0, 0.22)');
        contexto.fillStyle = gradiente;
        contexto.fillRect(0, 0, window.innerWidth, window.innerHeight);

        particulas.forEach((particula) => {
            particula.y += particula.velocidade;
            particula.x += Math.sin(Date.now() * 0.0008 + particula.fase) * 0.09;

            if (particula.y > window.innerHeight + 20) {
                particula.y = -20;
                particula.x = Math.random() * window.innerWidth;
            }

            contexto.beginPath();
            contexto.arc(particula.x, particula.y, particula.raio, 0, Math.PI * 2);
            contexto.fillStyle = `rgba(211, 47, 47, ${particula.opacidade})`;
            contexto.fill();
        });

        requestAnimationFrame(animar);
    }

    window.addEventListener('resize', () => {
        redimensionar();
        prepararParticulas();
    });

    redimensionar();
    prepararParticulas();
    animar();
}

document.addEventListener('DOMContentLoaded', iniciarSangueNaEscuridao);
