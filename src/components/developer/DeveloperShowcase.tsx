import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import "./developer-showcase.css";

const MODELS = [
  {
    id: "stack",
    number: "01",
    name: "The Stack",
    eyebrow: "Build foundations",
    description:
      "A modular architecture in motion. Each layer represents a clean, scalable part of a business website.",
    detail: "Composable systems · Responsive by default",
  },
  {
    id: "orbit",
    number: "02",
    name: "API Orbit",
    eyebrow: "Connected by design",
    description:
      "A living network of services, data, and integrations. Built for the invisible connections that make products work.",
    detail: "Reliable integrations · Thoughtful data flow",
  },
  {
    id: "interface",
    number: "03",
    name: "Interface Core",
    eyebrow: "Ideas into interfaces",
    description:
      "A dimensional design system. Interface pieces come together into a clear, expressive digital experience.",
    detail: "Interface systems · Purposeful interaction",
  },
] as const;

type ModelId = (typeof MODELS)[number]["id"];

function material(
  color: THREE.ColorRepresentation,
  options: THREE.MeshStandardMaterialParameters = {},
) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.34,
    metalness: 0.58,
    ...options,
  });
}

function addEdges(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  color = 0xe8c47e,
  opacity = 0.65,
) {
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
  );
  parent.add(edges);
  return edges;
}

function addBox(
  parent: THREE.Object3D,
  size: [number, number, number],
  position: [number, number, number],
  color: THREE.ColorRepresentation,
  edgeColor = 0xe8c47e,
) {
  const geometry = new THREE.BoxGeometry(...size);
  const mesh = new THREE.Mesh(geometry, material(color));
  mesh.position.set(...position);
  parent.add(mesh);
  const edges = addEdges(parent, geometry, edgeColor);
  edges.position.copy(mesh.position);
  return mesh;
}

function addLine(
  parent: THREE.Object3D,
  points: [number, number, number][],
  color = 0xe8c47e,
  opacity = 0.65,
) {
  const geometry = new THREE.BufferGeometry().setFromPoints(
    points.map((point) => new THREE.Vector3(...point)),
  );
  const line = new THREE.Line(
    geometry,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
  );
  parent.add(line);
  return line;
}

function addLabel(
  parent: THREE.Object3D,
  text: string,
  position: [number, number, number],
  color = "#f7f3ea",
  scale: [number, number] = [1.25, 0.55],
) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 224;
  const context = canvas.getContext("2d");
  if (context) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "rgba(11, 13, 18, 0.88)";
    context.fillRect(12, 42, 488, 140);
    context.strokeStyle = color;
    context.lineWidth = 3;
    context.strokeRect(12, 42, 488, 140);
    context.fillStyle = color;
    context.font = "600 60px monospace";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(text, 256, 112);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true }),
  );
  sprite.position.set(...position);
  sprite.scale.set(scale[0], scale[1], 1);
  parent.add(sprite);
  return sprite;
}

function createStackModel() {
  const group = new THREE.Group();
  const colors = [0x24272e, 0x1b1e24, 0x2b2520, 0x171a20];
  for (let index = 0; index < 4; index += 1) {
    const y = (index - 1.5) * 0.66;
    addBox(group, [2.65, 0.5, 1.65], [0, y, 0], colors[index], index % 2 ? 0xd2a65e : 0xe8c47e);
    const lightGeometry = new THREE.SphereGeometry(0.065, 12, 12);
    const light = new THREE.Mesh(
      lightGeometry,
      new THREE.MeshBasicMaterial({ color: index % 2 ? 0xd2a65e : 0xe8c47e }),
    );
    light.position.set(-0.98, y, 0.86);
    group.add(light);
    addLine(group, [[-0.65, y, 0.85], [0.95, y, 0.85]], index % 2 ? 0xd2a65e : 0xe8c47e, 0.7);
  }
  addLine(group, [[-1.55, -1.35, -0.9], [-1.55, 1.35, -0.9]], 0xd2a65e, 0.9);
  addLine(group, [[1.55, -1.35, -0.9], [1.55, 1.35, -0.9]], 0xe8c47e, 0.9);
  addLabel(group, "</>", [0, 1.75, 0], "#e8c47e", [1.1, 0.48]);
  group.rotation.set(-0.18, 0.55, 0.04);
  return group;
}

