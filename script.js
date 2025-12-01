// ====== NAVIGASI HALAMAN ======
function navigateTo(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        window.scrollTo(0, 0);
    }
}

// ====== SIMULASI 3D VSEPR ======
let scene, camera, renderer;
let molecule = null;
let autoRotate = true;
let showBonds = true;
let showLonePairs = false;

const moleculeData = {
    'CH4': {
        name: 'Metana (CH₄)',
        geometry: 'Tetrahedral',
        angle: '109.5°',
        pairs: '4 pasangan ikatan, 0 pasangan mandiri',
        polarity: 'Nonpolar',
        description: 'Metana adalah senyawa organik sederhana dengan atom karbon di pusat yang mengikat empat atom hidrogen secara simetris. Bentuk tetrahedral ini meminimalkan tolakan antara pasangan elektron.',
        atoms: ['C', 'H', 'H', 'H', 'H'],
        positions: [
            [0, 0, 0],           // C - pusat
            [1.1, 1.1, 1.1],     // H
            [-1.1, -1.1, 1.1],   // H
            [-1.1, 1.1, -1.1],   // H
            [1.1, -1.1, -1.1]    // H
        ],
        bonds: [[0,1], [0,2], [0,3], [0,4]],
        atomColors: {C: 0x333333, H: 0xFFFFFF, N: 0x3050F8, O: 0xFF0000}
    },
    'H2O': {
        name: 'Air (H₂O)',
        geometry: 'Bengkok',
        angle: '104.5°',
        pairs: '2 pasangan ikatan, 2 pasangan mandiri',
        polarity: 'Polar',
        description: 'Air memiliki bentuk bengkok karena atom oksigen memiliki dua pasangan mandiri yang memberikan tolakan lebih kuat. Molekul ini bersifat polar dan merupakan pelarut universal.',
        atoms: ['O', 'H', 'H'],
        positions: [
            [0, 0, 0],           // O - pusat
            [0.96, 0.75, 0],     // H
            [0.96, -0.75, 0]     // H
        ],
        bonds: [[0,1], [0,2]],
        lonePairs: [[0, [0.5, 0, 0.8]], [0, [0.5, 0, -0.8]]],
        atomColors: {C: 0x333333, H: 0xFFFFFF, N: 0x3050F8, O: 0xFF0000}
    },
    'NH3': {
        name: 'Amonia (NH₃)',
        geometry: 'Trigonal Piramida',
        angle: '107°',
        pairs: '3 pasangan ikatan, 1 pasangan mandiri',
        polarity: 'Polar',
        description: 'Amonia memiliki bentuk piramida dengan atom nitrogen di puncak dan tiga atom hidrogen di dasar. Satu pasangan mandiri di atas nitrogen menyebabkan bentuk ini.',
        atoms: ['N', 'H', 'H', 'H'],
        positions: [
            [0, 0.3, 0],         // N - pusat (sedikit ke atas)
            [1, -0.2, 0.8],      // H
            [-0.5, -0.2, -0.8],  // H
            [-0.5, -0.2, 0.8]    // H
        ],
        bonds: [[0,1], [0,2], [0,3]],
        lonePairs: [[0, [0, 1.2, 0]]],
        atomColors: {C: 0x333333, H: 0xFFFFFF, N: 0x3050F8, O: 0xFF0000}
    },
    'CO2': {
        name: 'Karbon Dioksida (CO₂)',
        geometry: 'Linear',
        angle: '180°',
        pairs: '2 pasangan ikatan (ganda), 0 pasangan mandiri',
        polarity: 'Nonpolar',
        description: 'CO₂ memiliki bentuk linear dengan atom karbon di pusat yang terikat dua atom oksigen dengan ikatan ganda. Dipol dari kedua ikatan saling membatalkan.',
        atoms: ['C', 'O', 'O'],
        positions: [
            [0, 0, 0],           // C - pusat
            [1.5, 0, 0],         // O
            [-1.5, 0, 0]         // O
        ],
        bonds: [[0,1], [0,2]],
        doubleBonds: [[0,1], [0,2]],
        atomColors: {C: 0x333333, H: 0xFFFFFF, N: 0x3050F8, O: 0xFF0000}
    },
    'BF3': {
        name: 'Boron Trifluorida (BF₃)',
        geometry: 'Trigonal Planar',
        angle: '120°',
        pairs: '3 pasangan ikatan, 0 pasangan mandiri',
        polarity: 'Nonpolar',
        description: 'BF₃ memiliki bentuk trigonal planar dengan atom boron di pusat dan tiga atom fluor di sudut-sudut segitiga. Semua pasangan elektronnya merupakan pasangan ikatan.',
        atoms: ['B', 'F', 'F', 'F'],
        positions: [
            [0, 0, 0],           // B - pusat
            [1.2, 0, 0],         // F
            [-0.6, 1.04, 0],     // F
            [-0.6, -1.04, 0]     // F
        ],
        bonds: [[0,1], [0,2], [0,3]],
        atomColors: {C: 0x333333, H: 0xFFFFFF, N: 0x3050F8, O: 0xFF0000, B: 0xFF1493, F: 0x00CED1}
    },
    'PCl5': {
        name: 'Fosfor Pentaklorida (PCl₅)',
        geometry: 'Trigonal Bipiramida',
        angle: '90°, 120°, 180°',
        pairs: '5 pasangan ikatan, 0 pasangan mandiri',
        polarity: 'Nonpolar',
        description: 'PCl₅ memiliki bentuk trigonal bipiramida dengan atom fosfor di pusat. Tiga atom klor membentuk segitiga (equatorial) dan dua di atas-bawah (axial).',
        atoms: ['P', 'Cl', 'Cl', 'Cl', 'Cl', 'Cl'],
        positions: [
            [0, 0, 0],           // P - pusat
            [1.2, 0, 0],         // Cl equatorial
            [-0.6, 1.04, 0],     // Cl equatorial
            [-0.6, -1.04, 0],    // Cl equatorial
            [0, 1.5, 0],         // Cl axial atas
            [0, -1.5, 0]         // Cl axial bawah
        ],
        bonds: [[0,1], [0,2], [0,3], [0,4], [0,5]],
        atomColors: {C: 0x333333, H: 0xFFFFFF, N: 0x3050F8, O: 0xFF0000, P: 0xFF8C00, Cl: 0x90EE90}
    },
    'SF6': {
        name: 'Hexafluorida Belerang (SF₆)',
        geometry: 'Oktahedral',
        angle: '90°',
        pairs: '6 pasangan ikatan, 0 pasangan mandiri',
        polarity: 'Nonpolar',
        description: 'SF₆ memiliki bentuk oktahedral sempurna dengan atom belerang di pusat dikelilingi enam atom fluor pada jarak dan sudut yang sama. Sangat stabil dan tidak reaktif.',
        atoms: ['S', 'F', 'F', 'F', 'F', 'F', 'F'],
        positions: [
            [0, 0, 0],           // S - pusat
            [1.2, 0, 0],         // F
            [-1.2, 0, 0],        // F
            [0, 1.2, 0],         // F
            [0, -1.2, 0],        // F
            [0, 0, 1.2],         // F
            [0, 0, -1.2]         // F
        ],
        bonds: [[0,1], [0,2], [0,3], [0,4], [0,5], [0,6]],
        atomColors: {C: 0x333333, H: 0xFFFFFF, N: 0x3050F8, O: 0xFF0000, S: 0xFFFF00, F: 0x00CED1}
    }
};

