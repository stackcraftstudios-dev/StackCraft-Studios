import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import {
  HOLLOWMERE_ASSETS,
  SEAM_IMAGES,
} from "../../data/hollowmere";
import { STUDIO_CO_FOUNDERS, STUDIO_NAME, STUDIO_TEAM_SIZE } from "../../constants";
import { ProjectInquiryButton } from "../ProjectInquiry";
import { FallCanvas, ParticleCanvas } from "./CanvasEffects";
import { Bat, Ghost } from "./Sprites";
import "./hollowmere.css";

const fallStyle = (x: number, y: number, w: number, h: number): CSSProperties => ({
  left: `${x}%`,
  top: `${y}%`,
  width: `${w}%`,
  height: `${h}%`,
});

const pointStyle = (x: number, y: number, w: number, h?: number): CSSProperties => ({
  left: `${x}%`,
  top: `${y}%`,
  width: `${w}%`,
  ...(h === undefined ? { aspectRatio: "1" } : { height: `${h}%` }),
});

const WISP_BOX = { x: 20, y: 35, w: 60, h: 65 };
const FULL_BOX = { x: 0, y: 0, w: 100, h: 100 };
const SPRAY_BOX = { x: 20, y: 30, w: 20, h: 18 };
const BUBBLE_BOX = { x: 60, y: 8, w: 24, h: 28 };
const SHIMMER_BOX = { x: 34, y: 69, w: 10, h: 22 };

const HERO_GLOWS = [
  [4.8, 54.4, 4.6],
  [18.5, 50.6, 3.6],
  [17.5, 69.4, 3.8],
  [25.9, 38.3, 2.6],
  [31.6, 42, 2.4],
  [30.4, 63, 2.4],
  [80, 36.7, 3],
  [85, 45.3, 3],
  [93.8, 53, 4.6],
  [87.8, 73, 3.8],
  [74.5, 61, 2.6],
  [67.2, 64.8, 2.6],
] as const;

const STORY_COLD_GLOWS = [
  [20.3, 69.8, 7],
  [72.5, 19, 5],
  [80.4, 18.1, 4.4],
  [76, 41.6, 5.6],
  [85, 43.3, 4],
  [70.5, 68.5, 4.4],
  [77.3, 63.7, 4.4],
  [85.3, 66.3, 4],
] as const;

const RITES_WARM_GLOWS = [
  [12, 34],
  [37.5, 47.7],
  [32.3, 52.6],
  [11.7, 62.3],
  [39, 78.2],
] as const;

const FINALE_GLOWS = [
  [29.9, 76.7, 3.4],
  [32.9, 72.7, 2.4],
  [45.9, 72.7, 2.4],
  [48.3, 77.4, 3.6],
  [55.4, 81.8, 4],
  [58.1, 75.6, 3.2],
  [53.9, 72.2, 2.2],
  [62.5, 72.5, 2.2],
  [69.9, 80.9, 4],
  [74.9, 75.9, 3.2],
  [73, 72.3, 2.2],
  [79.1, 72.5, 2.2],
  [24.8, 72.1, 2.2],
  [7.8, 65.4, 5],
  [89.8, 76.9, 5],
] as const;

function Glow({
  x,
  y,
  width,
  height,
  cold = false,
  floor = false,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  cold?: boolean;
  floor?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`hm-glow ${cold ? "hm-cold" : ""} ${floor ? "hm-floor-glow" : ""}`}
      style={pointStyle(x, y, width, height)}
    />
  );
}

function Mist({ x, y, width, height }: { x: number; y: number; width: number; height: number }) {
  return <div aria-hidden="true" className="hm-mist" style={pointStyle(x, y, width, height)} />;
}

function MoonGlow({ x, y, width }: { x: number; y: number; width: number }) {
  return <div aria-hidden="true" className="hm-moonglow" style={pointStyle(x, y, width)} />;
}

function RevealLine({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`hm-reveal-line ${className}`}>
      <div className="hm-reveal-inner">{children}</div>
    </div>
  );
}

function CopyBlock({
  children,
  className = "",
  style,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  labelledBy: string;
}) {
  return (
    <div
      className={`hm-copy hm-reveal ${className}`}
      style={style}
      aria-labelledby={labelledBy}
    >
      {children}
    </div>
  );
}

function StudioButton({
  to,
  children,
  ghost = false,
  project = false,
}: {
  to: string;
  children: ReactNode;
  ghost?: boolean;
  project?: boolean;
}) {
  const className = `hm-btn ${ghost ? "hm-btn-ghost" : ""}`;
  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" />
    </>
  );

  if (project) {
    return <ProjectInquiryButton className={className}>{content}</ProjectInquiryButton>;
  }

  return (
    <Link to={to} className={className}>
      {content}
    </Link>
  );
}

