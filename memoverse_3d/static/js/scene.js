(function initIntroParticles() {
    const canvas = document.getElementById('intro-particles');
    const ctx = canvas.getContext('2d');
    const content = document.getElementById('intro-content');
    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const dots = Array.from({ length: 460 }, () => ({
        x: canvas.width / 2 + (Math.random() - 0.5) * 420,
        y: canvas.height / 2 + (Math.random() - 0.5) * 140,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.6 + 0.5
    }));

    let frame = 0;
    function draw() {
        frame++;
        ctx.fillStyle = 'rgba(13, 8, 22, 0.24)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(245, 215, 255, 0.88)';
        for (const d of dots) {
            d.x += d.vx + Math.sin(frame * 0.02 + d.y * 0.02) * 0.2;
            d.y += d.vy + Math.cos(frame * 0.02 + d.x * 0.02) * 0.2;
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fill();
        }
        if (frame === 45) content.classList.remove('hidden');
        if (frame < 300) requestAnimationFrame(draw);
    }
    draw();
})();

// === МУЗЫКА (bg.mp3) ===
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle-btn');
let musicStarted = false;

function fadeInMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0;
    bgMusic.play().then(() => {
        musicStarted = true;
        if (musicBtn) musicBtn.textContent = '🔊 Музыка';
        const timer = setInterval(() => {
            if (bgMusic.volume < 0.45) {
                bgMusic.volume = Math.min(0.45, bgMusic.volume + 0.05);
            } else {
                clearInterval(timer);
            }
        }, 120);
    }).catch((err) => {
        console.warn('AUDIO ERR:', err);
        if (musicBtn) musicBtn.textContent = '🔇 Бас';
    });
}

window.addEventListener('DOMContentLoaded', fadeInMusic);
fadeInMusic();

['pointerdown', 'touchstart', 'keydown', 'click'].forEach((evt) => {
    window.addEventListener(evt, () => {
        if (!musicStarted && bgMusic && bgMusic.paused) {
            fadeInMusic();
        }
    }, { passive: true });
});

if (musicBtn && bgMusic) {
    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (bgMusic.paused) {
            fadeInMusic();
        } else {
            bgMusic.pause();
            musicStarted = false;
            musicBtn.textContent = '🔇 Өшірулі';
        }
    });
}

const invite = window.INVITE_DATA || {};
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

// Жаңа жылдық атмосфера
scene.background = new THREE.Color(0x161224);
scene.fog = new THREE.Fog(0x161224, 14, 48);

const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 140);
camera.position.set(0, 1.7, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// Мерекелік жарықтандыру
scene.add(new THREE.AmbientLight(0xffe8cc, 0.72));

const warmLight1 = new THREE.PointLight(0xffb74d, 1.4, 28);
warmLight1.position.set(0, 3.8, 3);
scene.add(warmLight1);

const festiveLight2 = new THREE.PointLight(0xff6b8b, 1.1, 28);
festiveLight2.position.set(0, 3.7, -10);
scene.add(festiveLight2);

const iceLight3 = new THREE.PointLight(0x7dd3fc, 0.85, 28);
iceLight3.position.set(0, 3.7, -23);
scene.add(iceLight3);

const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3c2e, roughness: 0.78 });
const wallMat = new THREE.MeshStandardMaterial({ color: 0x2b2338, roughness: 0.9 });
const ceilingMat = new THREE.MeshStandardMaterial({ color: 0x1d1729, roughness: 0.95 });
const carpetMat = new THREE.MeshStandardMaterial({ color: 0x9f1d35, roughness: 0.9 });
const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xf4c44e,
    metalness: 0.65,
    roughness: 0.3
});

const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 48), woodMat);
floor.rotation.x = -Math.PI / 2;
floor.position.set(0, 0, -9);
scene.add(floor);

const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(16, 48), ceilingMat);
ceiling.rotation.x = Math.PI / 2;
ceiling.position.set(0, 4.8, -9);
scene.add(ceiling);

const carpet = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 42), carpetMat);
carpet.rotation.x = -Math.PI / 2;
carpet.position.set(0, 0.015, -9);
scene.add(carpet);

const carpetBorderL = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 42), goldTrimMat);
carpetBorderL.rotation.x = -Math.PI / 2;
carpetBorderL.position.set(-1.3, 0.02, -9);
scene.add(carpetBorderL);

const carpetBorderR = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 42), goldTrimMat);
carpetBorderR.rotation.x = -Math.PI / 2;
carpetBorderR.position.set(1.3, 0.02, -9);
scene.add(carpetBorderR);

