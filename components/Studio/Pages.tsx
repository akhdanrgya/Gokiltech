"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { portfolioData } from "@/data/portfolios";
import { Parallax, ParallaxMedia, Reveal } from "./Motion";
import s from "./Studio.module.css";

function Surface({ children }: { children: ReactNode }) {
  return (
    <div className={s.surface}>
      <div className={s.glow} aria-hidden="true" data-parallax-group="top">
        <span className={s.glowViolet} data-parallax="0.5" />
        <span className={s.glowBlue} data-parallax="0.25" />
        <span className={s.glowAcid} data-parallax="-0.15" />
      </div>
      {children}
    </div>
  );
}

function StudioHero({
  index,
  eyebrow,
  title,
  intro,
  className = "",
  children,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <header
      className={`${s.hero} ${className}`}
      data-parallax-group="top"
      data-parallax-pointer
    >
      <span
        aria-hidden="true"
        className={s.heroGhost}
        data-depth="-12"
        data-parallax="0.55"
      >
        {index}
      </span>
      {children}
      <p className={`${s.eyebrow} ${s.heroFade}`} data-parallax="0.38">
        {index} / {eyebrow}
      </p>
      <div className={s.heroFade} data-depth="12" data-parallax="0.26">
        <h1>{title}</h1>
      </div>
      {intro && (
        <p
          className={`${s.intro} ${s.heroFade}`}
          data-depth="5"
          data-parallax="0.14"
        >
          {intro}
        </p>
      )}
    </header>
  );
}

export function StudioFooter() {
  return (
    <footer className={s.footer} data-parallax-group>
      <Link href="/contact">
        <span className={s.footerLine} data-parallax-x="0.14">
          Have a wild idea?
        </span>
        <span
          className={`${s.footerLine} ${s.footerAccent}`}
          data-parallax-x="-0.14"
        >
          Let’s build it. ↗
        </span>
      </Link>
      <div className={s.footerBottom}>
        <a href="mailto:info@gokiltech.com">info@gokiltech.com</a>
        <span>
          Jakarta, Indonesia · © {new Date().getFullYear()} Gokiltech
        </span>
      </div>
    </footer>
  );
}

const team = [
  ["adan", "Akhdan Anargya A", "Software Engineer"],
  ["via", "Arvia Marthina Keliduan", "Customer Relation Management"],
  ["elvira", "Elvira Zaretti", "UI/UX Designer"],
  ["ardav", "Arya Davi Sulaiman", "Software Engineer"],
];

export function AboutStudio() {
  return (
    <Surface>
      <StudioHero
        index="01"
        eyebrow="THE PEOPLE BEHIND THE PIXELS"
        title={
          <>
            CURIOUS MINDS.
            <br />
            <span>GOKIL IDEAS.</span>
          </>
        }
        intro={
          <>
            Developers, designers, and tech enthusiasts.
            <br />
            Building from Jakarta. Thinking beyond it.
          </>
        }
      >
        <span className={s.sticker} data-depth="30" data-parallax="-0.35">
          A LITTLE CURIOUS. A LOT GOKIL.
        </span>
      </StudioHero>
      <section className={s.editorial} data-parallax-group>
        <p className={s.eyebrow} data-parallax="0.16">
          OUR POINT OF VIEW
        </p>
        <Reveal>
          <h2>
            Technology is our
            <br />
            <em>creative partner.</em>
          </h2>
          <p>
            We turn ambitious ideas into useful digital experiences. Our vision
            is to help shape digital transformation in Southeast Asia through
            thoughtful design, experimentation, and software that works.
          </p>
          <Link className={s.link} href="/portfolio">
            Explore our work ↗
          </Link>
        </Reveal>
      </section>
      <section className={s.teamSection}>
        <div className={s.sectionHeading}>
          <h2>
            MEET THE
            <br />
            <em>BUILDERS.</em>
          </h2>
          <p data-parallax="-0.12">
            Different skills.
            <br />
            One shared curiosity.
          </p>
        </div>
        <div className={s.team}>
          {team.map(([photo, name, role], i) => (
            <Parallax key={photo} speed={i % 2 ? -0.09 : 0.09}>
              <figure className={s.person}>
                <div className={s.portrait}>
                  <Image
                    src={`/images/profile/${photo}.jpeg`}
                    alt={name}
                    fill
                    sizes="(max-width: 700px) 85vw, 24vw"
                  />
                </div>
                <figcaption>
                  <span className={s.eyebrow}>0{i + 1} / GOKILTECH</span>
                  <h3>{name}</h3>
                  <p>{role}</p>
                </figcaption>
              </figure>
            </Parallax>
          ))}
        </div>
      </section>
      <section className={s.values} data-parallax-group>
        <span aria-hidden="true" className={s.ghostWord} data-parallax-x="-0.4">
          How we work · How we work
        </span>
        <p className={s.eyebrow}>HOW WE WORK</p>
        {[
          [
            "01",
            "Build with care.",
            "Design intuitive products. Sweat the details. Take ownership of every line of code.",
          ],
          [
            "02",
            "Be a partner.",
            "Understand the people behind the brief and solve the problem together.",
          ],
          [
            "03",
            "Stay curious.",
            "Make room to experiment, ask why, and keep learning from each other.",
          ],
        ].map(([n, title, copy]) => (
          <Reveal key={n} className={s.value}>
            <span>{n}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </Reveal>
        ))}
      </section>
    </Surface>
  );
}