function HeroCopy() {
  const letters = "STACKCRAFT".split("");
  return (
    <div className="hm-hero-copy">
      <div className="hm-hero-title-wrap">
        <div className="hm-hero-kicker-row">
          <p className="hm-hero-kicker">{STUDIO_NAME}</p>
          <span className="hm-hero-code" aria-hidden="true">{"<dev />"}</span>
        </div>
        <h1 id="hero-title" aria-label="StackCraft">
          <span>
            {letters.map((letter, index) => (
              <span
                className="hm-letter"
                key={`${letter}-${index}`}
                style={{ animationDelay: `${250 + index * 70}ms` }}
              >
                <span
                  className={`hm-letter-inner ${index >= letters.length - 5 ? "hm-letter-inner--accent" : ""}`}
                >
                  {letter}
                </span>
              </span>
            ))}
          </span>
        </h1>
      </div>
      <p className="hm-hero-subtitle">WEB DESIGN &amp; DEVELOPMENT</p>
      <div className="hm-hero-description">
        <p>
          A {STUDIO_TEAM_SIZE}-member studio led by co-founders {STUDIO_CO_FOUNDERS}.
          We turn ambitious ideas into clear, responsive websites.
        </p>
        <div className="hm-hero-actions">
          <StudioButton to="/contact" project>Start a project</StudioButton>
          <Link to="/about" className="hm-text-link">
            Explore our story <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
      <a href="#story" className="hm-scroll-cue" aria-label="Scroll to our story">
        <span>Descend</span>
        <ArrowDown aria-hidden="true" />
      </a>
    </div>
  );
}

function Seam({
  index,
  focus,
  fall,
}: {
  index: number;
  focus: number;
  fall?: { x: number; y: number; w: number; h: number; speed: number };
}) {
  return (
    <div
      aria-hidden="true"
      className="hm-seam"
      style={{ "--band-shift": `${-focus}%` } as CSSProperties}
    >
      <div className="hm-band">
        {fall ? (
          <FallCanvas
            body
            speed={fall.speed}
            className="hm-seam-fall"
            style={fallStyle(fall.x, fall.y, fall.w, fall.h)}
          />
        ) : null}
        <img
          src={SEAM_IMAGES[index]}
          alt=""
          draggable={false}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>
    </div>
  );
}

function CursorLantern() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    let previous = performance.now();
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      element.style.opacity = "1";
    };
    const animate = (now: number) => {
      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      const easing = reduceMotion ? 1 : 1 - Math.exp(-10 * delta);
      currentX += (targetX - currentX) * easing;
      currentY += (targetY - currentY) * easing;
      element.style.transform = `translate3d(${currentX - 260}px, ${currentY - 260}px, 0)`;
      frame = requestAnimationFrame(animate);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduceMotion]);

  return <div ref={ref} aria-hidden="true" className="hm-lamp" />;
}

