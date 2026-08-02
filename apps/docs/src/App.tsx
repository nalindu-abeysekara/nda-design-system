import { Badge, Button, Card, TextField, useTheme } from "@nda/react";
import { semantic } from "@nda/tokens";

const colorSwatches = [
  ["Canvas", "color.bg.canvas"],
  ["Surface", "color.bg.surface"],
  ["Primary", "color.action.primary"],
  ["Accent", "color.accent.warm"],
  ["Danger", "color.status.danger"],
  ["Info", "color.status.info"],
] as const;

export function App() {
  const { theme, toggleTheme } = useTheme();
  const palette = semantic[theme];

  return (
    <div className="docs">
      <header className="docs-hero">
        <div className="docs-hero__veil" aria-hidden="true" />
        <nav className="docs-nav">
          <span className="docs-nav__brand">NDA</span>
          <div className="docs-nav__actions">
            <a href="#foundations">Foundations</a>
            <a href="#components">Components</a>
            <Button size="sm" variant="ghost" onClick={toggleTheme}>
              {theme === "light" ? "Dark" : "Light"}
            </Button>
          </div>
        </nav>
        <div className="docs-hero__content">
          <p className="docs-brand">NDA</p>
          <h1>Design system for calm, decisive product UI.</h1>
          <p className="docs-lede">
            Tokens, primitives, and patterns that keep NDA interfaces consistent
            from first sketch to production.
          </p>
          <div className="docs-cta">
            <Button onClick={() => document.getElementById("components")?.scrollIntoView({ behavior: "smooth" })}>
              Explore components
            </Button>
            <Button
              variant="secondary"
              onClick={() => document.getElementById("foundations")?.scrollIntoView({ behavior: "smooth" })}
            >
              View foundations
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section id="foundations" className="docs-section">
          <h2>Foundations</h2>
          <p className="docs-section__lede">
            Semantic color tokens resolve differently in light and dark modes.
          </p>
          <div className="swatch-grid">
            {colorSwatches.map(([label, path]) => (
              <div key={path} className="swatch">
                <div
                  className="swatch__chip"
                  style={{ background: palette[path] }}
                />
                <div className="swatch__meta">
                  <strong>{label}</strong>
                  <code>{path}</code>
                  <span>{palette[path]}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="components" className="docs-section">
          <h2>Components</h2>
          <p className="docs-section__lede">
            Start with these primitives — compose them into product flows.
          </p>

          <div className="component-grid">
            <Card
              title="Buttons"
              description="Primary actions, quiet alternatives, and destructive paths."
              footer={
                <>
                  <Button size="sm">Primary</Button>
                  <Button size="sm" variant="secondary">
                    Secondary
                  </Button>
                  <Button size="sm" variant="ghost">
                    Ghost
                  </Button>
                </>
              }
            >
              <div className="inline-row">
                <Badge tone="brand">Action</Badge>
                <Badge tone="danger">Destructive</Badge>
              </div>
            </Card>

            <Card
              title="Inputs"
              description="Labeled fields with hint and error messaging built in."
            >
              <TextField
                label="Workspace name"
                placeholder="Acme Studio"
                hint="Shown on shared links and invoices."
              />
              <TextField
                label="Invite email"
                type="email"
                defaultValue="not-an-email"
                error="Enter a valid email address."
              />
            </Card>

            <Card
              interactive
              title="Interactive card"
              description="Use when the whole surface is the control — not just a wrapper."
              footer={<Button size="sm">Open pattern</Button>}
            >
              <div className="inline-row">
                <Badge tone="success">Ready</Badge>
                <Badge tone="info">v0.1</Badge>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <footer className="docs-footer">
        <p>NDA Design System · @nda/tokens · @nda/react</p>
      </footer>
    </div>
  );
}
