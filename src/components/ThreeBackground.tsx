import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Sizing handling to ensure perfect render area
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Escena y Cámara con perspectiva y profundidad
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, width / height, 1, 2000);
    // Position camera to capture the majestic rotating swirl and trailing ribbon perfectly
    camera.position.set(0, 50, 480);
    camera.lookAt(0, 20, 0);

    // 2. Renderizador WebGL de alta precisión con soporte alfa
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Crear texturas suaves para los puntos y destellos directamente
    const createGlowTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.9)');
        gradient.addColorStop(0.5, 'rgba(240, 175, 255, 0.45)'); // Magenta/purple soft perimeter
        gradient.addColorStop(0.8, 'rgba(100, 210, 255, 0.15)'); // Cyan peripheral glow
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 32, 32);
      }
      const text = new THREE.CanvasTexture(canvas);
      text.needsUpdate = true;
      return text;
    };

    const particleTexture = createGlowTexture();

    // 4. Parámetros del Enjambre de Galaxia Multicapa (Purple and Blue-Orange Swirls)
    const particleCount = 15000;
    const geometry = new THREE.BufferGeometry();

    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scaleFactor = new Float32Array(particleCount);
    
    const velocities: { speed: number; phase: number; radius: number; armOffset: number; radialOffset: number }[] = [];

    // Colores de la paleta solicitada (Púrpuras, Azules profundos, Ámbares y Dorados)
    const colorAmber = new THREE.Color('#f59e0b'); // gold/orange
    const colorOrange = new THREE.Color('#ea580c'); // orange
    const colorPurple = new THREE.Color('#a855f7'); // celestial purple
    const colorCyan = new THREE.Color('#06b6d4'); // electric cyan
    const colorBlue = new THREE.Color('#3b82f6'); // cobalt blue

    for (let i = 0; i < particleCount; i++) {
      // Formamos un diseño de espiral de 3 brazos con gran profundidad
      const armNum = i % 3;
      const r = Math.random() * 420 + 8; // Distancia radial al centro
      
      const angleOffset = armNum * ((Math.PI * 2) / 3);
      const spiralTwist = r * 0.013; // Modificador de rotación
      const theta = spiralTwist + angleOffset;

      // Dispersión tridimensional para mayor volumen
      const dispersion = 14 + (r * 0.11);
      const randX = (Math.random() - 0.5) * dispersion;
      const randY = (Math.random() - 0.5) * dispersion * 0.5; // Disco galáctico algo plano
      const randZ = (Math.random() - 0.5) * dispersion;

      const posX = Math.cos(theta) * r + randX;
      const posY = randY;
      const posZ = Math.sin(theta) * r + randZ;

      positions[i * 3] = posX;
      positions[i * 3 + 1] = posY;
      positions[i * 3 + 2] = posZ;

      // Asignar colores: Núcleo ardiente de Ámbar/Naranja, centro Púrpura, brazos exteriores Cían/Azul
      const ratio = r / 428;
      let finalColor = new THREE.Color();

      if (ratio < 0.25) {
        // En el núcleo ardiente (Naranja y Ámbar intenso)
        const t = ratio / 0.25;
        finalColor.copy(colorAmber).lerp(colorOrange, t);
      } else if (ratio < 0.6) {
        // Zona media (Transición de Ámbar/Naranja a Púrpura místico)
        const t = (ratio - 0.25) / (0.6 - 0.25);
        finalColor.copy(colorOrange).lerp(colorPurple, t);
      } else {
        // Zona externa y brazos (Mezcla de Púrpura, Cían y Azul eléctrico)
        const t = (ratio - 0.6) / (1 - 0.6);
        finalColor.copy(colorPurple).lerp(colorCyan, t).lerp(colorBlue, t * 0.6);
      }

      // Variación cromática orgánica
      finalColor.r = Math.max(0, Math.min(1, finalColor.r + (Math.random() - 0.5) * 0.12));
      finalColor.g = Math.max(0, Math.min(1, finalColor.g + (Math.random() - 0.5) * 0.12));
      finalColor.b = Math.max(0, Math.min(1, finalColor.b + (Math.random() - 0.5) * 0.12));

      colors[i * 3] = finalColor.r;
      colors[i * 3 + 1] = finalColor.g;
      colors[i * 3 + 2] = finalColor.b;

      scaleFactor[i] = 0.5 + Math.random() * 2.5;

      velocities.push({
        speed: (0.012 / (1.0 + r * 0.005)) + 0.001,
        phase: Math.random() * Math.PI * 2,
        radius: r,
        armOffset: angleOffset,
        radialOffset: Math.random() * Math.PI
      });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pointsMaterial = new THREE.PointsMaterial({
      size: 4.5,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, pointsMaterial);
    scene.add(points);

    // 5. IMPLEMENTACIÓN DE LA MEMORABLE LÍNEA DE HELIO / CORRIENTE DE LUZ (Interactive Ribbon)
    // Usaremos un número de puntos para el rastro y actualizaremos dinámicamente con física
    const trailLength = 80;
    const trailPoints: THREE.Vector3[] = [];

    // Sembrar la línea inicial con un majestuoso barrido en órbita elíptica (como la firma visual de image_9.png)
    for (let i = 0; i < trailLength; i++) {
      const progress = i / trailLength;
      // Una curva ovalada que atraviesa el lienzo diagonalmente
      const angle = progress * Math.PI * 1.5 - (Math.PI * 0.35); 
      const radiusX = 380 - progress * 150;
      const radiusY = 160 - progress * 60;
      
      trailPoints.push(new THREE.Vector3(
        Math.cos(angle) * radiusX,
        Math.sin(angle) * radiusY + 80,
        155 - progress * 100
      ));
    }

    // Geometría y materiales de la línea de rastro (Dual core para simular brillo incandescente)
    const lineCoreGeometry = new THREE.BufferGeometry();
    const lineGlowGeometry = new THREE.BufferGeometry();
    
    const linePositions = new Float32Array(trailLength * 3);
    const lineColorsCore = new Float32Array(trailLength * 3);
    const lineColorsGlow = new Float32Array(trailLength * 3);

    // Generar gradientes para el rastro de luz
    // Core = Blanco brillante a Cían eléctrico; Glow = Violeta/Púrpura caliente
    for (let i = 0; i < trailLength; i++) {
      const progress = i / trailLength;
      const val = 1.0 - progress; // Más brillante en el cursor, se disuelve hacia la cola

      // Core: Blanco/Cían
      lineColorsCore[i * 3] = val;
      lineColorsCore[i * 3 + 1] = val * 0.95 + 0.05;
      lineColorsCore[i * 3 + 2] = val * 0.9 + 0.1;

      // Glow: Violeta/Cían
      const colorGlow = new THREE.Color().copy(colorPurple).lerp(colorCyan, progress);
      lineColorsGlow[i * 3] = colorGlow.r * val * 1.2;
      lineColorsGlow[i * 3 + 1] = colorGlow.g * val * 0.9;
      lineColorsGlow[i * 3 + 2] = colorGlow.b * val * 1.4;
    }

    lineCoreGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineCoreGeometry.setAttribute('color', new THREE.BufferAttribute(lineColorsCore, 3));

    lineGlowGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(trailLength * 3), 3));
    lineGlowGeometry.setAttribute('color', new THREE.BufferAttribute(lineColorsGlow, 3));

    // Materiales con renderizado aditivo
    const materialCore = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      linewidth: 3 // Depende de la GPU, simulamos grosor con el halo glow
    });

    const materialGlow = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    const lineCore = new THREE.Line(lineCoreGeometry, materialCore);
    const lineGlow = new THREE.Line(lineGlowGeometry, materialGlow);

    scene.add(lineCore);
    scene.add(lineGlow);

    // 6. Añadir estrellas/partículas esparcidas a lo largo de la línea para dar el efecto de "perlas brillantes"
    const trailStarsGeometry = new THREE.BufferGeometry();
    const trailStarsPositions = new Float32Array(trailLength * 3);
    const trailStarsColors = new Float32Array(trailLength * 3);
    
    for (let i = 0; i < trailLength; i++) {
      const progress = i / trailLength;
      const val = 1.0 - progress;
      const starColor = new THREE.Color().copy(colorCyan).lerp(colorPurple, progress);

      trailStarsColors[i * 3] = starColor.r * val;
      trailStarsColors[i * 3 + 1] = starColor.g * val;
      trailStarsColors[i * 3 + 2] = starColor.b * val;
    }

    trailStarsGeometry.setAttribute('position', new THREE.BufferAttribute(trailStarsPositions, 3));
    trailStarsGeometry.setAttribute('color', new THREE.BufferAttribute(trailStarsColors, 3));

    const trailStarsMaterial = new THREE.PointsMaterial({
      size: 6.5,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const trailStarsPoints = new THREE.Points(trailStarsGeometry, trailStarsMaterial);
    scene.add(trailStarsPoints);

    // 7. Cursor Tip Sparkle Flare (Un lucero o destello en la punta del mouse)
    const cursorSparkleGeometry = new THREE.BufferGeometry();
    const cursorSparklePos = new Float32Array(3);
    cursorSparkleGeometry.setAttribute('position', new THREE.BufferAttribute(cursorSparklePos, 3));

    const cursorSparkleMaterial = new THREE.PointsMaterial({
      size: 18,
      map: particleTexture,
      transparent: true,
      opacity: 1.0,
      color: 0xffffff,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const cursorSparkle = new THREE.Points(cursorSparkleGeometry, cursorSparkleMaterial);
    scene.add(cursorSparkle);

    // 8. Iluminación
    const ambientLight = new THREE.AmbientLight(0x0e0d16);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x06b6d4, 6, 550);
    // Position it slightly shifted to realign with the central galaxy core
    pointLight.position.set(0, 0, 50);
    scene.add(pointLight);

    // 9. Interacción dinámica de mouse
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0, moved: false };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = event.clientX - rect.left;
      const clientY = event.clientY - rect.top;
      
      mouse.targetX = (clientX / (rect.width || 1)) * 2 - 1;
      mouse.targetY = -(clientY / (rect.height || 1)) * 2 + 1;
      mouse.moved = true;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 10. Ciclo de animación del sistema completo
    let animationFrameId: number;
    const posAttribute = geometry.getAttribute('position') as THREE.BufferAttribute;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Suave amortiguación del valor del mouse (Lerp)
      mouse.x += (mouse.targetX - mouse.x) * 0.055;
      mouse.y += (mouse.targetY - mouse.y) * 0.055;

      // Inclinación lenta del enjambre galáctico completo
      points.rotation.x = 0.42 + mouse.y * 0.16;
      points.rotation.y += 0.0016 + (mouse.x * 0.0008); 
      points.rotation.z = mouse.x * 0.1;

      // Movimiento autónomo de la fuente de luz
      const time = Date.now() * 0.0006;
      pointLight.position.x = mouse.x * 140 + Math.sin(time) * 40;
      pointLight.position.y = mouse.y * 140 + Math.cos(time * 0.7) * 40;

      // ---- 10a. ANIMACIÓN DE LA GALAXIA ----
      const posArray = posAttribute.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const vel = velocities[i];
        if (!vel) continue;

        // Movimiento gravitacional orbital
        const pulse = Math.cos(time * 2.2 + vel.radialOffset) * (vel.radius * 0.013);
        const currentRadius = vel.radius + pulse;

        vel.phase += vel.speed;

        const armTwist = currentRadius * 0.013;
        const currentTheta = vel.phase + armTwist + vel.armOffset;

        // Atracción menor sobre las partículas basadas en el movimiento orbital del mouse
        const pullStrength = (1.0 / (1.0 + currentRadius * 0.004)) * 14.0;
        const targetX = Math.cos(currentTheta) * currentRadius + (mouse.x * pullStrength);
        const targetZ = Math.sin(currentTheta) * currentRadius + (mouse.y * pullStrength);

        posArray[i * 3] += (targetX - posArray[i * 3]) * 0.08;
        posArray[i * 3 + 2] += (targetZ - posArray[i * 3 + 2]) * 0.08;
        
        posArray[i * 3 + 1] = Math.sin(time + vel.radius * 0.04) * (8 + vel.radius * 0.038);
      }
      posAttribute.needsUpdate = true;


      // ---- 10b. FÍSICAS DE LA LÍNEA DE TRAIL (ROPE EN CASCADA) ----
      // Proyectamos el mouse de -1/1 a rango de coordenadas 3D para la cabeza del rastro
      const currentMouse3D = new THREE.Vector3(
        mouse.x * 340,
        mouse.y * 180 + 35, // Desplazamos un poco arriba para sentarse sobre los textos
        170 + mouse.y * 50 // Traer adelante para flotar sobre las secciones
      );

      // Si el mouse no se ha movido todavía, mantenemos una oscilación suave en el centro para dar vida
      if (!mouse.moved) {
        currentMouse3D.x += Math.sin(time * 1.5) * 80;
        currentMouse3D.y += Math.cos(time * 0.9) * 45;
      }

      // La cabeza (índice 0) lerpea súper rápido hacia la punta del cursor
      trailPoints[0].lerp(currentMouse3D, 0.16);

      // Cada segmento subsiguiente sigue al anterior con física de delay progresivo
      for (let i = 1; i < trailLength; i++) {
        const prev = trailPoints[i - 1];
        // Coeficiente de elasticidad decreciente para dar un efecto de látigo/lazo
        const springFactor = 0.07 + (1.0 - (i / trailLength)) * 0.09;
        trailPoints[i].lerp(prev, springFactor);
      }

      // Actualizar atributos de geometría de línea y estrellas
      const corePositions = lineCoreGeometry.getAttribute('position').array as Float32Array;
      const glowPositions = lineGlowGeometry.getAttribute('position').array as Float32Array;
      const starPositions = trailStarsGeometry.getAttribute('position').array as Float32Array;

      for (let i = 0; i < trailLength; i++) {
        const pt = trailPoints[i];
        
        // Eje de posiciones
        corePositions[i * 3] = pt.x;
        corePositions[i * 3 + 1] = pt.y;
        corePositions[i * 3 + 2] = pt.z;

        // El rastro de halo externo (Glow) revolotea con turbulencia eléctrica
        const wiggle = Math.sin(time * 6.5 + i * 0.22) * 2.8;
        glowPositions[i * 3] = pt.x + wiggle;
        glowPositions[i * 3 + 1] = pt.y + wiggle;
        glowPositions[i * 3 + 2] = pt.z;

        // Las perlitas brillantes de órbita
        starPositions[i * 3] = pt.x;
        starPositions[i * 3 + 1] = pt.y;
        starPositions[i * 3 + 2] = pt.z;
      }

      lineCoreGeometry.getAttribute('position').needsUpdate = true;
      lineGlowGeometry.getAttribute('position').needsUpdate = true;
      trailStarsGeometry.getAttribute('position').needsUpdate = true;

      // Posicionar el lucero justo en la cabeza del cursor
      const sparkPosArray = cursorSparkleGeometry.getAttribute('position').array as Float32Array;
      sparkPosArray[0] = trailPoints[0].x;
      sparkPosArray[1] = trailPoints[0].y;
      sparkPosArray[2] = trailPoints[0].z;
      cursorSparkleGeometry.getAttribute('position').needsUpdate = true;

      // Animar pulsaciones del destello del cursor
      cursorSparkleMaterial.size = 18 + Math.sin(time * 12.0) * 4.5;

      renderer.render(scene, camera);
    };

    animate();

    // 11. Redimensionamiento adaptativo
    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Limpieza de todos los recursos WebGL al desmontar
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      pointsMaterial.dispose();
      lineCoreGeometry.dispose();
      lineGlowGeometry.dispose();
      materialCore.dispose();
      materialGlow.dispose();
      trailStarsGeometry.dispose();
      trailStarsMaterial.dispose();
      cursorSparkleGeometry.dispose();
      cursorSparkleMaterial.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <>
      {/* Sutil Grid Tecnológico en combinación exacta */}
      <div 
        className="absolute inset-0 -z-25 opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '44px 44px'
        }}
      />
      <div 
        ref={containerRef}
        id="canvas-3d-container"
        className="absolute inset-0 w-full h-full z-20 pointer-events-none overflow-hidden"
      />
    </>
  );
}