function addWall(w, h, x, y, z, ry = 0) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallMat);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    scene.add(m);
}
addWall(48, 4.8, -8, 2.4, -9, Math.PI / 2);
addWall(48, 4.8, 8, 2.4, -9, -Math.PI / 2);
addWall(16, 4.8, 0, 2.4, -33, 0);
addWall(16, 4.8, 0, 2.4, 15, Math.PI);

[-2, 7, -14, -24].forEach((zPos) => {
    addWall(6.4, 4.8, -4.8, 2.4, zPos, 0);
    addWall(6.4, 4.8, 4.8, 2.4, zPos, 0);
    addWall(3.2, 1.3, 0, 4.15, zPos, 0);
});

// === 3D ШЫРШАЛАР ===
const starsToSpin = [];
const treeOrnaments = [];

function addChristmasTree(x, z, scale = 1) {
    const tree = new THREE.Group();
    tree.position.set(x, 0, z);
    tree.scale.setScalar(scale);

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.24, 0.6, 8),
        new THREE.MeshStandardMaterial({ color: 0x4e2f1d, roughness: 0.9 })
    );
    trunk.position.y = 0.3;
    tree.add(trunk);

    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x165b33, roughness: 0.78 });
    [
        { r: 1.08, h: 1.32, y: 1.15 },
        { r: 0.84, h: 1.15, y: 1.9 },
        { r: 0.56, h: 0.95, y: 2.55 }
    ].forEach((tier) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(tier.r, tier.h, 14), foliageMat);
        cone.position.y = tier.y;
        tree.add(cone);
    });

    const star = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshBasicMaterial({ color: 0xffd54f })
    );
    star.position.y = 3.22;
    tree.add(star);
    starsToSpin.push(star);

    const colors = [0xff5252, 0xffd54f, 0x4fc3f7, 0xff80ab, 0xa78bfa];
    for (let i = 0; i < 16; i++) {
        const angle = i * 0.9;
        const radius = 0.42 + (i % 3) * 0.14;
        const c = colors[i % colors.length];
        const mat = new THREE.MeshStandardMaterial({
            color: c,
            emissive: c,
            emissiveIntensity: 0.45,
            roughness: 0.25
        });
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), mat);
        ball.position.set(
            Math.cos(angle) * radius,
            1.05 + (i % 5) * 0.4,
            Math.sin(angle) * radius
        );
        ball.userData = { phase: i * 0.7 + x * 0.5 + z * 0.3 };
        tree.add(ball);
        treeOrnaments.push(ball);
    }

    scene.add(tree);
}

[
    [-6.2, 6.2, 0.95],
    [6.2, 6.2, 0.95],
    [-6.2, -8.2, 1.05],
    [6.2, -8.2, 1.05],
    [-6.2, -21.5, 1.0],
    [6.2, -21.5, 1.0]
].forEach(([x, z, s]) => addChristmasTree(x, z, s));

// === ГИРЛЯНДА ШАМДАРЫ ===
const garlandBulbs = [];
const bulbColors = [0xffd54f, 0xff5252, 0x4fc3f7, 0xff80ab];
for (let z = 12; z >= -30; z -= 2.2) {
    [-3.6, 3.6].forEach((x, idx) => {
        const col = bulbColors[(Math.abs(Math.round(z)) + idx) % bulbColors.length];
        const bulb = new THREE.Mesh(
            new THREE.SphereGeometry(0.09, 8, 8),
            new THREE.MeshBasicMaterial({ color: col })
        );
        bulb.position.set(x, 4.45, z);
        scene.add(bulb);
        garlandBulbs.push(bulb);
    });
}

// === ЖАУҒАН ҚАР ===
const snowCount = 500;
const snowPositions = new Float32Array(snowCount * 3);
for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] = (Math.random() - 0.5) * 15;
    snowPositions[i * 3 + 1] = Math.random() * 5.0;
    snowPositions[i * 3 + 2] = -32 + Math.random() * 46;
}
const snowGeo = new THREE.BufferGeometry();
snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
const snowPoints = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.085, transparent: true, opacity: 0.88 })
);
scene.add(snowPoints);

// === САЛЮТ + ДЫБЫСЫ (Web Audio API) ===
const fireworks = [];
let audioCtx = null;

function getAudioContext() {
    if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
}