// Initialize Three.js scene
function initThreeJS() {
    const container = document.getElementById('canvas-3d');
    console.log('========== INITIALIZING THREE.JS ==========');
    console.log('Canvas container found:', !!container);
    
    if (!container) {
        console.error('ERROR: Canvas container #canvas-3d not found!');
        alert('ERROR: Canvas container not found. Check if you are on the Simulasi VSEPR page.');
        return;
    }

    // Check container dimensions
    const rect = container.getBoundingClientRect();
    console.log('Container dimensions:', rect.width, 'x', rect.height);
    
    if (rect.width === 0 || rect.height === 0) {
        console.error('ERROR: Canvas container has zero dimensions! It might be hidden.');
        console.log('Container display:', window.getComputedStyle(container).display);
        console.log('Container visibility:', window.getComputedStyle(container).visibility);
    }

    // Check if Three.js is loaded
    if (typeof THREE === 'undefined') {
        console.error('ERROR: Three.js library not loaded!');
        alert('ERROR: Three.js not loaded. Check CDN link in HTML.');
        return;
    }
    console.log('✓ Three.js library loaded');

    // Clear previous renderer if exists
    if (renderer && container.contains(renderer.domElement)) {
        try {
            container.removeChild(renderer.domElement);
            console.log('✓ Removed previous renderer');
        } catch (e) {
            console.warn('Could not remove previous renderer:', e.message);
        }
    }

    // Scene setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5f7fa);
    console.log('✓ Scene created');

    // Camera setup
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;
    console.log('Canvas dimensions:', width, 'x', height);
    
    camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 4;
    console.log('✓ Camera created at z=4');

    // Renderer setup
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.setPixelRatio(window.devicePixelRatio || 1);
    container.appendChild(renderer.domElement);
    console.log('✓ Renderer created and appended');

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xffffff, 0.4);
    pointLight.position.set(-5, -5, 5);
    scene.add(pointLight);
    console.log('✓ Lights added');

    // Mouse controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    container.addEventListener('mousedown', (e) => {
        isDragging = true;
        previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    container.addEventListener('mousemove', (e) => {
        if (isDragging && molecule) {
            const deltaX = e.clientX - previousMousePosition.x;
            const deltaY = e.clientY - previousMousePosition.y;

            molecule.rotation.y += deltaX * 0.01;
            molecule.rotation.x += deltaY * 0.01;

            previousMousePosition = { x: e.clientX, y: e.clientY };
        }
    });

    container.addEventListener('mouseup', () => {
        isDragging = false;
    });

    container.addEventListener('mouseleave', () => {
        isDragging = false;
    });
    console.log('✓ Mouse controls setup');

    // Load initial molecule
    loadMolecule('CH4');
    console.log('✓ Initial molecule loaded');

    // Animation loop
    let animationId;
    const animate = () => {
        animationId = requestAnimationFrame(animate);

        if (molecule && autoRotate) {
            molecule.rotation.x += 0.0005;
            molecule.rotation.y += 0.0007;
        }

        renderer.render(scene, camera);
    };

    animate();
    console.log('✓ Animation loop started');

    // Handle window resize
    window.addEventListener('resize', () => {
        const newWidth = container.clientWidth;
        const newHeight = container.clientHeight;
        if (newWidth > 0 && newHeight > 0) {
            camera.aspect = newWidth / newHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(newWidth, newHeight);
            console.log('✓ Window resized:', newWidth, 'x', newHeight);
        }
    });

    console.log('========== THREE.JS INITIALIZATION COMPLETE ==========\n');
}

