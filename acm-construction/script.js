// Ensure Three.js and GSAP are loaded before this script runs
// The 'defer' attribute in the HTML script tag helps with this.

// --- Three.js Setup ---
const canvas = document.getElementById('three-canvas');
// Basic check if canvas exists
if (canvas) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const initialCameraZ = 5;
    const zoomedCameraZ = 6;
    camera.position.z = initialCameraZ;

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    // --- Particle System Setup ---
    const particleCount = 7000;
    const positions = new Float32Array(particleCount * 3);
    const particleGeometry = new THREE.BufferGeometry();
    const particleSpread = 10;
    const particleData = []; // Store extra data per particle

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        // Initial random position
        const x = (Math.random() - 0.5) * particleSpread * 2;
        const y = (Math.random() - 0.5) * particleSpread * 2;
        const z = (Math.random() - 0.5) * particleSpread * 1.5;
        positions[i3] = x;
        positions[i3 + 1] = y;
        positions[i3 + 2] = z;

        // Store data for unique animation behavior
        particleData.push({
            velocity: new THREE.Vector3(
                (Math.random() - 0.5) * 0.01, // Initial horizontal velocity
                Math.random() * 0.01 + 0.005, // Initial upward velocity (min speed)
                (Math.random() - 0.5) * 0.01  // Initial depth velocity
            ),
            xFactor: Math.random() * Math.PI * 2, // Factors for sine wave movement
            zFactor: Math.random() * Math.PI * 2,
            speedFactor: Math.random() * 0.5 + 0.5 // Vary speed slightly
        });
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Material for the particles (Dots)
    const particleMaterial = new THREE.PointsMaterial({
        color: 0x00a99d,       // Use accent color
        size: 0.06,            // Adjust size for dots
        sizeAttenuation: true, // Particles smaller further away
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending, // Glowing effect
        depthWrite: false       // Important for additive blending
    });

    // Create the points system
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // --- GSAP Camera Animation ---
    // Check if GSAP is loaded
    if (typeof gsap !== 'undefined') {
        gsap.to(camera.position, {
            z: zoomedCameraZ,
            duration: 12,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    } else {
        console.error("GSAP library not loaded.");
    }


    // --- Animation Loop ---
    const clock = new THREE.Clock();

    const animate = () => {
        requestAnimationFrame(animate); // Loop

        const elapsedTime = clock.getElapsedTime();
        const positionsAttribute = particles.geometry.attributes.position;
        const boundaryY = particleSpread; // Top/Bottom boundary

        // Animate Particles
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            const data = particleData[i];

            // Update Y position (upward drift)
            positionsAttribute.array[i3 + 1] += data.velocity.y * data.speedFactor;

            // Add horizontal and depth drift using sine waves for variety
            positionsAttribute.array[i3] += Math.sin(elapsedTime * 0.5 + data.xFactor) * 0.005 * data.speedFactor;
            positionsAttribute.array[i3 + 2] += Math.cos(elapsedTime * 0.5 + data.zFactor) * 0.005 * data.speedFactor;

            // Wrap particles around Y boundary
            if (positionsAttribute.array[i3 + 1] > boundaryY) {
                positionsAttribute.array[i3 + 1] = -boundaryY; // Reset to bottom
            }
        }
        positionsAttribute.needsUpdate = true; // Tell Three.js to update buffer

        // Render the scene
        renderer.render(scene, camera);
    };

    // --- Handle Window Resize ---
    const handleResize = () => {
        // Update camera aspect ratio
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();

        // Update renderer size
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', handleResize);

    // --- Start Animation ---
    // No need for window.onload because script is deferred
    animate();

} else {
    console.error("Canvas element with id 'three-canvas' not found.");
}

