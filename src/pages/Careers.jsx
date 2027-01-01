
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Globe2,
  GraduationCap,
} from "lucide-react";

import JobApplicationForm from "../components/JobApplicationForm";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: Code2,
    number: "01",
    title: "Web & digital craft",
    description:
      "The studio’s services include responsive websites, custom development and digital experiences.",
  },
  {
    icon: Globe2,
    number: "02",
    title: "Brand & design",
    description:
      "Brand strategy, visual identity and user experience design are part of STACKFLORA’s creative practice.",
  },
  {
    icon: GraduationCap,
    number: "03",
    title: "Search & growth",
    description:
      "SEO and performance marketing connect the studio’s creative and technical work to audience discovery.",
  },
];

const opportunities = [
  "Web Developer",
  "React.js Developer",
  "UI/UX Designer",
  "Brand Designer",
  "SEO Specialist",
  "Performance Marketing Specialist",
  "Other related experience",
];

/* THREE.JS BACKGROUND */

function ThreeBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    let disposed = false;
    let scene;
    let camera;
    let renderer;
    let animationFrame;
    let resizeObserver;
    let geometry;
    let material;
    let particles;
    let lineGeometry;
    let lineMaterial;
    let lines;
    let resize;

    const initialize = async () => {
      const THREE = await import("three");
      if (disposed) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.z = 12;

      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      } catch {
        return;
      }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const count = 90;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }

    geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    material = new THREE.PointsMaterial({
      color: 0x8a8a8e,
      size: 0.065,
      transparent: true,
      opacity: 0.8,
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const linePositions = [];

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];

        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 2) {
          linePositions.push(
            positions[i * 3],
            positions[i * 3 + 1],
            positions[i * 3 + 2],
            positions[j * 3],
            positions[j * 3 + 1],
            positions[j * 3 + 2],
          );
        }
      }
    }

    lineGeometry = new THREE.BufferGeometry();

    lineGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );

    lineMaterial = new THREE.LineBasicMaterial({
      color: 0x8a8a8e,
      transparent: true,
      opacity: 0.17,
    });

    lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    resize = () => {
      if (!canvas || !renderer) return;

      const width = canvas.clientWidth || 1;
      const height = canvas.clientHeight || 1;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);
    };

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener("resize", resize);
    }

    resize();

    const render = () => {
      particles.rotation.y += 0.00035;
      lines.rotation.y += 0.00035;

      particles.rotation.x = Math.sin(Date.now() * 0.00015) * 0.035;

      renderer.render(scene, camera);

      animationFrame = requestAnimationFrame(render);
    };

      render();
    };

    initialize().catch(() => {});
    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);

      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);

      geometry?.dispose();
      material?.dispose();
      lineGeometry?.dispose();
      lineMaterial?.dispose();

      if (scene && particles) scene.remove(particles);
      if (scene && lines) scene.remove(lines);

      renderer?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}

/* CAREERS PAGE */

