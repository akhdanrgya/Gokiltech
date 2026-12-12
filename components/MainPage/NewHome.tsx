"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSiteReducedMotion } from "@/components/MotionPreferences";

import styles from "./NewHome.module.css";

const projects = [
  {
    id: "spe",
    figure: "01",
    year: "2025",
    title: "SPE\nUNPAD",
    image: "/images/portfolio/speunpadsc.png",
    slug: "/portfolio/spe-unpad-sc",
    copy: "A crisp digital home for a student chapter—designed to organize information, spotlight activity, and stay effortless on every screen.",
    label: "Responsive / Fast",
    note: "Ideas\nthat move.",
  },
  {
    id: "estima",
    figure: "02",
    year: "2025",
    title: "ESTIMA",
    image: "/images/portfolio/estima.png",
    slug: "/portfolio/estima-company-profile",
    copy: "A polished company profile that turns engineering expertise into trust, with a focused story and a confident digital presence.",
    label: "Company / Profile",
    note: "Clear.\nCredible.",
  },
];

const services = [
  [
    "01",
    "Custom Web Applications",
    "Fast, secure products tailored to your workflows—not squeezed into a template.",
  ],
  [
    "02",
    "Mobile Experiences",
    "Responsive interfaces built to feel natural on every screen and every thumb.",
  ],
  [
    "03",
    "AI Development",
    "Useful automation and intelligent tools that create measurable leverage.",
  ],
];

