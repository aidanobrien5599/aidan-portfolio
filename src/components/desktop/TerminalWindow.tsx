"use client";

import { WindowChrome } from "./WindowChrome";
import { Section } from "./Section";
import { links, projects, reading } from "@/constants/portfolio";
import { posts } from "@/constants/blog";
import type { useWindowManager } from "@/hooks/useWindowManager";

interface TerminalWindowProps {
  wm: ReturnType<typeof useWindowManager>;
  isMobile: boolean;
  onFocus: () => void;
  onBounce: (id: string) => void;
  activeZIndex: number;
  /** Only the focused window may take the full-screen layer, so a maximized window never hides a window opened on top of it. */
  isActive?: boolean;
  onOpenArticle?: (slug: string) => void;
}

export function TerminalWindow({ wm, isMobile, onFocus, onBounce, activeZIndex, isActive = true, onOpenArticle }: TerminalWindowProps) {
  // Maximized desktop: no headshot, and the bio runs the full width of the window.
  const isMaximized = wm.state === "maximized" && !isMobile;
  const handleMinimize = () => {
    wm.minimize();
    onBounce("terminal");
  };

  return (
    <div
      ref={wm.ref}
      onMouseDown={onFocus}
      style={{
        ...wm.getWindowStyle(),
        display: "flex",
        flexDirection: "column",
        borderRadius: wm.state === "maximized" || isMobile ? 0 : 10,
        boxShadow: wm.state === "maximized" || isMobile ? "none" : "var(--window-shadow)",
        overflow: "hidden",
        zIndex: wm.state === "maximized" && isActive ? 200 : activeZIndex,
      }}
    >
      <WindowChrome
        onClose={() => wm.setState("closed")}
        onMinimize={handleMinimize}
        onMaximize={wm.maximize}
        onDragStart={wm.handleDragStart}
        onDoubleClick={wm.maximize}
        isMaximized={wm.state === "maximized"}
        isMobile={isMobile}
        title={
          <>
            <span style={{ color: "var(--color-accent)" }}>☘</span>{" "}
            aidan-obrien{" "}
            <span style={{ opacity: 0.3 }}>/</span>{" "}
            <span style={{ color: "var(--color-accent)" }}>portfolio</span>
          </>
        }
      />

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          background: "var(--color-bg)",
          padding: isMobile ? "24px 20px" : "32px 36px",
          fontSize: 14,
          lineHeight: 1.7,
          color: "var(--color-body)",
          cursor: "text",
          overscrollBehavior: "contain",
        }}
      >
        <header style={{ marginBottom: 28 }}>
          <h1
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: "var(--color-heading)",
              marginBottom: 4,
            }}
          >
            Aidan O&apos;Brien{" "}
            <span style={{ color: "var(--color-accent)", fontSize: 20 }}>☘</span>
          </h1>
        </header>

        <section style={{ marginBottom: 28 }}>
          <div
            style={{
              fontSize: 14,
              lineHeight: 1.8,
              maxWidth: isMaximized ? "none" : 760,
            }}
          >
            {!isMaximized && (
              <img
                src="/images/headshot.jpeg"
                alt="Aidan O'Brien"
                style={{
                  width: isMobile ? 140 : 160,
                  height: isMobile ? 140 : 160,
                  borderRadius: "50%",
                  objectFit: "cover",
                  float: isMobile ? "none" : "right",
                  margin: isMobile ? "0 auto 16px" : "0 0 8px 20px",
                  display: isMobile ? "block" : "inline",
                }}
              />
            )}
            <p>
              Hi there! My name is Aidan, and I&apos;m a senior CS student at UW-Madison.
              Previously, I&apos;ve interned at{" "}
              <span style={{ color: "var(--color-heading)", fontWeight: 700 }}>Netflix</span> working on the
              Retention team, and before that, a string of startups. I am also the creator of{" "}
              <span style={{ color: "var(--color-heading)", fontWeight: 700 }}>BadgerBase</span>, which is an
              aggregated course search platform with 2,000+ active student users.
            </p>
            <p style={{ marginTop: 10 }}>
              I would consider myself to be a generalist and am interested in a wide
              range of engineering topics. Most of my professional experience has come from
              full-stack, infra, and web, but recently I&apos;ve been getting into AI post-training,
              inference and high-performance engineering. I&apos;ve also been working with Professor Fred
              Sala of UW-Madiwon and Snorkel AI on new research into nested language models w.r.t
              kv-cache reuse in Matformer-style architecture.
            </p>
            <p style={{ marginTop: 10 }}>
              When I&apos;m not coding I&apos;m on the mat training BJJ or losing rating on chess.com.
            </p>
          </div>
        </section>

        <Section title="Projects">
          {projects.map((project, i) => (
            <div key={project.title} style={{ marginBottom: i === projects.length - 1 ? 0 : 14 }}>
              <div style={{ display: "flex", alignItems: "baseline", flexWrap: "wrap", columnGap: 12, rowGap: 2 }}>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--color-accent)", textDecoration: "none" }}
                    onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                    onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                  >
                    {project.title}
                  </a>
                ) : (
                  <span style={{ color: "var(--color-heading)" }}>{project.title}</span>
                )}
                <span style={{ fontSize: 12, color: "var(--color-muted)" }}>{project.stack.join(" · ")}</span>
              </div>
              <p style={{ marginTop: 4, fontSize: 13 }}>{project.description}</p>
            </div>
          ))}
        </Section>

        <Section title="Writing">
          {posts.map((post) => (
            <div key={post.slug} style={{ marginBottom: 14 }}>
              <span
                onClick={() => onOpenArticle?.(post.slug)}
                style={{ color: "var(--color-accent)", textDecoration: "none", cursor: "pointer" }}
                onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
              >
                {post.title}
              </span>
              <p style={{ marginTop: 4, fontSize: 13 }}>
                {post.description}
              </p>
            </div>
          ))}
        </Section>

        <Section title="Reading I like">
          {reading.map((item, i) => (
            <div key={item.href} style={{ marginBottom: i === reading.length - 1 ? 0 : 6 }}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--color-accent)", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
              >
                {item.title}
              </a>
            </div>
          ))}
        </Section>

        <Section title="Contact">
          <a
            href={links.email}
            style={{ color: "var(--color-accent)", textDecoration: "none" }}
            onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
            onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
          >
            aidan.obrienn67@gmail.com
          </a>
          <div
            style={{
              display: "flex",
              gap: 12,
              fontSize: 12,
              color: "var(--color-muted)",
              marginTop: 8,
            }}
          >
            {[
              { label: "GitHub", href: links.github },
              { label: "LinkedIn", href: links.linkedin },
              { label: "Chess.com", href: links.chess },
              { label: "Resume", href: links.resume },
            ].map((l, i) => (
              <span key={l.label}>
                {i > 0 && <span style={{ opacity: 0.3, marginRight: 12 }}>·</span>}
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--color-muted)", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
                >
                  {l.label}
                </a>
              </span>
            ))}
          </div>
        </Section>

        <footer
          style={{
            paddingTop: 16,
            marginTop: 8,
            borderTop: "1px solid var(--color-border)",
            fontSize: 11,
            color: "var(--color-muted)",
          }}
        >
          {new Date().getFullYear()} — Aidan O&apos;Brien v3
        </footer>
      </div>
    </div>
  );
}