function createOrbitModel() {
  const group = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.78, 1),
    material(0x2b2520, { emissive: 0x4a3218, emissiveIntensity: 0.45, metalness: 0.25 }),
  );
  group.add(core);
  const coreEdges = addEdges(group, core.geometry, 0xd2a65e, 0.9);
  coreEdges.position.copy(core.position);

  const ringSettings: Array<[number, number, number, number]> = [
    [1.55, 0.035, 0.2, 0.4],
    [1.9, 0.025, 1.1, -0.35],
    [2.2, 0.018, -0.65, 0.8],
  ];
  ringSettings.forEach(([radius, tube, x, y], index) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, tube, 10, 96),
      new THREE.MeshBasicMaterial({
        color: index === 1 ? 0xd2a65e : 0xe8c47e,
        transparent: true,
        opacity: 0.8,
      }),
    );
    ring.rotation.set(x, y, index * 0.4);
    group.add(ring);
  });

  const nodePositions: Array<[number, number, number]> = [
    [2.05, 0.25, 0.3],
    [-1.7, 0.75, 0.45],
    [0.4, -1.8, 0.25],
    [-0.65, 1.75, -0.35],
  ];
  nodePositions.forEach((position, index) => {
    const node = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.2, 0),
      material(index % 2 ? 0xd2a65e : 0xe8c47e, { emissive: index % 2 ? 0x4a3218 : 0x3a2b18, emissiveIntensity: 0.8 }),
    );
    node.position.set(...position);
    group.add(node);
    addLine(group, [[0, 0, 0], position], index % 2 ? 0xd2a65e : 0xe8c47e, 0.48);
  });
  addLabel(group, "{ API }", [0, 2.55, 0], "#d2a65e", [1.45, 0.62]);
  group.rotation.set(0.2, -0.35, -0.08);
  return group;
}

function createInterfaceModel() {
  const group = new THREE.Group();
  const cubeSize = 2.15;
  const cubeGeometry = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);
  const cube = new THREE.Mesh(
    cubeGeometry,
    material(0x171a20, { transparent: true, opacity: 0.92, metalness: 0.35 }),
  );
  group.add(cube);
  addEdges(group, cubeGeometry, 0xe8c47e, 0.85);

  const faceLabels: Array<[string, [number, number, number], [number, number, number]]> = [
    ["UI", [0, 0, 1.09], [0, 0, 0]],
    ["JS", [0, 0, -1.09], [0, Math.PI, 0]],
    ["</>", [1.09, 0, 0], [0, Math.PI / 2, 0]],
    ["#", [-1.09, 0, 0], [0, -Math.PI / 2, 0]],
  ];
  faceLabels.forEach(([text, position, rotation]) => {
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.45, 1.45),
      new THREE.MeshBasicMaterial({ color: 0x14171c, transparent: true, opacity: 0.9, side: THREE.DoubleSide }),
    );
    plane.position.set(...position);
    plane.rotation.set(...rotation);
    group.add(plane);
    addLabel(group, text, [position[0] * 1.03, position[1], position[2] * 1.03], text === "UI" ? "#d2a65e" : "#e8c47e", [0.9, 0.4]);
  });

  const panelPositions: Array<[number, number, number]> = [
    [-2.05, 0.85, 0.2],
    [2.0, -0.65, -0.1],
  ];
  panelPositions.forEach((position, index) => {
    addBox(group, [1.05, 0.68, 0.08], position, index ? 0x2b2520 : 0x1b1e24, index ? 0xd2a65e : 0xe8c47e);
    addLine(
      group,
      [
        [position[0] - 0.32, position[1] + 0.12, position[2] + 0.06],
        [position[0] + 0.32, position[1] + 0.12, position[2] + 0.06],
      ],
      index ? 0xd2a65e : 0xe8c47e,
      0.8,
    );
  });
  addLabel(group, "DESIGN / CODE", [0, 2.05, 0], "#f7f3ea", [1.8, 0.58]);
  group.rotation.set(-0.22, 0.65, 0.04);
  return group;
}