function loadMolecule(moleculeType) {
    // Initialize Three.js if not already done
    if (!scene) {
        console.log('Scene not initialized in loadMolecule, initializing now...');
        initThreeJS();
        return; // Will be called again after initialization
    }

    // Remove old molecule
    if (molecule) {
        scene.remove(molecule);
    }

    const data = moleculeData[moleculeType];
    molecule = new THREE.Group();

    // Create atoms
    data.atoms.forEach((atomType, index) => {
        const pos = data.positions[index];
        const atom = createAtom(atomType, pos[0], pos[1], pos[2], data.atomColors);
        molecule.add(atom);
    });

    // Create bonds
    if (showBonds) {
        data.bonds.forEach(bond => {
            const pos1 = data.positions[bond[0]];
            const pos2 = data.positions[bond[1]];
            const bondLine = createBond(pos1, pos2, false);
            molecule.add(bondLine);
        });

        // Double bonds if exists
        if (data.doubleBonds) {
            data.doubleBonds.forEach(bond => {
                const pos1 = data.positions[bond[0]];
                const pos2 = data.positions[bond[1]];
                const bondLine1 = createBond(pos1, pos2, true, 0.15);
                const bondLine2 = createBond(pos1, pos2, true, -0.15);
                molecule.add(bondLine1);
                molecule.add(bondLine2);
            });
        }
    }

    // Create lone pairs
    if (showLonePairs && data.lonePairs) {
        data.lonePairs.forEach(lonePair => {
            const atomIndex = lonePair[0];
            const pos = data.positions[atomIndex];
            const lonePairPos = lonePair[1];
            const electron1 = createElectron(
                pos[0] + lonePairPos[0], 
                pos[1] + lonePairPos[1], 
                pos[2] + lonePairPos[2]
            );
            const electron2 = createElectron(
                pos[0] - lonePairPos[0], 
                pos[1] - lonePairPos[1], 
                pos[2] - lonePairPos[2]
            );
            molecule.add(electron1);
            molecule.add(electron2);
        });
    }

    scene.add(molecule);

    // Update info panel
    updateMoleculeInfo(data);

    // Update active button - find matching button by text content
    document.querySelectorAll('.mol-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find and activate the correct button
    const buttons = document.querySelectorAll('.mol-btn');
    buttons.forEach(btn => {
        const text = btn.textContent.trim();
        let matches = false;
        
        if (moleculeType === 'CH4' && text.includes('CH₄')) matches = true;
        else if (moleculeType === 'H2O' && text.includes('H₂O')) matches = true;
        else if (moleculeType === 'NH3' && text.includes('NH₃')) matches = true;
        else if (moleculeType === 'CO2' && text.includes('CO₂')) matches = true;
        else if (moleculeType === 'BF3' && text.includes('BF₃')) matches = true;
        else if (moleculeType === 'PCl5' && text.includes('PCl₅')) matches = true;
        else if (moleculeType === 'SF6' && text.includes('SF₆')) matches = true;
        
        if (matches) {
            btn.classList.add('active');
        }
    });
}

function createAtom(type, x, y, z, colors) {
    const radius = type === 'C' || type === 'N' || type === 'O' || type === 'B' || type === 'P' || type === 'S' ? 0.4 : 0.25;
    const color = colors[type] || 0xFFFFFF;
    
    const geometry = new THREE.SphereGeometry(radius, 32, 32);
    const material = new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.3,
        roughness: 0.4
    });
    const sphere = new THREE.Mesh(geometry, material);
    
    sphere.position.set(x, y, z);
    sphere.castShadow = true;
    sphere.receiveShadow = true;

    // Add label
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.font = 'bold 40px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(type, 32, 32);

    const texture = new THREE.CanvasTexture(canvas);
    const labelGeometry = new THREE.PlaneGeometry(0.8, 0.8);
    const labelMaterial = new THREE.MeshBasicMaterial({ 
        map: texture,
        transparent: true
    });
    const label = new THREE.Mesh(labelGeometry, labelMaterial);
    label.position.z = 0.5;
    sphere.add(label);

    return sphere;
}

