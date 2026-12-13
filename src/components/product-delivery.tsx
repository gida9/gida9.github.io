import { ClipboardList, Route, Target, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const focusAreas = [
  {
    title: "Product Management",
    icon: Target,
    accent: "text-pastel-rose",
    description: "Connecting business needs with useful, technically grounded product decisions.",
    items: ["Requirements & user needs", "Roadmaps & feature priorities", "Business-to-technical alignment"],
  },
  {
    title: "Technical Project Management",
    icon: Route,
    accent: "text-pastel-blue",
    description: "Bringing a development perspective to planning and delivering technical work.",
    items: ["Scope & delivery planning", "Milestones & dependencies", "Risks, issues & release readiness"],
  },
  {
    title: "Project Coordination",
    icon: ClipboardList,
    accent: "text-pastel-lilac",
    description: "Keeping communication, follow-ups, and project information connected.",
    items: ["Stakeholder communication", "Task & action-item follow-up", "Progress updates & documentation"],
  },
];

export function ProductDelivery() {
  return (
    <div className="mt-20 border-t border-border pt-12 text-foreground">
      <p className="font-mono text-xs uppercase text-pastel-lilac">Product · Delivery · Coordination</p>
      <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h3 className="font-display-syne text-3xl font-bold leading-tight md:text-4xl">Beyond the interface</h3>
          <p className="mt-4 text-sm leading-relaxed text-foreground/70">
            My work connects product thinking, front-end development, IT planning, and project coordination. I bring a technical perspective to turning business needs into clear priorities and connected delivery.
          </p>
        </div>
        <Button asChild variant="outline" className="shrink-0 self-start md:self-auto">
          <a href="#work">Explore my projects <ArrowUpRight /></a>
        </Button>
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {focusAreas.map(({ title, icon: Icon, accent, description, items }, index) => (
          <div key={title} className="group border-t border-border pt-6 transition-colors hover:border-ring motion-reduce:transition-none">
            <div className={`flex items-center justify-between ${accent}`}>
              <Icon className="h-6 w-6 transition-transform group-hover:-translate-y-1 motion-reduce:transform-none" aria-hidden="true" />
              <span className="font-mono text-xs">0{index + 1}</span>
            </div>
            <h4 className="mt-5 text-lg font-semibold leading-snug">{title}</h4>
            <p className="mt-3 min-h-16 text-sm leading-relaxed text-foreground/65">{description}</p>
            <p className="mt-5 font-mono text-xs uppercase text-foreground/50">Focus areas</p>
            <ul className="mt-3 space-y-3">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-foreground/85">
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${accent}`} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-10 border-y border-border py-6">
        <p className="font-mono text-xs uppercase text-pastel-mint">Technical context from my projects</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/70">
          Twsaa ERP connects finance, HR, attendance, and approval workflows. Employee Monitoring combines desktop applications, APIs, and an administration dashboard. DineQR brings ordering, kitchen, waiter, and cashier workflows into one platform.
        </p>
      </div>
    </div>
  );
}