function playFireworkSound() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const boomOsc = ctx.createOscillator();
    const boomGain = ctx.createGain();
    boomOsc.type = 'sine';
    boomOsc.frequency.setValueAtTime(135 + Math.random() * 35, now);
    boomOsc.frequency.exponentialRampToValueAtTime(34, now + 0.55);

    boomGain.gain.setValueAtTime(0.001, now);
    boomGain.gain.linearRampToValueAtTime(0.32, now + 0.02);
    boomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    boomOsc.connect(boomGain);
    boomGain.connect(ctx.destination);
    boomOsc.start(now);
    boomOsc.stop(now + 0.62);

    const duration = 0.85;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.6);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400 + Math.random() * 900, now);
    filter.Q.value = 0.9;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.22, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
}

function spawnFireworkBurst(centerX, centerY, centerZ) {
    playFireworkSound();

    const count = 95;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
        new THREE.Color(0xffd54f),
        new THREE.Color(0x38bdf8),
        new THREE.Color(0x7dd3fc),
        new THREE.Color(0xfef08a)
    ];

    for (let i = 0; i < count; i++) {
        positions[i * 3] = centerX;
        positions[i * 3 + 1] = centerY;
        positions[i * 3 + 2] = centerZ;

        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const speed = 0.045 + Math.random() * 0.095;

        velocities[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
        velocities[i * 3 + 1] = Math.cos(phi) * speed + 0.02;
        velocities[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * speed;

        const col = palette[i % palette.length];
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
        size: 0.22,
        vertexColors: true,
        transparent: true,
        opacity: 1,
        depthWrite: false
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);
    fireworks.push({ points, velocities, life: 1.0 });
}

function launchRoom3Fireworks() {
    const bursts = [
        { x: 0,    y: 3.4, z: -20.5, delay: 0 },
        { x: -2.2, y: 3.7, z: -21.8, delay: 420 },
        { x: 2.2,  y: 3.6, z: -19.2, delay: 840 },
        { x: 0,    y: 3.9, z: -22.5, delay: 1350 }
    ];
    bursts.forEach((b) => {
        setTimeout(() => spawnFireworkBurst(b.x, b.y, b.z), b.delay);
    });
}

// === ИНТЕРАКТИВТІ ТҰҒЫРЛАР ===
const interactiveObjects = [];
const spinners = [];

const stations = [
    { id: 1, z: 4.5,   color: 0xf59e0b, title: invite.room1_title || 'Сәлем, Жібек!', text: invite.room1_text || '', nextZ: -5.5 },
    { id: 2, z: -9.5,  color: 0xe11d48, title: invite.room2_title || 'Кездесуге шақыру', text: invite.room2_text || '', nextZ: -16.5 },
    { id: 3, z: -20.5, color: 0x38bdf8, title: invite.room3_title || 'Қайда барайық?', text: invite.room3_text || '', nextZ: -20.5 }
];

stations.forEach((st) => {
    const ped = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.15, 1.05), goldTrimMat);
    ped.position.set(0, 0.575, st.z);
    scene.add(ped);

    const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 0.38, 0.48),
        new THREE.MeshStandardMaterial({
            color: st.color,
            emissive: st.color,
            emissiveIntensity: 0.22
        })
    );
    box.position.set(0, 1.38, st.z);
    box.userData = { type: 'station', ...st };
    scene.add(box);
    interactiveObjects.push(box);
    spinners.push(box);
});

function makePlaceholderTexture(label) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 360;
    const g = c.getContext('2d');
    g.fillStyle = '#292038'; g.fillRect(0, 0, 512, 360);
    g.fillStyle = '#f8e7c2'; g.font = '28px sans-serif'; g.textAlign = 'center';
    g.fillText(label, 256, 188);
    return new THREE.CanvasTexture(c);
}

const loader = new THREE.TextureLoader();
const slots = [
    { x: -7.9, y: 2.2, z: 1.5,   ry: Math.PI / 2,  w: 2.5, h: 1.7 },
    { x: 7.9,  y: 2.2, z: -1.5,  ry: -Math.PI / 2, w: 2.5, h: 1.7 },
    { x: -7.9, y: 2.2, z: -6.5,  ry: Math.PI / 2,  w: 2.0, h: 2.4 },
    { x: 7.9,  y: 2.2, z: -11.5, ry: -Math.PI / 2, w: 2.6, h: 1.7 },
    { x: -7.9, y: 2.2, z: -18.5, ry: Math.PI / 2,  w: 2.4, h: 1.7 },
    { x: 7.9,  y: 2.2, z: -26.5, ry: -Math.PI / 2, w: 2.6, h: 1.8 }
];