function createBond(pos1, pos2, offset = false, offsetAmount = 0) {
    const length = Math.sqrt(
        Math.pow(pos2[0] - pos1[0], 2) +
        Math.pow(pos2[1] - pos1[1], 2) +
        Math.pow(pos2[2] - pos1[2], 2)
    );

    const geometry = new THREE.CylinderGeometry(0.08, 0.08, length, 8);
    const material = new THREE.MeshStandardMaterial({
        color: 0x999999,
        metalness: 0.5,
        roughness: 0.5
    });
    const cylinder = new THREE.Mesh(geometry, material);

    const midpoint = [
        (pos1[0] + pos2[0]) / 2,
        (pos1[1] + pos2[1]) / 2,
        (pos1[2] + pos2[2]) / 2
    ];
    cylinder.position.set(midpoint[0], midpoint[1], midpoint[2]);

    // Rotation
    const direction = [
        pos2[0] - pos1[0],
        pos2[1] - pos1[1],
        pos2[2] - pos1[2]
    ];
    const axis = new THREE.Vector3(0, 1, 0);
    const targetAxis = new THREE.Vector3(direction[0], direction[1], direction[2]).normalize();
    const quaternion = new THREE.Quaternion();
    quaternion.setFromUnitVectors(axis, targetAxis);
    cylinder.quaternion.copy(quaternion);

    if (offset) {
        // Apply offset for double bonds
        const perpendicular = new THREE.Vector3(-direction[1], direction[0], 0).normalize();
        cylinder.position.x += perpendicular.x * offsetAmount;
        cylinder.position.y += perpendicular.y * offsetAmount;
        cylinder.position.z += perpendicular.z * offsetAmount;
    }

    cylinder.castShadow = true;
    cylinder.receiveShadow = true;

    return cylinder;
}

function createElectron(x, y, z) {
    const geometry = new THREE.SphereGeometry(0.1, 16, 16);
    const material = new THREE.MeshStandardMaterial({
        color: 0xFF6B6B,
        emissive: 0xFF6B6B,
        metalness: 0.8,
        roughness: 0.2
    });
    const electron = new THREE.Mesh(geometry, material);
    electron.position.set(x, y, z);
    electron.castShadow = true;
    electron.receiveShadow = true;
    return electron;
}

function updateMoleculeInfo(data) {
    document.getElementById('mol-name').textContent = data.name;
    document.getElementById('mol-geometry').textContent = data.geometry;
    document.getElementById('mol-angle').textContent = data.angle;
    document.getElementById('mol-pairs').textContent = data.pairs;
    document.getElementById('mol-polarity').textContent = data.polarity;
    document.getElementById('mol-description').textContent = data.description;
}

// Control functions
function toggleBonds() {
    showBonds = document.getElementById('show-bonds').checked;
    const activeBtn = document.querySelector('.mol-btn.active');
    if (activeBtn) {
        const moleculeType = activeBtn.textContent.split('\n')[0].trim();
        // Find the correct molecule type
        for (let type in moleculeData) {
            if (moleculeData[type].name.includes(moleculeType)) {
                loadMolecule(type);
                break;
            }
        }
    }
}