export function HollowmereDescent() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reveals = root.querySelectorAll<HTMLElement>(".hm-reveal");
    reveals.forEach((element) => {
      element.querySelectorAll<HTMLElement>(".hm-reveal-inner").forEach((line, index) => {
        line.style.transitionDelay = `${index * 80}ms`;
      });
    });
    if (reduceMotion) {
      reveals.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0 },
    );
    reveals.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [reduceMotion]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const hero = root.querySelector<HTMLElement>(".hm-hero");
    const heroArt = root.querySelector<HTMLElement>(".hm-hero .hm-art");
    const heroCopy = root.querySelector<HTMLElement>(".hm-hero-copy");
    const heroTitle = root.querySelector<HTMLElement>("#hero-title");
    let current = window.scrollY;
    let previous = performance.now();
    let frame = 0;

    const animate = (now: number) => {
      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      const target = window.scrollY;
      const easing = reduceMotion ? 1 : 1 - Math.exp(-7.5 * delta);
      current += (target - current) * easing;
      if (Math.abs(target - current) < 0.05) current = target;
      const heroHeight = hero?.offsetHeight || 1;
      const progress = Math.min(Math.max(current / heroHeight, 0), 1);
      heroArt?.style.setProperty("--hm-parallax", `${current * 0.32}px`);
      heroCopy?.style.setProperty("--hm-copy-parallax", `${current * 0.55}px`);
      heroTitle?.style.setProperty("--lsx", `${progress * 0.18}em`);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion]);

  const sceneStyle = (image: string, focus: number): CSSProperties =>
    ({
      "--img": `url('${image}')`,
      "--focus": focus,
      "--focus-shift": `${-focus}%`,
    }) as CSSProperties;

  return (
    <div ref={rootRef} className="hm-descent">
      <CursorLantern />

      <section id="top" aria-labelledby="hero-title" className="hm-scene hm-hero" style={sceneStyle(HOLLOWMERE_ASSETS.hero, 50)}>
        <div className="hm-art" role="img" aria-label="Moonlit canyon of gothic houses with a castle on the moon and a pale ghost-light waterfall">
          <div className="hm-bg" />
          <MoonGlow x={50.2} y={25.6} width={21} />
          <FallCanvas speed={1} style={fallStyle(47.4, 51, 5.6, 22)} />
          <Mist x={50} y={73} width={22} height={9} />
          <FallCanvas speed={1.15} style={fallStyle(44, 80, 12.4, 34)} />
          {HERO_GLOWS.map(([x, y, width], index) => <Glow key={index} x={x} y={y} width={width} />)}
          <ParticleCanvas kind="wisp" count={70} box={WISP_BOX} />
          <Ghost name="ghost1" x={21} y={30} width={4.2} offset={0.1} />
          <Ghost name="ghost2" x={78} y={21} width={3.4} offset={0.35} />
          <Ghost name="ghost4" x={64} y={44} width={2.8} offset={0.6} />
          <Ghost name="ghost3" x={36} y={46} width={2.4} offset={0.8} />
          {[0, 1, 2, 3].map((bat) => <Bat key={bat} x={0} y={12 + bat * 6} width={1.6 + bat * 0.45} duration={9 + bat * 2} offset={bat * 0.23} amplitude={1 + bat * 0.6} />)}
        </div>
        <HeroCopy />
      </section>

      <Seam index={0} focus={48} fall={{ x: 44.8, y: 2, w: 10.4, h: 90, speed: 1 }} />

      <section id="story" aria-labelledby="story-title" className="hm-scene" style={sceneStyle(HOLLOWMERE_ASSETS.story, 48)}>
        <div className="hm-art" role="img" aria-label="Underground crypt laboratory with a glass tower of captured ghosts">
          <div className="hm-bg" />
          <FallCanvas speed={0.9} style={fallStyle(40.6, 0, 17.2, 90)} />
          <Mist x={49} y={84} width={34} height={14} />
          {STORY_COLD_GLOWS.map(([x, y, width], index) => <Glow key={index} x={x} y={y} width={width} cold />)}
          {[[7.6, 85, 4.4], [13.2, 87, 3.2], [92.2, 84, 3.6]].map(([x, y, width], index) => <Glow key={index} x={x} y={y} width={width} />)}
          <ParticleCanvas kind="mote" count={50} box={FULL_BOX} />
          <Ghost name="ghost4" x={30} y={22} width={2.6} offset={0.45} />
        </div>
        <CopyBlock labelledBy="story-title" className="hm-story-copy">
          <RevealLine><h2 id="story-title">Our Story</h2></RevealLine>
          <div className="hm-rule" />
          <RevealLine><p>{STUDIO_CO_FOUNDERS} founded StackCraft Studios with a simple conviction: design and development should move as one.</p></RevealLine>
          <RevealLine><p>Today, {STUDIO_TEAM_SIZE} people bring different strengths and one shared standard to every project—from the first sketch to the final line of code.</p></RevealLine>
          <RevealLine><StudioButton to="/about" ghost>Meet the co-founders</StudioButton></RevealLine>
        </CopyBlock>
      </section>

      <Seam index={1} focus={40} fall={{ x: 21.4, y: 22, w: 10.6, h: 74, speed: 1 }} />

      <section id="rites" aria-labelledby="rites-title" className="hm-scene" style={sceneStyle(HOLLOWMERE_ASSETS.rites, 40)}>
        <div className="hm-art" role="img" aria-label="Mill chamber with a giant wheel and a pale waterfall pouring onto it">
          <div className="hm-bg" />
          <FallCanvas speed={1.05} style={fallStyle(19.5, 0, 18, 38)} />
          <Mist x={31} y={33} width={22} height={10} />
          {RITES_WARM_GLOWS.map(([x, y], index) => <Glow key={index} x={x} y={y} width={4.2} />)}
          {[[64.5, 70.3], [88.5, 70.7]].map(([x, y], index) => <Glow key={index} x={x} y={y} width={9} cold />)}
          {[[61.4, 75], [72.6, 75.4], [91.5, 75.4]].map(([x, y], index) => <Glow key={index} x={x} y={y} width={2.4} />)}
          <ParticleCanvas kind="spray" count={60} box={SPRAY_BOX} />
        </div>
        <CopyBlock labelledBy="rites-title" className="hm-rites-copy">
          <RevealLine><h2 id="rites-title">Our Craft</h2></RevealLine>
          <div className="hm-rule" />
          <RevealLine><h3>Design with intent.</h3></RevealLine>
          <RevealLine><p>We shape clear identities and useful digital experiences, keeping the visual direction and the implementation connected.</p></RevealLine>
          <RevealLine><h3>Development that performs.</h3></RevealLine>
          <RevealLine><p>Responsive layouts, careful interactions, and accessible code come as standard—not as an afterthought.</p></RevealLine>
          <RevealLine><StudioButton to="/services" ghost>Explore our services</StudioButton></RevealLine>
        </CopyBlock>
      </section>

      <Seam index={2} focus={66} fall={{ x: 60.8, y: 46, w: 13.6, h: 50, speed: 1 }} />

      <section id="night" aria-labelledby="night-title" className="hm-scene" style={sceneStyle(HOLLOWMERE_ASSETS.night, 66)}>
        <div className="hm-art" role="img" aria-label="Cauldron foundry pouring molten potion through three glowing streams">
          <div className="hm-bg" />
          <FallCanvas speed={1} style={fallStyle(67.4, 0, 11.8, 37)} />
          {[[62.3, 0.55], [69.4, 0.6], [76.5, 0.5]].map(([x, speed], index) => <FallCanvas key={index} kind="lava" speed={speed} style={fallStyle(x, 66.5, 1.8, 25)} />)}
          <Glow x={70} y={93} width={26} height={8} floor />
          <Glow x={16.8} y={78.2} width={6} />
          <Glow x={27.8} y={85.3} width={4} />
          <Glow x={18} y={66.3} width={8} />
          <Glow x={73} y={33} width={14} cold />
          <ParticleCanvas kind="bubble" count={22} box={BUBBLE_BOX} />
        </div>
        <CopyBlock labelledBy="night-title" className="hm-night-copy">
          <RevealLine><h2 id="night-title">Plan Your Project</h2></RevealLine>
          <div className="hm-rule" />
          <RevealLine><h3>Start with a conversation.</h3></RevealLine>
          <RevealLine><p>Tell us what your business needs. We’ll discuss the audience, the goals, and the right next step—no complicated brief required.</p></RevealLine>
          <RevealLine><h3>Build toward launch.</h3></RevealLine>
          <RevealLine><p>From discovery and design to development and refinement, we keep every decision clear and every screen considered.</p></RevealLine>
          <RevealLine><StudioButton to="/contact" project>Start a project</StudioButton></RevealLine>
        </CopyBlock>
      </section>

      <Seam index={3} focus={45} />

      <section id="finale" aria-labelledby="finale-title" className="hm-scene hm-finale" style={sceneStyle(HOLLOWMERE_ASSETS.finale, 45)}>
        <div className="hm-art" role="img" aria-label="Cave mouth opening onto a moonlit lake of floating lanterns">
          <div className="hm-bg" />
          <MoonGlow x={39.1} y={56.6} width={19} />
          <ParticleCanvas kind="shimmer" count={90} box={SHIMMER_BOX} />
          {FINALE_GLOWS.map(([x, y, width], index) => <Glow key={index} x={x} y={y} width={width} />)}
          <Ghost name="ghost2" x={66} y={26} width={3} offset={0.25} />
          <Ghost name="ghost1" x={27} y={38} width={2.6} offset={0.7} />
          {[0, 1, 2].map((bat) => <Bat key={bat} x={0} y={28 + bat * 5} width={1.8 + bat * 0.5} duration={11 + bat * 2} offset={0.15 + bat * 0.27} amplitude={1.5 + bat * 0.5} />)}
        </div>
        <CopyBlock labelledBy="finale-title" className="hm-finale-copy">
          <RevealLine><h2 id="finale-title">Let’s make something together.</h2></RevealLine>
          <div className="hm-rule" />
          <RevealLine><p>Bring us the idea, the half-formed thought, or the website that needs a new direction. We’ll start there.</p></RevealLine>
          <RevealLine className="hm-finale-actions">
            <StudioButton to="/contact" project>Get in touch</StudioButton>
            <StudioButton to="/work" ghost>Explore our work</StudioButton>
          </RevealLine>
        </CopyBlock>
      </section>
    </div>
  );
}

export default HollowmereDescent;
