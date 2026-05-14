document.addEventListener('DOMContentLoaded', () => {
    const consoleBox = document.getElementById('console');
    const particleCanvas = document.getElementById('particle-canvas');
    const ctx = particleCanvas.getContext('2d');
    let stressActive = false;

    // 1. Terminal Logger
    function print(msg) {
        const p = document.createElement('p');
        p.className = 'cmd';
        p.textContent = `> ${msg}`;
        consoleBox.appendChild(p);
        consoleBox.scrollTop = consoleBox.scrollHeight;
    }

    // 2. Particle System (Fills the GPU memory)
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
    let particles = [];
    class Particle {
        constructor() {
            this.x = Math.random() * particleCanvas.width;
            this.y = Math.random() * particleCanvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 3 - 1.5;
            this.speedY = Math.random() * 3 - 1.5;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > particleCanvas.width || this.x < 0) this.speedX *= -1;
            if (this.y > particleCanvas.height || this.y < 0) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = stressActive ? '#ff0055' : '#bc13fe';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 200; i++) particles.push(new Particle());

    function animate() {
        ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    animate();

    // 3. Stress Engine (The "Lag" Maker)
    document.getElementById('stress-toggle').addEventListener('click', () => {
        stressActive = !stressActive;
        const stat = document.getElementById('stress-stat');
        if (stressActive) {
            stat.textContent = "ENGINE: OVERLOAD";
            print("WARNING: STRESS ENGINE ENGAGED. HEAVY CPU UTILIZATION.");
            // Infinite loop simulation (controlled)
            this.stressLoop = setInterval(() => {
                for(let i=0; i<1000000; i++) { Math.sqrt(Math.random() * 10000); }
                document.getElementById('mem-val').textContent = (Math.random() * 1000).toFixed(2) + "MB";
            }, 100);
        } else {
            stat.textContent = "ENGINE: IDLE";
            clearInterval(this.stressLoop);
            print("Stress engine disengaged. System stabilizing.");
        }
    });

    // 4. Launch System
    document.querySelectorAll('.tile[data-url]').forEach(t => {
        t.addEventListener('click', () => {
            const url = t.getAttribute('data-url');
            document.getElementById('frame-portal').classList.remove('hidden');
            document.getElementById('portal-frame').src = url;
            print(`Tunneling to ${url}...`);
        });
    });

    // 5. Panic Logic
    document.getElementById('panic-btn').addEventListener('click', () => {
        document.title = "My Drive - Google Drive";
        print("Panic sequence initiated. Visuals cloaked.");
    });
});

function closePortal() {
    document.getElementById('frame-portal').classList.add('hidden');
    document.getElementById('portal-frame').src = "";
}