const revealPreset = {
  initial: { opacity: 0.7, y: 42, filter: "blur(5px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
};

const heroChips = [
  { label: "Next.js", className: "chipA", speed: "-0.42", depth: "38" },
  { label: "Go / Fiber", className: "chipB", speed: "-0.28", depth: "-30" },
  { label: "AI tools", className: "chipC", speed: "-0.55", depth: "52" },
  { label: "UI / UX", className: "chipD", speed: "-0.2", depth: "-22" },
] as const;

const marquee = ["Wild ideas", "Serious products", "Built in Jakarta"];

function MarqueeRow({
  speed,
  outline,
  reverse,
}: {
  speed: string;
  outline?: boolean;
  reverse?: boolean;
}) {
  // Two identical halves so the CSS loop (0 -> -50%) is seamless.
  const half = [...marquee, ...marquee];

  return (
    <div
      className={`${styles.marqueeRow} ${outline ? styles.marqueeOutline : ""}`}
      data-parallax-x={speed}
    >
      <div
        className={`${styles.marqueeTrack} ${reverse ? styles.marqueeReverse : ""}`}
      >
        {[0, 1].flatMap((copy) =>
          half.map((word, index) => (
            <span aria-hidden={copy === 1} key={`${copy}-${index}`}>
              {word}
              <i>✺</i>
            </span>
          )),
        )}
      </div>
    </div>
  );
}

export default function NewHome() {
  const reduceMotion = useSiteReducedMotion();
  const reveal = {
    ...revealPreset,
    initial: reduceMotion ? (false as const) : revealPreset.initial,
  };

  return (
    <div className={styles.page}>
      <section
        className={styles.hero}
        id="home"
        data-parallax-group="top"
        data-parallax-pointer
      >
        <div
          aria-hidden="true"
          className={styles.heroGrid}
          data-parallax="0.6"
          data-depth="-8"
        />
        <div
          aria-hidden="true"
          className={`${styles.orb} ${styles.orbViolet}`}
          data-parallax="0.45"
          data-depth="34"
        />
        <div
          aria-hidden="true"
          className={`${styles.orb} ${styles.orbAcid}`}
          data-parallax="0.22"
          data-depth="-26"
        />
        <motion.div
          data-parallax="0.32"
          data-depth="14"
          className={styles.wordmark}
          initial={
            reduceMotion ? false : { x: "-50%", opacity: 0, scale: 0.92 }
          }
          animate={{ x: "-50%", opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Gokiltech!
        </motion.div>
        <div className={styles.heroCopy} data-parallax="0.13" data-depth="6">
          <span className={styles.status}>
            <i /> Available for selected projects
          </span>
          <h1>
            <span>wild ideas</span>
            <b>built into</b>
            <em>serious products.</em>
          </h1>
        </div>
        {heroChips.map((chip) => (
          <span
            aria-hidden="true"
            className={`${styles.chip} ${styles[chip.className]}`}
            data-depth={chip.depth}
            data-parallax={chip.speed}
            key={chip.label}
          >
            {chip.label}
          </span>
        ))}
        <div className={styles.scrollCue}>
          <i /> Scroll to explore
        </div>
      </section>

      <div className={styles.indexBar}>
        <a href="#spe">FIG. 01 — SPE UNPAD</a>
        <a href="#estima">FIG. 02 — ESTIMA</a>
        <a href="#services">FIG. 03 — SERVICES</a>
        <a href="#about">FIG. 04 — ABOUT</a>
      </div>

      <section
        aria-hidden="true"
        className={styles.marquee}
        data-parallax-group
      >
        <MarqueeRow speed="-0.25" />
        <MarqueeRow outline reverse speed="0.25" />
      </section>

      <section className={styles.work} id="work">
        {projects.map((project, index) => (
          <article
            data-parallax-group
            className={`${styles.project} ${index % 2 ? styles.light : ""}`}
            id={project.id}
            key={project.id}
          >
            <span
              aria-hidden="true"
              className={styles.figureBg}
              data-parallax="0.38"
            >
              {project.figure}
            </span>
            <motion.div
              className={styles.projectCopy}
              data-parallax="-0.06"
              {...reveal}
            >
              <div className={styles.eyebrow}>
                FIG. {project.figure} / WEB DEVELOPMENT / {project.year}
              </div>
              <h2>
                {project.title.split("\n").map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h2>
              <p>{project.copy}</p>
              <Link className={styles.textLink} href={project.slug}>
                Open project <b>↗</b>
              </Link>
            </motion.div>
            <motion.div className={styles.scene} {...reveal}>
              <span data-parallax="-0.22" className={styles.projectTag}>
                {project.label}
              </span>
              <span data-parallax="0.2" className={styles.buildTag}>
                GOKIL
                <br />
                BUILD
              </span>
              <div data-parallax="0.12" className={styles.browserMain}>
                <div className={styles.browserTop}>•••</div>
                <Image
                  fill
                  priority={index === 0}
                  sizes="(max-width: 800px) 90vw, 55vw"
                  src={project.image}
                  alt={`${project.title.replace("\n", " ")} website`}
                />
              </div>
              <div data-parallax="-0.16" className={styles.browserSide}>
                <div className={styles.browserTop}>•••</div>
                <div className={styles.fakeUi}>
                  <small>CASE STUDY / {project.figure}</small>
                  <strong>
                    {project.note.split("\n").map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </strong>
                  <i />
                </div>
              </div>
            </motion.div>
          </article>
        ))}
      </section>

      <section className={styles.services} id="services" data-parallax-group>
        <span
          aria-hidden="true"
          className={styles.ghostWord}
          data-parallax-x="-0.45"
        >
          Services Services
        </span>
        <motion.div className={styles.servicesIntro} {...reveal}>
          <h2>
            WE MAKE
            <br />
            DIGITAL
            <br />
            WORK.
          </h2>
          <p data-parallax="-0.1">
            From the first sketch to launch day, we shape useful technology
            around the way your business actually works.
          </p>
        </motion.div>
        <div className={styles.serviceList}>
          {services.map(([number, title, copy]) => (
            <motion.div className={styles.service} key={number} {...reveal}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <b>↗</b>
            </motion.div>
          ))}
        </div>
      </section>

      <section className={styles.about} id="about" data-parallax-group>
        <span
          aria-hidden="true"
          className={styles.aboutGhost}
          data-parallax="0.32"
        >
          what if?
        </span>
        <div data-parallax="0.18">FIG. 04 / ABOUT GOKILTECH</div>
        <motion.p data-parallax="-0.08" {...reveal}>
          A Jakarta-based community of developers and tech enthusiasts. We
          explore, experiment, and turn <em>“what if?”</em> into software people
          can actually use.
        </motion.p>
      </section>

      <footer className={styles.contact} id="contact" data-parallax-group>
        <div
          aria-hidden="true"
          className={`${styles.orb} ${styles.orbContact}`}
          data-parallax="0.4"
        />
        <motion.h2 {...reveal}>
          <span className={styles.contactLine} data-parallax-x="0.22">
            LET&apos;S BUILD
          </span>
          <span
            className={`${styles.contactLine} ${styles.contactAccent}`}
            data-parallax-x="-0.22"
          >
            SOMETHING GOKIL.
          </span>
        </motion.h2>
        <div className={styles.contactRow}>
          <a href="mailto:info@gokiltech.com">INFO@GOKILTECH.COM ↗</a>
          <p>
            +62 823 1273 0909
            <br />
            JAKARTA, INDONESIA
            <br />© GOKILTECH {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
