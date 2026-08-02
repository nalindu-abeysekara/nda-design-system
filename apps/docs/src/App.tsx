import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
  useTheme,
} from "@nda/react";

const colorSwatches = [
  ["Background", "--background"],
  ["Foreground", "--foreground"],
  ["Primary", "--primary"],
  ["Secondary", "--secondary"],
  ["Muted", "--muted"],
  ["Destructive", "--destructive"],
] as const;

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="docs min-h-screen bg-background text-foreground">
      <header className="docs-hero relative flex min-h-screen flex-col overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 10% 0%, color-mix(in oklch, var(--primary) 22%, transparent), transparent 55%), radial-gradient(90% 70% at 90% 20%, color-mix(in oklch, var(--chart-2) 18%, transparent), transparent 50%)",
          }}
          aria-hidden="true"
        />
        <nav className="relative z-10 flex items-center justify-between px-6 py-5">
          <span className="text-xl font-semibold tracking-tight">NDA</span>
          <div className="flex items-center gap-4">
            <a className="text-sm text-muted-foreground hover:text-foreground" href="#foundations">
              Foundations
            </a>
            <a className="text-sm text-muted-foreground hover:text-foreground" href="#components">
              Components
            </a>
            <Button size="sm" variant="ghost" onClick={toggleTheme}>
              {theme === "light" ? "Dark" : "Light"}
            </Button>
          </div>
        </nav>
        <div className="relative z-10 flex flex-1 flex-col justify-center px-6 pb-16 pt-8">
          <p className="mb-4 text-6xl font-bold tracking-tight text-primary md:text-7xl">NDA</p>
          <h1 className="max-w-[18ch] text-3xl font-semibold tracking-tight md:text-4xl">
            Design system powered by shadcn preset b5J5QtDBQ.
          </h1>
          <p className="mt-4 max-w-[36ch] text-lg text-muted-foreground">
            Nova + zinc + blue tokens, Lucide icons, and a full React component gallery in Storybook.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              onClick={() =>
                document.getElementById("components")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore components
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                document.getElementById("foundations")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View foundations
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <section id="foundations" className="space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight">Foundations</h2>
          <p className="max-w-md text-muted-foreground">
            Semantic CSS variables from the shadcn preset resolve in light and dark modes.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {colorSwatches.map(([label, token]) => (
              <div key={token} className="space-y-3">
                <div
                  className="aspect-[1.2] rounded-md border shadow-sm"
                  style={{ background: `var(${token})` }}
                />
                <div className="space-y-0.5 text-xs">
                  <strong className="text-sm">{label}</strong>
                  <code className="block text-muted-foreground">{token}</code>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="components" className="mt-16 space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight">Components</h2>
          <p className="max-w-md text-muted-foreground">
            shadcn primitives from `@nda/react` — open Storybook for the full set.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
                <CardDescription>Primary actions and quiet alternatives.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge>Action</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </CardContent>
              <CardFooter className="gap-2">
                <Button size="sm">Primary</Button>
                <Button size="sm" variant="secondary">
                  Secondary
                </Button>
                <Button size="sm" variant="ghost">
                  Ghost
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Inputs</CardTitle>
                <CardDescription>Labeled fields with the preset chrome.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="workspace">Workspace name</Label>
                  <Input id="workspace" placeholder="Acme Studio" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Invite email</Label>
                  <Input id="email" type="email" placeholder="you@example.com" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Storybook</CardTitle>
                <CardDescription>Browse every installed component locally.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Run <code>npm run storybook</code> for interactive examples with light/dark toggle.
                </p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="outline">
                  npm run storybook
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>
      </main>

      <footer className="px-6 py-10 text-center text-sm text-muted-foreground">
        NDA Design System · @nda/react · preset b5J5QtDBQ
      </footer>
    </div>
  );
}
