// Matrix Rain Effect
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

// Set canvas size properly
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const katakana = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nums = '0123456789';
const alphabet = katakana + latin + nums;

const fontSize = 16;
const columns = canvas.width / fontSize;

const rainDrops = [];

for (let x = 0; x < columns; x++) {
    rainDrops[x] = Math.random() * canvas.height / fontSize;
}

const draw = () => {
    ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#6c63ff';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);
        
        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
};

setInterval(draw, 30);

// Prevent canvas from causing horizontal scroll
canvas.style.maxWidth = '100vw';
canvas.style.maxHeight = '100vh';

// Typewriter Effect
const phrases = [
    'Ethical Hacker',
    'Cybersecurity Expert',
    'CTF Champion',
    'Tool Creator. Not a Tool User.'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typewriterSpeed = 100;

const typewriter = document.getElementById('typewriter');

function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typewriter.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typewriterSpeed = 50;
    } else {
        typewriter.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typewriterSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentPhrase.length) {
        typewriterSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typewriterSpeed = 500;
    }
    
    setTimeout(type, typewriterSpeed);
}

type();

// Ensure page loads from top
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
});

// Prevent autofocus on terminal input
document.addEventListener('DOMContentLoaded', () => {
    const terminalInput = document.getElementById('terminal-input');
    if (terminalInput) {
        terminalInput.blur();
    }
});

// Stat Counter Animation
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statCards = entry.target.querySelectorAll('.stat-card');
            statCards.forEach(card => {
                const numberElement = card.querySelector('.stat-number');
                const target = parseInt(numberElement.getAttribute('data-target'));
                
                if (target && !numberElement.classList.contains('counted')) {
                    numberElement.classList.add('counted');
                    animateCounter(numberElement, 0, target, 2000);
                }
            });
        }
    });
}, observerOptions);

const statsSection = document.getElementById('achievements');
if (statsSection) {
    statObserver.observe(statsSection);
}

function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Timeline SVG Animation
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const line = entry.target.querySelector('line');
            if (line) {
                line.style.strokeDashoffset = '0';
                line.style.transition = 'stroke-dashoffset 3s ease-in-out';
            }
        }
    });
}, observerOptions);

const timelineSection = document.getElementById('timeline');
if (timelineSection) {
    timelineObserver.observe(timelineSection);
}

// Terminal Functionality
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

const commands = {
    help: `Available commands:
  - help: Show this help message
  - contact: Display contact information
  - hire: Check availability
  - about: Brief bio
  - skills: List expertise areas
  - clear: Clear terminal`,
    
    contact: `Contact Information:
  - Email: craxop@protonmail.com
  - GitHub: github.com/craxop
  - Twitter: @craxop
  - Telegram: @craxop_secure`,
    
    hire: `Status: AVAILABLE FOR SELECT PROJECTS
  
  Specializing in:
  - High-level penetration testing
  - Security audits for enterprise
  - CTF team training
  - Custom security tool development
  
  Contact via terminal 'contact' command for inquiries.`,
    
    about: `CRAX OP - Elite Ethical Hacker
  
  5+ years in offensive security
  2x XOX Hacker Champion (consecutive)
  Bunny International Hackathon Winner 2025
  
  "We don't use tools. We create them."`,
    
    skills: `Core Expertise:
  [✓] Network Penetration Testing
  [✓] Exploit Development
  [✓] Reverse Engineering
  [✓] CTF Competition
  [✓] OSINT & Social Engineering
  [✓] Malware Analysis
  [✓] Custom Tool Development
  [✓] Team Leadership & Training`,
    
    clear: 'CLEAR'
};

terminalInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const command = terminalInput.value.trim().toLowerCase();
        
        const inputLine = document.createElement('div');
        inputLine.className = 'terminal-output-line';
        inputLine.innerHTML = `<span style="color: #6c63ff;">root@craxop:~$</span> ${terminalInput.value}`;
        terminalOutput.appendChild(inputLine);
        
        if (command === 'clear') {
            terminalOutput.innerHTML = '';
        } else if (commands[command]) {
            const outputLine = document.createElement('div');
            outputLine.className = 'terminal-output-line';
            outputLine.style.whiteSpace = 'pre-wrap';
            outputLine.textContent = commands[command];
            terminalOutput.appendChild(outputLine);
        } else if (command) {
            const errorLine = document.createElement('div');
            errorLine.className = 'terminal-output-line';
            errorLine.style.color = '#ff6b9d';
            errorLine.textContent = `Command not found: ${command}. Type 'help' for available commands.`;
            terminalOutput.appendChild(errorLine);
        }
        
        const spacer = document.createElement('div');
        spacer.className = 'terminal-output-line';
        spacer.innerHTML = '&nbsp;';
        terminalOutput.appendChild(spacer);
        
        terminalInput.value = '';
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
});