export default function Careers() {
  const heroRef = useRef(null);

  useEffect(() => {
    const section = heroRef.current;
    if (!section) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(".career-eyebrow", {
          opacity: 0,
          y: 20,
          duration: 0.6,
          clearProps: "all",
        })
        .from(
          ".career-heading-line",
          {
            opacity: 0,
            y: 35,
            stagger: 0.15,
            duration: 0.8,
            clearProps: "all",
          },
          "-=0.2"
        )
        .from(
          ".career-description, .career-actions",
          {
            opacity: 0,
            y: 20,
            stagger: 0.15,
            duration: 0.7,
            clearProps: "all",
          },
          "-=0.3"
        )
        .from(
          ".career-hero-card",
          {
            opacity: 0,
            scale: 0.96,
            duration: 0.8,
            clearProps: "all",
          },
          "-=0.4"
        );

      gsap.from(".career-benefit-card", {
        opacity: 0,
        y: 35,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: ".career-benefits-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, section);

    return () => {
      context.revert();
    };
  }, []);

  return (
    <div className="overflow-hidden bg-cream font-sans text-ink">

      {/* HERO */}

      <section
        ref={heroRef}
        className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-cream px-5 py-24 sm:px-8 lg:px-[8%]"
      >
        {/* BACKGROUND GRADIENT */}

        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "none",
          }}
        />

        {/* THREE JS PARTICLES */}

        <ThreeBackground />

        {/* HERO CONTENT */}

        <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-16 lg:grid-cols-[1.1fr_.9fr]">

          {/* LEFT CONTENT */}

          <div className="relative z-10">

            <div className="career-eyebrow inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/90 px-4 py-2 text-[10px] font-semibold tracking-[2px] text-ink shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              CAREERS AT STACKFLORA
            </div>

            <h1 className="mt-8 font-sans text-[clamp(48px,7vw,86px)] font-medium leading-[1.08] tracking-[-.06em] text-[#19191b]">

              <span className="career-heading-line block">
                Build your
              </span>

              <span className="career-heading-line block pb-2 text-ink/40">
                future with us.
              </span>

            </h1>

            <p className="career-description mt-7 max-w-[550px] text-sm leading-8 text-[#66666a] sm:text-base">
              STACKFLORA’s work spans web development, design and digital growth. If your experience
              aligns with one of the areas below, you can prepare an expression of interest. This
              page does not list confirmed vacancies.
            </p>

            <div className="career-actions mt-9 flex flex-wrap gap-3">

              <a
                href="#apply"
                className="inline-flex min-h-14 items-center gap-3 rounded-full bg-[#19191b] px-7 text-xs font-semibold text-white shadow-lg shadow-ink/10 transition duration-300 hover:-translate-y-1 hover:bg-[#363438]"
              >
                Share Your Interest
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#why-stackflora"
                className="inline-flex min-h-14 items-center gap-3 rounded-xl border border-[#e3e2dc] bg-white px-6 text-xs font-semibold text-[#19191b] transition duration-300 hover:-translate-y-1 hover:border-ink/30 hover:text-ink"
              >
                Why StackFlora?
                <ArrowDown size={16} />
              </a>

            </div>

            <div className="career-description mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-[9px] font-semibold tracking-[1.5px] text-[#9a9a9e]">

              <span>WEB & DIGITAL</span>
              <span>BRAND & DESIGN</span>
              <span>SEARCH & GROWTH</span>

            </div>

          </div>

          {/* RIGHT HERO CARD */}

          <div className="relative z-10 mx-auto w-full max-w-[460px] py-8 sm:py-10">

            <div className="career-hero-card group relative isolate overflow-hidden rounded-[30px] border border-ink/10 bg-white/90 p-5 shadow-[0_30px_100px_rgba(25,25,27,0.10)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_110px_rgba(25,25,27,0.14)] sm:rounded-[34px] sm:p-7">

              <div className="relative z-20 flex items-center justify-between px-1 text-[9px] font-bold tracking-[2.5px] text-[#9a9a9e]">
                <span>STACKFLORA / CAREERS</span>

                <span className="rounded-full bg-ink/5 px-3 py-1.5 text-ink">
                  001
                </span>
              </div>

              {/* IMAGE */}

              <div className="relative mt-6 h-[230px] overflow-hidden rounded-3xl bg-ink/5 sm:h-[270px]">

                <img
                  src="https://images.unsplash.com/photo-1686771416537-bf4a4f263d88?q=80&w=1142&auto=format&fit=crop"
                  alt="Join StackFlora careers"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 z-0 h-full w-full object-cover opacity-100 transition-transform duration-700 group-hover:scale-105"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-ink/45 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-2 text-[10px] font-semibold tracking-wider text-white shadow-lg backdrop-blur-md">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  LET'S BUILD SOMETHING
                </div>

                <div className="pointer-events-none absolute -right-10 -top-10 z-10 h-32 w-32 rounded-full border border-white/30" />

              </div>

              {/* CARD TEXT */}

              <div className="relative z-10 px-1 pb-1 pt-7 text-center">

                <span className="inline-flex items-center gap-2 rounded-full bg-ink/5 px-4 py-2 text-[9px] font-bold tracking-[2px] text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink/50" />
                  YOUR NEXT CHAPTER
                </span>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#19191b] sm:text-[36px]">
                  Ideas into{" "}
                  <span className="text-ink/40">
                    impact.
                  </span>
                </h2>

                <p className="mx-auto mt-3 max-w-[290px] text-[13px] leading-7 text-[#66666a]">
                  Bring your talent. Create meaningful digital work. Grow with a team
                  that believes in ideas.
                </p>

              </div>

              {/* CARD FOOTER */}

              <div className="relative z-10 mt-7 grid grid-cols-2 gap-3 border-t border-[#e3e2dc] pt-5">

                <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-[#66666a]">

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ink/5 text-ink">
                    <Code2 size={15} />
                  </span>

                  <span>
                    REMOTE-FIRST
                    <br />
                    MODEL
                  </span>

                </div>

                <div className="flex items-center justify-end gap-2 text-[9px] font-bold tracking-wider text-emerald-600">

                  <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-500" />

                  <span>
                  EXPRESSIONS OF
                    <br />
                  INTEREST
                  </span>

                </div>

              </div>

            </div>

            {/* FLOATING BADGES */}

            <div className="absolute -left-3 top-24 z-20 hidden animate-[float_4s_ease-in-out_infinite] items-center gap-3 rounded-2xl border border-ink/10 bg-white/95 px-4 py-3 text-[11px] font-semibold text-ink shadow-[0_15px_40px_rgba(25,25,27,0.10)] backdrop-blur-xl sm:flex">

              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink/5">
                <Code2 size={18} />
              </span>

              Build & Create

            </div>

            <div className="absolute -right-3 bottom-24 z-20 hidden animate-[float_5s_ease-in-out_infinite] items-center gap-3 rounded-2xl border border-ink/10 bg-white/95 px-4 py-3 text-[11px] font-semibold text-ink shadow-[0_15px_40px_rgba(25,25,27,0.10)] backdrop-blur-xl sm:flex">

              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink/5">
                <GraduationCap size={18} />
              </span>

              Think Different

            </div>

            {/* DECORATIVE GLOW */}

            <div className="pointer-events-none absolute -right-10 -top-8 -z-10 h-40 w-40 rounded-full bg-ink/5 blur-[65px]" />

            <div className="pointer-events-none absolute -bottom-10 -left-10 -z-10 h-40 w-40 rounded-full bg-ink/5 blur-[65px]" />

          </div>

        </div>

        {/* BOTTOM LABEL */}

        <div className="pointer-events-none absolute bottom-6 left-[8%] right-[8%] z-10 flex justify-between text-[8px] font-medium tracking-[1.5px] text-[#9a9a9e] sm:text-[9px]">
          <span>01 — CAREER AREAS</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

      </section>

      {/* BENEFITS */}

      <section
        id="why-stackflora"
        className="bg-[#eeeee7] px-5 py-24 sm:px-8 lg:px-[8%] lg:py-32"
      >
        <div className="mx-auto max-w-[1400px]">

          <span className="text-[10px] font-semibold tracking-[2px] text-ink">
            THE STACKFLORA APPROACH
          </span>

          <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_.8fr] lg:items-end">

            <h2 className="text-4xl font-semibold leading-tight tracking-[-2px] text-[#19191b] sm:text-6xl">
              Work with purpose.
              <br />
              <span className="text-ink">Keep growing.</span>
            </h2>

            <p className="max-w-[470px] text-sm leading-8 text-[#66666a]">
              We value thoughtful work, clear communication,
              continuous learning and people who take ownership
              of what they create.
            </p>

          </div>

          <div className="career-benefits-grid mt-14 grid gap-5 md:grid-cols-3">

            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.number}
                  className="career-benefit-card group relative rounded-2xl border border-[#e3e2dc] bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-ink/25 hover:shadow-[0_20px_55px_rgba(25,25,27,0.07)]"
                >

                  <div className="flex items-center justify-between">

                    <span className="text-[10px] font-semibold tracking-widest text-[#9a9a9e]">
                      {benefit.number}
                    </span>

                    <ArrowUpRight
                      size={19}
                      className="text-[#9a9a9e] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink"
                    />

                  </div>

                  <div className="mt-9 grid h-12 w-12 place-items-center rounded-xl bg-ink/5 text-ink">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-[#19191b]">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-[#66666a]">
                    {benefit.description}
                  </p>

                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* OPPORTUNITIES */}

      <section className="bg-cream px-5 py-24 sm:px-8 lg:px-[8%]">
        <div className="mx-auto max-w-[1400px]">

          <span className="text-[10px] font-semibold tracking-[2px] text-ink">
            AREAS OF WORK
          </span>

          <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-2px] sm:text-5xl">
              Find where your skills
              <span className="text-ink"> fit in.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-[#66666a]">
              These are areas of interest, not a list of confirmed open roles.
            </p>

          </div>

          <div className="mt-10 flex flex-wrap gap-3">

            {opportunities.map((role) => (
              <span
                key={role}
                className="rounded-full border border-[#e3e2dc] bg-[#f6f5f1] px-5 py-3 text-xs font-medium text-[#66666a] transition hover:border-ink/30 hover:bg-ink/5 hover:text-ink"
              >
                {role}
              </span>
            ))}

          </div>

        </div>
      </section>

      {/* APPLICATION */}

      <section
        id="apply"
        className="bg-[#eeeee7] px-5 py-24 sm:px-8 lg:px-[8%] lg:py-32"
      >
        <div className="mx-auto max-w-[1400px]">

          <div className="mx-auto mb-12 max-w-2xl text-center">

            <span className="text-[10px] font-semibold tracking-[2px] text-ink">
              CAREER ENQUIRY
            </span>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-2px] text-[#19191b] sm:text-6xl">
              Share your experience
              <span className="block text-ink">with STACKFLORA.</span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#66666a]">
              Complete the form to prepare an email enquiry. Review the draft, attach your resume,
              and send it from your email app.
            </p>

          </div>

          <JobApplicationForm opportunities={opportunities} />

        </div>
      </section>

    </div>
  );
}