const photos = invite.photos || [];
slots.forEach((slot, idx) => {
    const grp = new THREE.Group();
    grp.position.set(slot.x, slot.y, slot.z);
    grp.rotation.y = slot.ry;

    grp.add(new THREE.Mesh(
        new THREE.BoxGeometry(slot.w + 0.28, slot.h + 0.28, 0.09),
        goldTrimMat
    ));

    const url = photos[idx] || `/static/photos/${idx + 1}.jpg`;
    const mat = new THREE.MeshBasicMaterial({ map: makePlaceholderTexture(`Фото ${idx + 1}`) });
    loader.load(url, (tex) => { mat.map = tex; mat.needsUpdate = true; }, undefined, () => {});
    const art = new THREE.Mesh(new THREE.PlaneGeometry(slot.w, slot.h), mat);
    art.position.z = 0.055;
    art.userData = { type: 'photo', title: `Естелік #${idx + 1}`, text: '', url };
    grp.add(art);
    scene.add(grp);
    interactiveObjects.push(art);
});

// === БАСҚАРУ ===
let yaw = 0, pitch = 0, dragging = false, px = 0, py = 0, targetZ = null, currentRoom = 0;
function startDrag(x, y) { dragging = true; px = x; py = y; }
function moveDrag(x, y) {
    if (!dragging) return;
    yaw -= (x - px) * 0.005;
    pitch = Math.max(-0.5, Math.min(0.5, pitch - (y - py) * 0.004));
    px = x; py = y;
}
window.addEventListener('mousedown', (e) => startDrag(e.clientX, e.clientY));
window.addEventListener('mouseup', () => (dragging = false));
window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
renderer.domElement.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) startDrag(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: true });
renderer.domElement.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: true });
window.addEventListener('touchend', () => (dragging = false));

const keys = {};
window.addEventListener('keydown', (e) => (keys[e.key.toLowerCase()] = true));
window.addEventListener('keyup', (e) => (keys[e.key.toLowerCase()] = false));
document.querySelectorAll('#mobile-controls [data-key]').forEach((btn) => {
    const k = btn.dataset.key;
    btn.addEventListener('pointerdown', (e) => { e.preventDefault(); keys[k] = true; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => btn.addEventListener(ev, () => (keys[k] = false)));
});

const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const modalActions = document.getElementById('modal-actions');

async function sendAnswer(step, choice) {
    try {
        await fetch('/api/answer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ step, choice })
        });
    } catch (e) {}
}

function showStationModal(st) {
    modalImg.classList.add('hidden');
    modalTitle.textContent = st.title;
    modalText.textContent = st.text;
    modalActions.innerHTML = '';

    if (st.id === 1) {
        const b = document.createElement('button');
        b.className = 'btn-primary';
        b.textContent = '2-бөлмеге өту ➜';
        b.onclick = () => { modal.classList.add('hidden'); targetZ = -5.5; currentRoom = 1; };
        modalActions.appendChild(b);
    } else if (st.id === 2) {
        const yes = document.createElement('button');
        yes.className = 'btn-primary';
        yes.textContent = 'Барам 💌';
        yes.onclick = async () => {
            await sendAnswer('2-бөлме (Шақыру)', 'Барам 💌');
            modal.classList.add('hidden');
            targetZ = -16.5;
            currentRoom = 2;
            setTimeout(() => showStationModal(stations[2]), 1100);
        };

        const no = document.createElement('button');
        no.className = 'btn-secondary';
        no.textContent = 'Бармайм';
        no.onclick = async () => {
            await sendAnswer('2-бөлме (Шақыру)', 'Бармайм');
            modalText.textContent = 'Жақсы, жауабыңды алдым 😊';
            modalActions.innerHTML = '';
        };
        modalActions.append(yes, no);
    } else if (st.id === 3) {
        const finaleToast = document.getElementById('finale-toast');
        const finaleText = document.getElementById('finale-toast-text');
        const replayBtn = document.getElementById('replay-fireworks-btn');

        const finishChoice = async (label, farewell) => {
            await sendAnswer('3-бөлме (Таңдау)', label);

            modal.classList.add('hidden');
            targetZ = -15.2;
            pitch = 0.24;
            yaw = 0;

            if (finaleToast && finaleText) {
                finaleText.textContent = farewell;
                finaleToast.classList.remove('hidden');
            }
            if (replayBtn) {
                replayBtn.onclick = () => launchRoom3Fireworks();
            }

            launchRoom3Fireworks();
        };

        const skate = document.createElement('button');
        skate.className = 'btn-primary';
        skate.textContent = 'Коньки ⛸️';
        skate.onclick = () => finishChoice(
            'Коньки ⛸️',
            'Керемет! Мұз айдынында кездескенше ⛸️ Жаңа жылыңмен, Жібек!'
        );

        const bowl = document.createElement('button');
        bowl.className = 'btn-secondary';
        bowl.textContent = 'Боулинг 🎳';
        bowl.onclick = () => finishChoice(
            'Боулинг 🎳',
            'Керемет! Боулингте кездескенше 🎳 Жаңа жылыңмен, Жібек!'
        );
        modalActions.append(skate, bowl);
    }
    modal.classList.remove('hidden');
}