// Particle Network System (Hero Section)
function createHeroGlobe() {
    const container = document.getElementById('globe-container');
    if (!container) return;
    
    const width = Math.min(container.offsetWidth, window.innerWidth * 0.9);
    const height = container.offsetHeight;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);
    
    // Create particle system
    const particleCount = 1000;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = [];
    
    // Color palette
    const color1 = new THREE.Color(0x6c63ff);
    const color2 = new THREE.Color(0x00d4ff);
    const color3 = new THREE.Color(0xff6b9d);
    
    for (let i = 0; i < particleCount; i++) {
        // Random position in a sphere
        const radius = 8 + Math.random() * 4;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
        
        // Random color from palette
        const colorChoice = Math.random();
        const selectedColor = colorChoice < 0.33 ? color1 : colorChoice < 0.66 ? color2 : color3;
        colors[i * 3] = selectedColor.r;
        colors[i * 3 + 1] = selectedColor.g;
        colors[i * 3 + 2] = selectedColor.b;
        
        // Velocity for animation
        velocities.push({
            x: (Math.random() - 0.5) * 0.02,
            y: (Math.random() - 0.5) * 0.02,
            z: (Math.random() - 0.5) * 0.02
        });
    }
    
    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.15,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    
    const particleSystem = new THREE.Points(particles, particleMaterial);
    scene.add(particleSystem);
    
    // Create connection lines between nearby particles
    const lineGeometry = new THREE.BufferGeometry();
    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x6c63ff,
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending
    });
    
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);
    
    // Create central glowing sphere
    const sphereGeometry = new THREE.SphereGeometry(6, 32, 32);
    const sphereMaterial = new THREE.MeshBasicMaterial({
        color: 0x6c63ff,
        transparent: true,
        opacity: 0.1,
        wireframe: true
    });
    const centralSphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(centralSphere);
    
    // Add glowing core
    const coreGeometry = new THREE.SphereGeometry(0.5, 16, 16);
    const coreMaterial = new THREE.MeshBasicMaterial({
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.8
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    scene.add(core);
    
    camera.position.z = 20;
    
    let time = 0;
    
    function updateConnections() {
        const positions = particleSystem.geometry.attributes.position.array;
        const linePositions = [];
        const maxDistance = 2.5;
        
        for (let i = 0; i < particleCount; i++) {
            for (let j = i + 1; j < particleCount; j++) {
                const dx = positions[i * 3] - positions[j * 3];
                const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
                const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
                const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
                
                if (distance < maxDistance) {
                    linePositions.push(
                        positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
                        positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
                    );
                }
            }
        }
        
        lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    }
    
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;
        
        // Rotate entire system
        particleSystem.rotation.y += 0.002;
        centralSphere.rotation.y += 0.003;
        centralSphere.rotation.x += 0.001;
        
        // Animate particles
        const positions = particleSystem.geometry.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] += velocities[i].x;
            positions[i * 3 + 1] += velocities[i].y;
            positions[i * 3 + 2] += velocities[i].z;
            
            // Keep particles in bounds
            const distance = Math.sqrt(
                positions[i * 3] ** 2 + 
                positions[i * 3 + 1] ** 2 + 
                positions[i * 3 + 2] ** 2
            );
            
            if (distance > 12 || distance < 6) {
                velocities[i].x *= -1;
                velocities[i].y *= -1;
                velocities[i].z *= -1;
            }
        }
        
        particleSystem.geometry.attributes.position.needsUpdate = true;
        
        // Update connections every few frames for performance
        if (Math.floor(time * 60) % 3 === 0) {
            updateConnections();
        }
        
        // Pulse core
        core.scale.set(
            1 + Math.sin(time * 2) * 0.2,
            1 + Math.sin(time * 2) * 0.2,
            1 + Math.sin(time * 2) * 0.2
        );
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        const newWidth = container.offsetWidth;
        const newHeight = container.offsetHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
    });
}