function toggleLonePairs() {
    showLonePairs = document.getElementById('show-lone-pairs').checked;
    const activeBtn = document.querySelector('.mol-btn.active');
    if (activeBtn) {
        const moleculeType = activeBtn.textContent.split('\n')[0].trim();
        for (let type in moleculeData) {
            if (moleculeData[type].name.includes(moleculeType)) {
                loadMolecule(type);
                break;
            }
        }
    }
}

function toggleAutoRotate() {
    autoRotate = document.getElementById('auto-rotate').checked;
}

// ====== FUNGSI LATIHAN SOAL ======
function submitAnswer(questionNumber) {
    if (questionNumber === 1 || questionNumber === 3 || questionNumber === 5) {
        alert('✓ Jawaban Anda telah disimpan!\n\nTips: Diskusikan dengan teman sekelas Anda untuk membandingkan jawaban dan memperdalam pemahaman.');
    } else if (questionNumber === 4) {
        alert('✓ Jawaban Anda telah disimpan!\n\nTips: Pasangan mandiri memberikan tolakan lebih kuat, sehingga sudut ikatan menjadi lebih kecil.');
    }
}

function submitMultipleChoice(questionName) {
    const selected = document.querySelector(`input[name="${questionName}"]:checked`);
    if (!selected) {
        alert('⚠️ Silakan pilih salah satu jawaban!');
        return;
    }

    if (questionName === 'q2' && selected.value === 'b') {
        alert('✓ Benar! CO₂ memiliki bentuk linear (180°) karena hanya memiliki 2 pasangan ikatan ganda dan 0 pasangan mandiri.');
    } else if (questionName === 'q2') {
        alert('✗ Jawaban kurang tepat. CO₂ memiliki bentuk linear (180°) karena hanya memiliki 2 pasangan ikatan ganda.');
    }
}

// ====== INISIALISASI ======
document.addEventListener('DOMContentLoaded', () => {
    console.log('\n==================== DOCUMENT READY ====================');
    console.log('Setting up molecule buttons...');
    
    // Setup molecule button event listeners immediately
    setupMoleculeButtons();
    
    // Check if simulasi page is active on load
    const simulasiPage = document.getElementById('page-simulasi-vsepr');
    if (simulasiPage && simulasiPage.classList.contains('active')) {
        console.log('Simulasi page is active on page load');
        setTimeout(() => {
            if (!scene) {
                console.log('Initializing Three.js...');
                initThreeJS();
            }
        }, 100);
    }

    // Setup observer for page changes
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                if (mutation.attributeName === 'class') {
                    if (page.classList.contains('active') && page.id === 'page-simulasi-vsepr') {
                        console.log('\n*** Simulasi page is now active ***');
                        setTimeout(() => {
                            if (!scene) {
                                console.log('Initializing Three.js on page navigation...');
                                initThreeJS();
                            } else {
                                console.log('Three.js already initialized, triggering resize...');
                                window.dispatchEvent(new Event('resize'));
                            }
                        }, 100);
                    }
                }
            });
        });
        observer.observe(page, { attributes: true, attributeFilter: ['class'] });
    });

    console.log('==================== SETUP COMPLETE ====================\n');
});

// Setup molecule button clicks
function setupMoleculeButtons() {
    const buttons = document.querySelectorAll('.mol-btn');
    console.log('Molecule buttons found:', buttons.length);
    
    if (buttons.length === 0) {
        console.warn('WARNING: No molecule buttons found!');
        return;
    }
    
    buttons.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('\n[Button Click]', index, ':', this.textContent.trim());
            
            // Initialize Three.js if not already done
            if (!scene) {
                console.log('[Button Click] Scene not initialized, initializing now...');
                initThreeJS();
            }
            
            const text = this.textContent.trim();
            let moleculeType = '';
            
            if (text.includes('CH₄')) moleculeType = 'CH4';
            else if (text.includes('H₂O')) moleculeType = 'H2O';
            else if (text.includes('NH₃')) moleculeType = 'NH3';
            else if (text.includes('CO₂')) moleculeType = 'CO2';
            else if (text.includes('BF₃')) moleculeType = 'BF3';
            else if (text.includes('PCl₅')) moleculeType = 'PCl5';
            else if (text.includes('SF₆')) moleculeType = 'SF6';

            if (moleculeType) {
                console.log('[Button Click] Loading:', moleculeType);
                loadMolecule(moleculeType);
            } else {
                console.warn('[Button Click] Could not determine molecule type');
            }
        });
    });
    
    console.log('✓ Molecule button listeners setup complete\n');
}
