// src/App.js
import { useState } from "react";
import "./index.css";
import { Card, Button, Modal, StatCard } from "./components";

function Section({ label, title, children }) {
  return (
    <section className="mb-20">
      <p
        className="text-[0.65rem] tracking-[0.2em] uppercase mb-1"
        style={{ fontFamily: "'DM Mono', monospace", color: "var(--muted)" }}
      >
        {label}
      </p>
      <h2
        className="text-2xl font-extrabold tracking-tight mb-8 pb-4"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function Hint({ children }) {
  return (
    <p
      className="text-[0.68rem] tracking-wide mb-4"
      style={{ fontFamily: "'DM Mono', monospace", color: "var(--muted)" }}
    >
      {children}
    </p>
  );
}

/* ─────────────────────────────────────────────
   App
───────────────────────────────────────────── */
export default function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [loading, setLoading]         = useState(false);

  const handleLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div
      className="max-w-4xl mx-auto px-6 py-12"
      style={{ paddingBottom: "96px" }}
    >

      {/* ── HEADER ── */}
      <header
        className="flex flex-wrap items-end justify-between gap-4 mb-16 pb-7"
        style={{ borderTop: "3px solid var(--ink)", borderBottom: "1px solid var(--border)", paddingTop: "32px" }}
      >
        <h1
          className="text-5xl font-extrabold tracking-tighter leading-none"
          style={{ letterSpacing: "-0.04em" }}
        >
          FORGE<span style={{ color: "var(--accent)" }}>.</span>UI
        </h1>
        <span
          className="text-[0.72rem] tracking-[0.12em] uppercase pb-1"
          style={{ fontFamily: "'DM Mono', monospace", color: "var(--muted)" }}
        >
          React Component Library · v1.0
        </span>
      </header>


      {/* ══════════════════════════════════════
          01 — BUTTONS
      ══════════════════════════════════════ */}
      <Section label="01 / Components" title="Buttons">

        <Hint>Variants — primary · secondary · danger · success · ghost</Hint>
        <div className="flex flex-wrap gap-3 mb-6">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="success">Success</Button>
          <Button variant="ghost">Ghost</Button>
        </div>

        <Hint>Sizes — sm · md · lg</Hint>
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>

        <Hint>States — loading · disabled · with icon</Hint>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            loading={loading}
            onClick={handleLoad}
          >
            {loading ? "Loading…" : "Click to Load"}
          </Button>
          <Button variant="primary" disabled>Disabled</Button>
          <Button variant="secondary" icon="⬇">Download</Button>
          <Button variant="danger" icon="🗑">Delete</Button>

          {/* Icon-only circular buttons */}
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center text-base
                       transition-all duration-150 hover:bg-[--ink] hover:text-[--paper]"
            style={{
              background: "var(--warm)",
              border: "1.5px solid var(--border)",
              color: "var(--ink)",
              cursor: "pointer",
            }}
          >
            ★
          </button>
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center text-base
                       transition-all duration-150 hover:bg-[--ink] hover:text-[--paper]"
            style={{
              background: "var(--warm)",
              border: "1.5px solid var(--border)",
              color: "var(--ink)",
              cursor: "pointer",
            }}
          >
            ↗
          </button>
        </div>
      </Section>


      {/* ══════════════════════════════════════
          02 — CARDS
      ══════════════════════════════════════ */}
      <Section label="02 / Components" title="Cards">

        <Hint>Stat cards — data at a glance</Hint>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <StatCard label="Monthly Revenue" value="$48.2K" delta="12% vs last month" up />
          <StatCard label="Active Users"    value="3,841"  delta="4% vs last week"   up />
          <StatCard label="Churn Rate"      value="2.1%"   delta="0.3% this month"   up={false} />
        </div>

        <Hint>Content cards — hoverable · accent bar · badge · image</Hint>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

          <Card hoverable accentBar>
            <Card.Badge>New</Card.Badge>
            <Card.Image emoji="🏔" />
            <Card.Header>
              <Card.Eyebrow>Design Systems</Card.Eyebrow>
              <Card.Title>Building for Scale</Card.Title>
              <Card.Subtitle>5 min read</Card.Subtitle>
            </Card.Header>
            <Card.Body>
              Tokens, components, and patterns that hold up as teams and products grow.
            </Card.Body>
            <Card.Footer>
              <Button size="sm" variant="secondary">Read More</Button>
              <span
                className="text-[0.65rem]"
                style={{ fontFamily: "'DM Mono', monospace", color: "var(--muted)" }}
              >
                Mar 2026
              </span>
            </Card.Footer>
          </Card>

          <Card hoverable>
            <Card.Image emoji="⚗️" />
            <Card.Header>
              <Card.Eyebrow>Engineering</Card.Eyebrow>
              <Card.Title>Component Composition</Card.Title>
              <Card.Subtitle>8 min read</Card.Subtitle>
            </Card.Header>
            <Card.Body>
              Compound components and render props patterns for maximum flexibility.
            </Card.Body>
            <Card.Footer>
              <Button size="sm" variant="secondary">Read More</Button>
              <span
                className="text-[0.65rem]"
                style={{ fontFamily: "'DM Mono', monospace", color: "var(--muted)" }}
              >
                Feb 2026
              </span>
            </Card.Footer>
          </Card>

          <Card dark hoverable>
            <Card.Image emoji="🌌" />
            <Card.Header>
              <Card.Eyebrow>Product</Card.Eyebrow>
              <Card.Title>Dark Mode Done Right</Card.Title>
              <Card.Subtitle>6 min read</Card.Subtitle>
            </Card.Header>
            <Card.Body>
              More than inverting colors — a guide to intentional dark theming.
            </Card.Body>
            <Card.Footer>
              <Button size="sm" variant="ghost">Read More</Button>
            </Card.Footer>
          </Card>
        </div>

        <Hint>Profile card</Hint>
        <div className="max-w-xs">
          <Card>
            <div className="px-5 pt-5 flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center
                           text-xl font-extrabold flex-shrink-0"
                style={{ background: "var(--ink)", color: "var(--paper)" }}
              >
                JD
              </div>
              <div>
                <Card.Title>Jordan Davis</Card.Title>
                <Card.Subtitle>Lead Designer · NYC</Card.Subtitle>
              </div>
            </div>
            <Card.Body>
              Crafting interfaces that feel inevitable. Open to new opportunities.
            </Card.Body>
            <Card.Footer>
              <Button size="sm" variant="primary">Follow</Button>
              <Button size="sm" variant="ghost">Message</Button>
            </Card.Footer>
          </Card>
        </div>
      </Section>


      {/* ══════════════════════════════════════
          03 — MODALS
      ══════════════════════════════════════ */}
      <Section label="03 / Components" title="Modals">
        <Hint>Click a button to open each modal variant</Hint>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary"   onClick={() => setActiveModal("confirm")}>Confirm Dialog</Button>
          <Button variant="danger"    onClick={() => setActiveModal("delete")}>Delete Warning</Button>
          <Button variant="success"   onClick={() => setActiveModal("success")}>Success State</Button>
          <Button variant="secondary" onClick={() => setActiveModal("form")}>Form Modal</Button>
          <Button variant="ghost"     onClick={() => setActiveModal("info")}>Info / Shortcuts</Button>
        </div>
      </Section>


      {/* ══════════════════════════════════════
          MODAL INSTANCES
      ══════════════════════════════════════ */}
      <Modal
        open={activeModal === "confirm"}
        onClose={() => setActiveModal(null)}
        title="Confirm Action"
        subtitle="This will affect your workspace"
        icon="⚠️"
        variant="default"
        footer={
          <>
            <Button size="sm" variant="ghost" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button size="sm" variant="primary" onClick={() => setActiveModal(null)}>Confirm</Button>
          </>
        }
      >
        Are you sure you want to proceed? This will update your settings and notify all team members.
      </Modal>

      <Modal
        open={activeModal === "delete"}
        onClose={() => setActiveModal(null)}
        title="Delete Project"
        subtitle="Irreversible action"
        icon="🗑"
        variant="danger"
        footer={
          <>
            <Button size="sm" variant="ghost" onClick={() => setActiveModal(null)}>Keep It</Button>
            <Button size="sm" variant="danger" onClick={() => setActiveModal(null)}>Yes, Delete</Button>
          </>
        }
      >
        This will permanently delete <strong>Project Atlas</strong> and all associated files.
        This cannot be undone.
      </Modal>

      <Modal
        open={activeModal === "success"}
        onClose={() => setActiveModal(null)}
        title="Payment Complete"
        subtitle="Transaction #TXN-4821"
        icon="✅"
        variant="success"
        footer={
          <Button size="sm" variant="success" onClick={() => setActiveModal(null)}>Done</Button>
        }
      >
        Your payment of <strong>$249.00</strong> was processed successfully. A receipt has been sent
        to your email address.
      </Modal>

      <Modal
        open={activeModal === "form"}
        onClose={() => setActiveModal(null)}
        title="Invite Member"
        subtitle="Send an invite link"
        icon="📨"
        variant="info"
        footer={
          <>
            <Button size="sm" variant="ghost" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button size="sm" variant="primary" onClick={() => setActiveModal(null)}>Send Invite</Button>
          </>
        }
      >
        Enter the email address of the person you'd like to invite to your workspace.
        <input
          type="email"
          placeholder="colleague@company.com"
          className="w-full mt-3.5 px-3 py-2.5 text-sm rounded-sm outline-none transition-colors"
          style={{
            border: "1.5px solid var(--border)",
            fontFamily: "'DM Mono', monospace",
            background: "var(--paper)",
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--ink)")}
          onBlur={(e)  => (e.target.style.borderColor = "var(--border)")}
        />
      </Modal>

      <Modal
        open={activeModal === "info"}
        onClose={() => setActiveModal(null)}
        title="Keyboard Shortcuts"
        subtitle="Boost your productivity"
        icon="⌨️"
        variant="info"
        footer={
          <Button size="sm" variant="secondary" onClick={() => setActiveModal(null)}>Got It</Button>
        }
      >
        <div className="flex flex-col gap-2 mt-1">
          {[
            ["⌘ K", "Command palette"],
            ["⌘ S", "Save document"],
            ["⌘ Z", "Undo last action"],
            ["⌘ /", "Toggle comment"],
          ].map(([key, desc]) => (
            <div
              key={key}
              className="flex items-center justify-between text-xs"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              <span
                className="px-2 py-0.5 rounded-sm"
                style={{ background: "var(--warm)", border: "1px solid var(--border)" }}
              >
                {key}
              </span>
              <span style={{ color: "var(--muted)" }}>{desc}</span>
            </div>
          ))}
        </div>
      </Modal>

    </div>
  );
}