document.getElementById('next-room-quick').addEventListener('click', () => {
    currentRoom = (currentRoom + 1) % stations.length;
    const st = stations[currentRoom];
    targetZ = st.z + 3.8;
    showStationModal(st);
});

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
window.addEventListener('click', (e) => {
    if (!modal.classList.contains('hidden')) return;
    if (document.getElementById('intro-overlay').style.display !== 'none') return;
    if (e.target.closest('#mobile-controls') || e.target.closest('#top-bar') || e.target.closest('#finale-toast')) return;

    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const hits = raycaster.intersectObjects(interactiveObjects);
    if (!hits.length) return;

    const d = hits[0].object.userData;
    if (d.type === 'photo') {
        modalTitle.textContent = d.title;
        modalText.textContent = d.text;
        modalImg.src = d.url;
        modalImg.classList.remove('hidden');
        modalActions.innerHTML = '';
        modal.classList.remove('hidden');
    } else {
        showStationModal(d);
    }
});

document.getElementById('close-modal').addEventListener('click', () => modal.classList.add('hidden'));
document.getElementById('open-btn').addEventListener('click', () => {
    fadeInMusic();
    const ov = document.getElementById('intro-overlay');
    ov.classList.add('fade-out');
    setTimeout(() => {
        ov.style.display = 'none';
        showStationModal(stations[0]);
    }, 800);
});

let clockTick = 0;
function animate() {
    requestAnimationFrame(animate);
    clockTick += 0.04;

    spinners.forEach((s) => (s.rotation.y += 0.012));
    starsToSpin.forEach((st) => {
        st.rotation.y += 0.025;
        const pulse = 0.92 + 0.16 * Math.sin(clockTick * 2.5);
        st.scale.setScalar(pulse);
    });

    treeOrnaments.forEach((ball) => {
        const p = ball.userData.phase || 0;
        const wave = 0.5 + 0.5 * Math.sin(clockTick * 3.2 + p);
        ball.material.emissiveIntensity = 0.15 + wave * 1.15;
        ball.scale.setScalar(0.88 + wave * 0.32);
    });

    garlandBulbs.forEach((b, i) => {
        const s = 0.8 + 0.35 * Math.sin(clockTick * 2.2 + i);
        b.scale.setScalar(s);
    });

    const posAttr = snowGeo.attributes.position;
    for (let i = 0; i < snowCount; i++) {
        let y = posAttr.getY(i) - 0.015;
        let x = posAttr.getX(i) + Math.sin(clockTick + i) * 0.004;
        if (y < 0.05) y = 4.9;
        posAttr.setXY(i, x, y);
    }
    posAttr.needsUpdate = true;

    for (let i = fireworks.length - 1; i >= 0; i--) {
        const fw = fireworks[i];
        const pos = fw.points.geometry.attributes.position;
        const vel = fw.velocities;

        for (let j = 0; j < pos.count; j++) {
            vel[j * 3 + 1] -= 0.0012;
            pos.setXYZ(
                j,
                pos.getX(j) + vel[j * 3],
                pos.getY(j) + vel[j * 3 + 1],
                pos.getZ(j) + vel[j * 3 + 2]
            );
        }
        pos.needsUpdate = true;

        fw.life -= 0.015;
        fw.points.material.opacity = Math.max(0, fw.life);

        if (fw.life <= 0) {
            scene.remove(fw.points);
            fw.points.geometry.dispose();
            fw.points.material.dispose();
            fireworks.splice(i, 1);
        }
    }

    if (targetZ !== null) {
        camera.position.z += (targetZ - camera.position.z) * 0.06;
        if (Math.abs(camera.position.z - targetZ) < 0.12) targetZ = null;
    }

    camera.rotation.order = 'YXZ';
    camera.rotation.y = yaw;
    camera.rotation.x = pitch;

    const speed = 0.12;
    const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
    const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    if (keys['w']) camera.position.addScaledVector(forward, speed);
    if (keys['s']) camera.position.addScaledVector(forward, -speed);
    if (keys['d']) camera.position.addScaledVector(right, speed);
    if (keys['a']) camera.position.addScaledVector(right, -speed);

    camera.position.x = Math.max(-6.5, Math.min(6.5, camera.position.x));
    camera.position.z = Math.max(-31.5, Math.min(13.5, camera.position.z));

    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});