export function PortfolioStudio() {
  return (
    <Surface>
      <StudioHero
        index="02"
        eyebrow="SELECTED WORK"
        title={
          <>
            IDEAS OUT.
            <br />
            <span>PRODUCTS IN.</span>
          </>
        }
        intro={
          <>
            A collection of things we’ve brought to life.
            <br />
            Designed with intent. Built to be used.
          </>
        }
      />
      <section className={s.projects}>
        {portfolioData.map((project, i) => (
          <article key={project.slug} className={s.project}>
            <div className={s.projectHeading}>
              <span className={s.eyebrow}>
                FIG. 0{i + 1} / {project.subtitle}
              </span>
              <Link href={`/portfolio/${project.slug}`}>
                <h2>
                  {project.title} <span>↗</span>
                </h2>
              </Link>
            </div>
            <Parallax speed={i % 2 ? -0.08 : 0.08}>
              <Link
                className={s.projectImage}
                href={`/portfolio/${project.slug}`}
                aria-label={`View ${project.title}`}
              >
                <ParallaxMedia>
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={1880}
                    height={937}
                    sizes="(max-width: 700px) 90vw, 85vw"
                  />
                </ParallaxMedia>
                <span className={s.projectBadge}>OPEN PROJECT ↗</span>
              </Link>
            </Parallax>
            <p className={s.projectDescription} data-parallax="-0.05">
              {project.description}
            </p>
          </article>
        ))}
      </section>
    </Surface>
  );
}

export function ProjectStudio({
  project,
}: {
  project: (typeof portfolioData)[number];
}) {
  const figure = String(
    portfolioData.findIndex((item) => item.slug === project.slug) + 1,
  ).padStart(2, "0");

  return (
    <Surface>
      <StudioHero
        className={s.detailHero}
        eyebrow={project.subtitle.toUpperCase()}
        index={figure}
        title={project.title}
      >
        <Link className={`${s.link} ${s.heroFade}`} href="/portfolio">
          ← All work
        </Link>
      </StudioHero>
      <section className={s.detail}>
        <Parallax speed={0.06}>
          <div className={s.detailFrame}>
            <ParallaxMedia speed={-0.1}>
              <Image
                className={s.detailImage}
                src={project.image}
                alt={project.title}
                width={1880}
                height={937}
                priority
                sizes="90vw"
              />
            </ParallaxMedia>
          </div>
        </Parallax>
        <div className={s.editorial}>
          <p className={s.eyebrow} data-parallax="0.12">
            PROJECT NOTES
          </p>
          <div>
            <h2>
              Built for
              <br />
              <em>real people.</em>
            </h2>
            <p>{project.description}</p>
            <Link className={s.link} href="/contact">
              Build something with us ↗
            </Link>
          </div>
        </div>
      </section>
    </Surface>
  );
}

export function ContactStudio() {
  const [notice, setNotice] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("info@gokiltech.com");
      setNotice("Email copied.");
    } catch {
      setNotice("Copy this address: info@gokiltech.com");
    }
  }
  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `Project enquiry from ${data.get("name")}`,
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:info@gokiltech.com?subject=${subject}&body=${body}`;
    setNotice(
      "Your email app will open with the draft. Review it there and send when ready.",
    );
  }
  return (
    <Surface>
      <StudioHero
        index="03"
        eyebrow="LET’S TALK"
        title={
          <>
            GOT A<br />
            <span>WILD IDEA?</span>
          </>
        }
        intro={
          <>
            Tell us what you’re thinking.
            <br />
            We’ll work out what comes next.
          </>
        }
      >
        <span className={s.sticker} data-depth="28" data-parallax="-0.3">
          JAKARTA · UTC+7
        </span>
      </StudioHero>
      <section className={s.contactGrid}>
        <div>
          <Parallax speed={0.07}>
            <p className={s.eyebrow}>START A CONVERSATION</p>
            <a className={s.email} href="mailto:info@gokiltech.com">
              info@
              <br />
              gokiltech.com ↗
            </a>
            <button className={s.link} onClick={copyEmail} type="button">
              Copy email ⧉
            </button>
            <div className={s.address}>
              <p>JAKARTA, INDONESIA / UTC+7</p>
              <address>
                Jl Cipedak Raya RT 07/09,
                <br />
                Jagakarsa, Srengseng Sawah,
                <br />
                Jakarta 12630, Indonesia
              </address>
              <a href="tel:+6282312730909">+62 823 1273 0909 ↗</a>
            </div>
          </Parallax>
        </div>
        <Parallax speed={-0.05}>
          <Reveal>
            <form className={s.form} onSubmit={prepareEmail}>
              <h2>Let’s hear it.</h2>
              <label htmlFor="name">
                Your name
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  placeholder="How should we call you?"
                />
              </label>
              <label htmlFor="email">
                Email address
                <input
                  id="email"
                  name="email"
                  autoComplete="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                />
              </label>
              <label htmlFor="message">
                What are you building?
                <textarea
                  id="message"
                  name="message"
                  required
                  maxLength={3000}
                  rows={5}
                  placeholder="The idea, the challenge, the big what-if…"
                />
              </label>
              <button className={s.submit} type="submit">
                Prepare email ↗
              </button>
              <p>
                Opens a draft in your email app. Nothing is sent automatically.
              </p>
            </form>
          </Reveal>
        </Parallax>
        <p role="status" className={s.notice}>
          {notice}
        </p>
      </section>
    </Surface>
  );
}