// 3D Network Globe for Network Section
function createNetworkGlobe() {
    const container = document.getElementById('globe-3d');
    if (!container) return;
    
    const width = Math.min(container.offsetWidth, window.innerWidth * 0.9);
    const height = container.offsetHeight;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);
    
    // Create main globe with better material
    const geometry = new THREE.SphereGeometry(8, 64, 64);
    const material = new THREE.MeshBasicMaterial({
        color: 0x6c63ff,
        wireframe: true,
        transparent: true,
        opacity: 0.15
    });
    const globe = new THREE.Mesh(geometry, material);
    scene.add(globe);
    
    // Add inner glow sphere
    const glowGeometry = new THREE.SphereGeometry(7.8, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.1,
        side: THREE.BackSide
    });
    const glowSphere = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(glowSphere);
    
    // Create country dots with glow
    const dotGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    const dots = [];
    const dotPositions = [];
    
    for (let i = 0; i < 80; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        
        const x = 8 * Math.sin(phi) * Math.cos(theta);
        const y = 8 * Math.cos(phi);
        const z = 8 * Math.sin(phi) * Math.sin(theta);
        
        dotPositions.push({ x, y, z });
        
        // Alternate colors
        const color = i % 3 === 0 ? 0x00d4ff : i % 3 === 1 ? 0x6c63ff : 0xff6b9d;
        const dotMaterial = new THREE.MeshBasicMaterial({ 
            color: color,
            transparent: true,
            opacity: 0.9
        });
        const dot = new THREE.Mesh(dotGeometry, dotMaterial);
        dot.position.set(x, y, z);
        
        // Add glow ring around each dot
        const ringGeometry = new THREE.RingGeometry(0.2, 0.3, 16);
        const ringMaterial = new THREE.MeshBasicMaterial({
            color: color,
            transparent: true,
            opacity: 0.3,
            side: THREE.DoubleSide
        });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.position.set(x, y, z);
        ring.lookAt(0, 0, 0);
        
        scene.add(dot);
        scene.add(ring);
        dots.push({ dot, ring, phase: Math.random() * Math.PI * 2 });
    }
    
    // Create connection arcs between random dots
    const arcMaterial = new THREE.LineBasicMaterial({
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.4,
        linewidth: 2
    });
    
    const arcs = [];
    for (let i = 0; i < 30; i++) {
        const start = dotPositions[Math.floor(Math.random() * dotPositions.length)];
        const end = dotPositions[Math.floor(Math.random() * dotPositions.length)];
        
        const curve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(start.x, start.y, start.z),
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(end.x, end.y, end.z)
        );
        
        const points = curve.getPoints(50);
        const arcGeometry = new THREE.BufferGeometry().setFromPoints(points);
        const arc = new THREE.Line(arcGeometry, arcMaterial);
        scene.add(arc);
        arcs.push(arc);
    }
    
    camera.position.z = 20;
    
    let time = 0;
    
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;
        
        globe.rotation.y += 0.002;
        glowSphere.rotation.y -= 0.001;
        
        // Pulse dots
        dots.forEach((item, index) => {
            const scale = 1 + Math.sin(time * 2 + item.phase) * 0.3;
            item.dot.scale.set(scale, scale, scale);
            item.ring.scale.set(1 + scale * 0.2, 1 + scale * 0.2, 1);
            
            // Rotate dots with globe
            const angle = time * 0.002;
            const pos = item.dot.position;
            const radius = Math.sqrt(pos.x ** 2 + pos.z ** 2);
            item.dot.position.x = radius * Math.cos(angle + Math.atan2(pos.z, pos.x));
            item.dot.position.z = radius * Math.sin(angle + Math.atan2(pos.z, pos.x));
            item.ring.position.copy(item.dot.position);
            item.ring.lookAt(0, 0, 0);
        });
        
        // Fade arcs in and out
        arcs.forEach((arc, index) => {
            arc.material.opacity = 0.2 + Math.sin(time + index) * 0.2;
        });
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        const newWidth = container.offsetWidth;
        const newHeight = container.offsetHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
    });
}

// Initialize all 3D elements when page loads
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    
    createHeroGlobe();
    createNetworkGlobe();
    createAvatar3D();
});

// Scroll reveal animations
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .course-card, .hex-skill').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.6s ease-out';
    revealObserver.observe(el);
});