function createScene() {
  const scene = new THREE.Scene();
  const modelRoot = new THREE.Group();
  scene.add(modelRoot);

  const stack = createStackModel();
  const orbit = createOrbitModel();
  const interfaceModel = createInterfaceModel();
  const models: Record<ModelId, THREE.Group> = {
    stack,
    orbit,
    interface: interfaceModel,
  };
  Object.values(models).forEach((model) => {
    model.visible = false;
    modelRoot.add(model);
  });
  models.stack.visible = true;

  const grid = new THREE.GridHelper(12, 24, 0x6b5433, 0x24272e);
  grid.position.y = -2.25;
  const gridMaterial = grid.material as THREE.Material;
  gridMaterial.transparent = true;
  gridMaterial.opacity = 0.38;
  scene.add(grid);

  const particleCount = 90;
  const particlePositions = new Float32Array(particleCount * 3);
  for (let index = 0; index < particleCount; index += 1) {
    const angle = index * 2.39996;
    const radius = 3.2 + (index % 9) * 0.3;
    particlePositions[index * 3] = Math.cos(angle) * radius;
    particlePositions[index * 3 + 1] = ((index % 13) - 6) * 0.42;
    particlePositions[index * 3 + 2] = Math.sin(angle) * radius - 2;
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({ color: 0xe8c47e, size: 0.035, transparent: true, opacity: 0.7 }),
  );
  scene.add(particles);

  scene.add(new THREE.AmbientLight(0xd2a65e, 1.3));
  const keyLight = new THREE.DirectionalLight(0xe8c47e, 3.2);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);
  const warmLight = new THREE.PointLight(0xd2a65e, 22, 12);
  warmLight.position.set(-4, 1, 3);
  scene.add(warmLight);
  const fillLight = new THREE.PointLight(0xe8c47e, 18, 12);
  fillLight.position.set(4, -1, 2);
  scene.add(fillLight);

  return { scene, modelRoot, models, particles };
}

