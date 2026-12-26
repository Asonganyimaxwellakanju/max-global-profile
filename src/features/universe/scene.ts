import type { Body } from "./bodies";

interface Vector {
  x: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  scale: number;
  depth: number;
}

export interface SceneOptions {
  canvas: HTMLCanvasElement;
  bodies: Body[];
  /** Label elements by body id. The scene positions them every frame. */
  labels: Map<string, HTMLElement>;
}

export interface Scene {
  select: (id: string | null) => void;
  hover: (id: string | null) => void;
  setPaused: (paused: boolean) => void;
  zoomBy: (factor: number) => void;
  rotateBy: (dx: number, dy: number) => void;
  destroy: () => void;
}

const FOCAL = 1600;
const ORBIT_STEPS = 120;
/** Height of the site header, which sits over the scene */
const HEADER = 72;
const FOCUS_PITCH = 0.36;
const TAU = Math.PI * 2;
const WIDE_LAYOUT = "(min-width: 64rem)";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** A small 3D renderer: bodies move on a flat plane, seen by an orbiting camera. */
export function createScene({ canvas, bodies, labels }: SceneOptions): Scene {
  const context = canvas.getContext("2d")!;
  const byId = new Map(bodies.map((body) => [body.id, body]));
  const outerOrbit = Math.max(...bodies.filter((body) => !body.parent).map((body) => body.orbit));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const wide = window.matchMedia(WIDE_LAYOUT);

  // Phones have a taller scene, so look at the system from further above
  const overviewPitch = () => (wide.matches ? 0.62 : 0.95);

  let width = 0;
  let height = 0;
  let frame = 0;
  let previousTime = 0;
  let visible = true;

  let selected: string | null = null;
  let hovered: string | null = null;
  let paused = false;
  let zoom = 1;

  const clock = { planets: 0, moons: 0 };
  const camera = { x: 0, z: 0, yaw: 0.5, pitch: overviewPitch(), distance: 0 };
  const aim = { yaw: 0.5, pitch: overviewPitch() };

  const stars = Array.from({ length: 170 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 0.4 + Math.random() ** 3 * 1.3,
    alpha: 0.15 + Math.random() * 0.5,
    depth: 0.2 + Math.random() * 0.8,
  }));

  const positionOf = (body: Body): Vector => {
    const time = body.kind === "moon" ? clock.moons : clock.planets;
    const angle = body.angle + body.speed * time;
    const centre = body.parent ? positionOf(byId.get(body.parent)!) : { x: 0, z: 0 };
    return {
      x: centre.x + Math.cos(angle) * body.orbit,
      z: centre.z + Math.sin(angle) * body.orbit,
    };
  };

  const centre = () => ({
    x: width * (wide.matches ? 0.66 : 0.5),
    y: height * (wide.matches ? 0.53 : 0.55),
  });

  const project = ({ x, z }: Vector): Projected => {
    const dx = x - camera.x;
    const dz = z - camera.z;
    const across = dx * Math.cos(camera.yaw) - dz * Math.sin(camera.yaw);
    const away = dx * Math.sin(camera.yaw) + dz * Math.cos(camera.yaw);
    const depth = camera.distance + away * Math.cos(camera.pitch);
    const scale = depth > 1 ? FOCAL / depth : 0;
    const middle = centre();
    return {
      x: middle.x + across * scale,
      y: middle.y - away * Math.sin(camera.pitch) * scale,
      scale,
      depth,
    };
  };

  /** Where the text panel ends on wide layouts. Mirrors the `shell` padding. */
  const panelEdge = () => {
    if (!wide.matches) return 0;
    const padding = clamp(width * 0.04, 20, 64);
    return Math.max(0, (width - 1440) / 2) + padding + 400;
  };

  const radiusOf = (body: Body, point: Projected) => {
    if (body.kind === "star") {
      // Up close the star would fill the screen and bury everything else
      return Math.min(body.radius * point.scale, Math.min(width, height) * 0.14);
    }
    return Math.max(body.radius * point.scale, body.kind === "moon" ? 1.6 : 3);
  };

  /** Darkens the scene behind the panel and header so text stays readable. */
  const drawShade = () => {
    const top = context.createLinearGradient(0, 0, 0, HEADER * 1.7);
    top.addColorStop(0, "rgb(11 11 11 / 0.94)");
    top.addColorStop(0.55, "rgb(11 11 11 / 0.85)");
    top.addColorStop(1, "rgb(11 11 11 / 0)");
    context.fillStyle = top;
    context.fillRect(0, 0, width, HEADER * 1.7);

    const edge = panelEdge();
    if (!edge) return;
    const side = context.createLinearGradient(0, 0, edge + 90, 0);
    side.addColorStop(0, "rgb(11 11 11 / 0.95)");
    side.addColorStop(0.74, "rgb(11 11 11 / 0.9)");
    side.addColorStop(1, "rgb(11 11 11 / 0)");
    context.fillStyle = side;
    context.fillRect(0, 0, edge + 90, height);
  };

  /** How far back the camera sits for the current selection. */
  const wantedDistance = () => {
    const half = Math.min(width * (wide.matches ? 0.31 : 0.45), height * (wide.matches ? 0.62 : 0.8));
    const body = selected ? byId.get(selected) : undefined;
    const reach = !body ? outerOrbit : body.kind === "star" ? 95 : body.kind === "planet" ? 52 : 34;
    return (FOCAL * reach) / half / zoom;
  };

  const step = (seconds: number, instant: boolean) => {
    if (!paused && !instant) {
      // Hold the system still while visiting, so the destination stays put
      if (!selected || byId.get(selected)?.kind === "star") clock.planets += seconds;
      if (!selected || byId.get(selected)?.kind !== "moon") clock.moons += seconds;
    }
    const body = selected ? byId.get(selected) : undefined;
    const target = body ? positionOf(body) : { x: 0, z: 0 };
    const ease = instant ? 1 : 1 - Math.exp(-seconds * 3.2);
    camera.x += (target.x - camera.x) * ease;
    camera.z += (target.z - camera.z) * ease;
    camera.yaw += (aim.yaw - camera.yaw) * ease;
    camera.pitch += (aim.pitch - camera.pitch) * ease;
    const distance = wantedDistance();
    camera.distance = camera.distance ? camera.distance + (distance - camera.distance) * ease : distance;
  };

  const drawStars = () => {
    context.fillStyle = "#f5f1e8";
    for (const star of stars) {
      // Drift with the camera, further stars less
      const x = (((star.x - (camera.yaw / TAU) * star.depth) % 1) + 1) % 1;
      context.globalAlpha = star.alpha;
      context.fillRect(x * width, star.y * height, star.size, star.size);
    }
    context.globalAlpha = 1;
  };

  const drawOrbit = (body: Body, bright: boolean) => {
    const middle = body.parent ? positionOf(byId.get(body.parent)!) : { x: 0, z: 0 };
    context.strokeStyle = "#d4af37";
    context.lineWidth = bright ? 1.4 : 1;
    let previous: Projected | null = null;
    for (let index = 0; index <= ORBIT_STEPS; index++) {
      const angle = (index / ORBIT_STEPS) * TAU;
      const point = project({
        x: middle.x + Math.cos(angle) * body.orbit,
        z: middle.z + Math.sin(angle) * body.orbit,
      });
      const near = camera.distance * 0.15;
      if (previous && previous.depth > near && point.depth > near) {
        // The far side of an orbit fades
        const fade = clamp(1.35 - point.depth / camera.distance / 1.5, 0.2, 1);
        context.globalAlpha = (bright ? 0.85 : 0.3) * fade;
        context.beginPath();
        context.moveTo(previous.x, previous.y);
        context.lineTo(point.x, point.y);
        context.stroke();
      }
      previous = point;
    }
    context.globalAlpha = 1;
  };

  const drawLinks = (id: string) => {
    const from = byId.get(id);
    if (!from) return;
    const ids = new Set(from.links);
    for (const body of bodies) if (body.links.includes(id)) ids.add(body.id);
    const start = project(positionOf(from));
    context.strokeStyle = "#f5d77a";
    context.lineWidth = 1.2;
    context.setLineDash([3, 6]);
    context.globalAlpha = 0.8;
    for (const linked of ids) {
      const end = project(positionOf(byId.get(linked)!));
      if (end.depth <= camera.distance * 0.15) continue;
      context.beginPath();
      context.moveTo(start.x, start.y);
      context.lineTo(end.x, end.y);
      context.stroke();
    }
    context.setLineDash([]);
    context.globalAlpha = 1;
  };

  const drawBody = (body: Body, point: Projected, sun: Projected) => {
    const radius = radiusOf(body, point);
    if (body.kind === "star") {
      const halo = context.createRadialGradient(point.x, point.y, radius * 0.9, point.x, point.y, radius * 2.1);
      halo.addColorStop(0, "rgb(212 175 55 / 0.28)");
      halo.addColorStop(1, "rgb(212 175 55 / 0)");
      context.fillStyle = halo;
      context.beginPath();
      context.arc(point.x, point.y, radius * 2.1, 0, TAU);
      context.fill();
      context.fillStyle = body.color;
      context.beginPath();
      context.arc(point.x, point.y, radius, 0, TAU);
      context.fill();
      return;
    }

    const drawRing = (from: number, to: number) => {
      context.strokeStyle = body.color;
      context.globalAlpha = 0.75;
      context.lineWidth = Math.max(1, radius * 0.16);
      context.beginPath();
      context.ellipse(point.x, point.y, radius * 1.8, radius * 1.8 * Math.sin(camera.pitch), 0, from, to);
      context.stroke();
      context.globalAlpha = 1;
    };

    if (body.ring) drawRing(Math.PI, TAU);
    // Lit from the side that faces the star
    const angle = Math.atan2(sun.y - point.y, sun.x - point.x);
    const lightX = point.x + Math.cos(angle) * radius * 0.55;
    const lightY = point.y + Math.sin(angle) * radius * 0.55;
    const shade = context.createRadialGradient(lightX, lightY, radius * 0.1, lightX, lightY, radius * 1.65);
    shade.addColorStop(0, body.color);
    shade.addColorStop(0.45, body.color);
    shade.addColorStop(1, "#15130d");
    context.fillStyle = shade;
    context.beginPath();
    context.arc(point.x, point.y, radius, 0, TAU);
    context.fill();
    if (body.ring) drawRing(0, Math.PI);

    if (body.id === selected || body.id === hovered) {
      context.strokeStyle = "#f5d77a";
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(point.x, point.y, radius + 7, 0, TAU);
      context.stroke();
    }
  };

  /** Moves the labels, hiding any whose text would sit on top of another. */
  const placeLabels = (points: Map<string, Projected>) => {
    const placed: Array<{ left: number; right: number; y: number }> = [];
    const discs = bodies
      .filter((body) => points.get(body.id)!.depth > camera.distance * 0.45)
      .map((body) => {
        const point = points.get(body.id)!;
        return { id: body.id, x: point.x, y: point.y, radius: radiusOf(body, point) };
      });
    const focus = selected ? byId.get(selected) : undefined;
    const system = focus?.parent ?? focus?.id;
    const importance = (body: Body) =>
      body.id === selected || body.id === hovered ? 3 : body.kind === "star" ? 2 : body.kind === "planet" ? 1 : 0;
    const ordered = [...bodies].sort(
      (a, b) =>
        importance(b) - importance(a) || points.get(a.id)!.depth - points.get(b.id)!.depth,
    );

    for (const body of ordered) {
      const element = labels.get(body.id);
      if (!element) continue;
      const point = points.get(body.id)!;
      const radius = radiusOf(body, point);
      const inView =
        point.depth > camera.distance * 0.45 &&
        point.x > panelEdge() && point.x < width && point.y > HEADER + 12 && point.y < height;
      const reachable =
        inView && (body.kind !== "moon" || body.parent === system || body.id === hovered);
      element.style.visibility = reachable ? "visible" : "hidden";
      if (!reachable) continue;

      element.style.transform = `translate(${point.x}px, ${point.y}px)`;
      element.style.setProperty("--reach", `${Math.max(22, radius)}px`);
      element.style.setProperty("--edge", `${radius}px`);
      element.style.zIndex = String(Math.round(10_000 - point.depth));

      const textWidth = body.label.length * 7.6;
      const left = point.x + radius + 9;
      const right = left + textWidth;
      const clash =
        right > width - 6 ||
        discs.some(
          (disc) =>
            disc.id !== body.id &&
            Math.abs(disc.y - point.y) < disc.radius + 8 &&
            left < disc.x + disc.radius &&
            right > disc.x - disc.radius,
        ) ||
        placed.some((box) => Math.abs(box.y - point.y) < 20 && left < box.right + 8 && right > box.left - 8);
      element.dataset.quiet = String(body.id === selected || (clash && body.id !== hovered));
      if (!clash && body.id !== selected) placed.push({ left, right, y: point.y });
    }
  };

  const render = () => {
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);
    drawStars();

    const focus = selected ? byId.get(selected) : undefined;
    for (const body of bodies) {
      if (body.kind === "planet") drawOrbit(body, body.id === hovered);
      else if (body.kind === "moon" && focus && body.parent === (focus.parent ?? focus.id)) {
        drawOrbit(body, body.id === hovered || body.id === selected);
      }
    }
    const linked = hovered ?? selected;
    if (linked) drawLinks(linked);

    const points = new Map(bodies.map((body) => [body.id, project(positionOf(body))]));
    const sun = points.get(bodies[0].id)!;
    [...bodies]
      .sort((a, b) => points.get(b.id)!.depth - points.get(a.id)!.depth)
      .forEach((body) => {
        const point = points.get(body.id)!;
        // Skip what the camera has flown past, so nothing blocks the view
        if (point.depth > camera.distance * 0.45) drawBody(body, point, sun);
      });
    drawShade();
    placeLabels(points);
  };

  const tick = (time: number) => {
    const seconds = Math.min(0.05, (time - previousTime) / 1000);
    previousTime = time;
    step(seconds, false);
    render();
    frame = requestAnimationFrame(tick);
  };

  /** Restarts the loop, or draws a single settled frame when motion is reduced. */
  const refresh = () => {
    cancelAnimationFrame(frame);
    if (reducedMotion.matches) {
      step(0, true);
      render();
    } else if (visible && !document.hidden) {
      previousTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    render();
    refresh();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  visibilityObserver.observe(canvas);
  document.addEventListener("visibilitychange", refresh);
  reducedMotion.addEventListener("change", refresh);

  return {
    select(id) {
      selected = id;
      zoom = 1;
      const body = id ? byId.get(id) : undefined;
      aim.pitch = body && body.kind !== "star" ? FOCUS_PITCH : overviewPitch();
      if (body && body.kind !== "star") {
        // Approach from outside, with the star glowing behind and to one side
        const { x, z } = positionOf(byId.get(body.parent ?? body.id)!);
        const yaw = -Math.PI / 2 - Math.atan2(z, x) - 0.5;
        const turns = Math.round((camera.yaw - yaw) / TAU);
        aim.yaw = yaw + turns * TAU;
      }
      refresh();
    },
    hover(id) {
      if (hovered === id) return;
      hovered = id;
      if (reducedMotion.matches) refresh();
    },
    setPaused(value) {
      paused = value;
    },
    zoomBy(factor) {
      zoom = clamp(zoom * factor, 0.6, 3);
      refresh();
    },
    rotateBy(dx, dy) {
      aim.yaw -= dx * 0.006;
      aim.pitch = clamp(aim.pitch + dy * 0.005, 0.12, 1.45);
      if (reducedMotion.matches) refresh();
    },
    destroy() {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", refresh);
      reducedMotion.removeEventListener("change", refresh);
    },
  };
}