// 3D Avatar Model (About Section)
function createAvatar3D() {
    const container = document.getElementById('avatar-3d-model');
    if (!container) return;
    
    const width = Math.min(container.offsetWidth, window.innerWidth * 0.9);
    const height = container.offsetHeight;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);
    
    // Create shield shape
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(0, 3);
    shieldShape.lineTo(2, 2.5);
    shieldShape.lineTo(2.5, 1);
    shieldShape.lineTo(2.5, -1);
    shieldShape.lineTo(2, -2.5);
    shieldShape.lineTo(0, -3.5);
    shieldShape.lineTo(-2, -2.5);
    shieldShape.lineTo(-2.5, -1);
    shieldShape.lineTo(-2.5, 1);
    shieldShape.lineTo(-2, 2.5);
    shieldShape.closePath();
    
    const extrudeSettings = {
        depth: 0.5,
        bevelEnabled: true,
        bevelThickness: 0.2,
        bevelSize: 0.1,
        bevelSegments: 5
    };
    
    const shieldGeometry = new THREE.ExtrudeGeometry(shieldShape, extrudeSettings);
    const shieldMaterial = new THREE.MeshBasicMaterial({
        color: 0x6c63ff,
        transparent: true,
        opacity: 0.8,
        wireframe: false
    });
    const shield = new THREE.Mesh(shieldGeometry, shieldMaterial);
    scene.add(shield);
    
    // Add wireframe overlay
    const wireframeGeometry = new THREE.EdgesGeometry(shieldGeometry);
    const wireframeMaterial = new THREE.LineBasicMaterial({ 
        color: 0x00d4ff,
        linewidth: 2
    });
    const wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial);
    shield.add(wireframe);
    
    // Create lock icon in center
    const lockGroup = new THREE.Group();
    
    // Lock body
    const lockBodyGeometry = new THREE.BoxGeometry(1, 1.2, 0.3);
    const lockBodyMaterial = new THREE.MeshBasicMaterial({ color: 0xff6b9d });
    const lockBody = new THREE.Mesh(lockBodyGeometry, lockBodyMaterial);
    lockBody.position.y = -0.5;
    lockGroup.add(lockBody);
    
    // Lock shackle
    const shackleGeometry = new THREE.TorusGeometry(0.5, 0.15, 16, 32, Math.PI);
    const shackleMaterial = new THREE.MeshBasicMaterial({ color: 0xff6b9d });
    const shackle = new THREE.Mesh(shackleGeometry, shackleMaterial);
    shackle.rotation.x = Math.PI;
    shackle.position.y = 0.3;
    lockGroup.add(shackle);
    
    lockGroup.position.z = 0.5;
    shield.add(lockGroup);
    
    // Create orbiting particles
    const particleCount = 100;
    const particlesGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    
    const color1 = new THREE.Color(0x6c63ff);
    const color2 = new THREE.Color(0x00d4ff);
    const color3 = new THREE.Color(0xff6b9d);
    
    for (let i = 0; i < particleCount; i++) {
        const radius = 4 + Math.random() * 2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        
        particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        particlePositions[i * 3 + 2] = radius * Math.cos(phi);
        
        const colorChoice = Math.random();
        const selectedColor = colorChoice < 0.33 ? color1 : colorChoice < 0.66 ? color2 : color3;
        particleColors[i * 3] = selectedColor.r;
        particleColors[i * 3 + 1] = selectedColor.g;
        particleColors[i * 3 + 2] = selectedColor.b;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });
    
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);
    
    // Create glowing rings
    const rings = [];
    for (let i = 0; i < 3; i++) {
        const ringGeometry = new THREE.TorusGeometry(3 + i * 0.5, 0.05, 16, 100);
        const ringMaterial = new THREE.MeshBasicMaterial({
            color: i === 0 ? 0x6c63ff : i === 1 ? 0x00d4ff : 0xff6b9d,
            transparent: true,
            opacity: 0.3
        });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.rotation.x = Math.PI / 2 + (Math.random() - 0.5) * 0.5;
        ring.rotation.y = (Math.random() - 0.5) * 0.5;
        scene.add(ring);
        rings.push(ring);
    }
    
    // Add hexagon grid background
    const hexagons = [];
    for (let i = 0; i < 20; i++) {
        const hexGeometry = new THREE.CylinderGeometry(0.3, 0.3, 0.05, 6);
        const hexMaterial = new THREE.MeshBasicMaterial({
            color: 0x6c63ff,
            transparent: true,
            opacity: 0.2,
            wireframe: true
        });
        const hex = new THREE.Mesh(hexGeometry, hexMaterial);
        
        const radius = 5 + Math.random() * 2;
        const angle = (i / 20) * Math.PI * 2;
        hex.position.x = radius * Math.cos(angle);
        hex.position.y = (Math.random() - 0.5) * 6;
        hex.position.z = -3;
        hex.rotation.z = Math.PI / 2;
        
        scene.add(hex);
        hexagons.push({ mesh: hex, speed: 0.5 + Math.random() * 0.5 });
    }
    
    camera.position.z = 10;
    
    let time = 0;
    
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;
        
        // Rotate shield
        shield.rotation.y += 0.01;
        shield.rotation.x = Math.sin(time * 0.5) * 0.1;
        
        // Pulse lock
        lockGroup.scale.set(
            1 + Math.sin(time * 2) * 0.1,
            1 + Math.sin(time * 2) * 0.1,
            1 + Math.sin(time * 2) * 0.1
        );
        
        // Rotate particles
        particles.rotation.y += 0.005;
        particles.rotation.x += 0.003;
        
        // Rotate rings
        rings.forEach((ring, index) => {
            ring.rotation.z += 0.002 * (index + 1);
            ring.material.opacity = 0.2 + Math.sin(time + index) * 0.1;
        });
        
        // Animate hexagons
        hexagons.forEach(item => {
            item.mesh.rotation.x += 0.01 * item.speed;
            item.mesh.material.opacity = 0.1 + Math.sin(time * item.speed) * 0.1;
        });
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        const newWidth = container.offsetWidth;
        const newHeight = container.offsetHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
    });
}