export function DeveloperShowcase() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const selectedRef = useRef<ModelId>("stack");
  const rotationTarget = useRef({ x: -0.18, y: 0.55 });
  const dragRef = useRef({ active: false, x: 0, y: 0 });
  const reduceMotion = useReducedMotion();
  const reduceMotionRef = useRef(reduceMotion);
  const [selected, setSelected] = useState<ModelId>("stack");
  const [webglFailed, setWebglFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const activeModel = MODELS.find((model) => model.id === selected) ?? MODELS[0];

  useEffect(() => {
    reduceMotionRef.current = Boolean(reduceMotion);
    if (reduceMotion) {
      rotationTarget.current = { x: -0.18, y: 0.55 };
    }
  }, [reduceMotion]);

  useEffect(() => {
    selectedRef.current = selected;
    rotationTarget.current = { x: -0.18, y: selected === "orbit" ? -0.35 : 0.55 };
  }, [selected]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      setWebglFailed(true);
      return;
    }

    const { scene, modelRoot, models, particles } = createScene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.35, 8.4);
    camera.lookAt(0, 0, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const width = Math.max(bounds.width, 1);
      const height = Math.max(bounds.height, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
    resizeObserver?.observe(canvas);
    window.addEventListener("resize", resize);

    let animationFrame = 0;
    let previousTime = performance.now();
    let hasReady = false;
    const animate = (time: number) => {
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      const active = models[selectedRef.current];
      Object.entries(models).forEach(([id, model]) => {
        model.visible = id === selectedRef.current;
      });
      if (!reduceMotionRef.current && !dragRef.current.active) {
        rotationTarget.current.y += delta * 0.16;
      }
      if (reduceMotionRef.current) {
        modelRoot.rotation.x = rotationTarget.current.x;
        modelRoot.rotation.y = rotationTarget.current.y;
      } else {
        modelRoot.rotation.x += (rotationTarget.current.x - modelRoot.rotation.x) * 0.08;
        modelRoot.rotation.y += (rotationTarget.current.y - modelRoot.rotation.y) * 0.08;
      }
      modelRoot.position.y = reduceMotionRef.current ? 0 : Math.sin(time * 0.001) * 0.08;
      active.rotation.z += delta * (reduceMotionRef.current ? 0 : 0.035);
      particles.rotation.y += delta * (reduceMotionRef.current ? 0 : 0.018);
      renderer.render(scene, camera);
      if (!hasReady) {
        hasReady = true;
        setReady(true);
      }
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.Line ||
          object instanceof THREE.LineSegments ||
          object instanceof THREE.Points ||
          object instanceof THREE.Sprite
        ) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((item) => {
            if (item instanceof THREE.SpriteMaterial && item.map) item.map.dispose();
            item.dispose();
          });
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { active: true, x: event.clientX, y: event.clientY };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const deltaX = event.clientX - dragRef.current.x;
    const deltaY = event.clientY - dragRef.current.y;
    dragRef.current.x = event.clientX;
    dragRef.current.y = event.clientY;
    rotationTarget.current.y += deltaX * 0.008;
    rotationTarget.current.x = THREE.MathUtils.clamp(
      rotationTarget.current.x + deltaY * 0.006,
      -1.1,
      1.1,
    );
  };

  const handlePointerEnd = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    dragRef.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLCanvasElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'ArrowLeft') rotationTarget.current.y -= 0.2;
    if (event.key === 'ArrowRight') rotationTarget.current.y += 0.2;
    if (event.key === 'ArrowUp') rotationTarget.current.x -= 0.15;
    if (event.key === 'ArrowDown') rotationTarget.current.x += 0.15;
  };

  return (
    <div className="developer-showcase" aria-labelledby="developer-showcase-title">
      <div className="developer-showcase__header">
        <div>
          <p className="developer-showcase__eyebrow">StackCraft build lab · Real-time 3D</p>
          <h3 id="developer-showcase-title">Made to be explored.</h3>
        </div>
        <p>
          Three original models. One developer’s eye. Drag the canvas or use the arrow keys to look closer.
        </p>
      </div>

      <div className="developer-showcase__stage">
        <div className="developer-showcase__viewport">
          <canvas
            ref={canvasRef}
            className="developer-showcase__canvas"
            aria-label={`${activeModel.name} interactive 3D model. Drag or use arrow keys to rotate.`}
            role="img"
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onKeyDown={handleKeyDown}
          />
          {!ready && !webglFailed ? <span className="developer-showcase__loading">Loading build lab…</span> : null}
          {webglFailed ? (
            <div className="developer-showcase__fallback">
              <span aria-hidden="true">{activeModel.number}</span>
              <strong>{activeModel.name}</strong>
              <p>3D preview is unavailable in this browser. The model details are still below.</p>
            </div>
          ) : null}
          <span className="developer-showcase__hint" aria-hidden="true">Drag to rotate · Arrow keys</span>
        </div>

        <div className="developer-showcase__details">
          <div className="developer-showcase__model-copy" aria-live="polite">
            <p className="developer-showcase__model-number">{activeModel.number} / 03</p>
            <p className="developer-showcase__model-eyebrow">{activeModel.eyebrow}</p>
            <h4>{activeModel.name}</h4>
            <p>{activeModel.description}</p>
            <p className="developer-showcase__model-detail">{activeModel.detail}</p>
          </div>
          <div className="developer-showcase__selectors" aria-label="Choose a 3D model">
            {MODELS.map((model) => (
              <button
                key={model.id}
                type="button"
                className={selected === model.id ? "is-active" : ""}
                aria-pressed={selected === model.id}
                onClick={() => setSelected(model.id)}
              >
                <span>{model.number}</span>
                {model.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeveloperShowcase;
