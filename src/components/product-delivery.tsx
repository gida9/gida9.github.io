import { Workflow, Sparkles, Target, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const focusAreas = [
  {
    title: "Product Management",
    icon: Target,
    accent: "text-pastel-rose",
    description: "Turning business needs into clear priorities and taking products from the first requirement to launch.",
    items: ["Requirements & user stories", "Roadmaps & release planning", "Stakeholder coordination & rollout"],
  },
  {
    title: "Workflow & Systems Design",
    icon: Workflow,
    accent: "text-pastel-blue",
    description: "Mapping how work really moves before anything is built, so the system fits the business.",
    items: ["Process mapping & system flows", "Roles, permissions & approvals", "Data and module structure"],
  },
  {
    title: "AI-Assisted Development",
    icon: Sparkles,
    accent: "text-pastel-lilac",
    description: "Building as a developer alongside AI, with prompt engineering, review and automated testing.",
    items: ["Prompt engineering", "AI code generation & review", "Automated testing before release"],
  },
];

export function ProductDelivery() {
  return (
    <div className="mt-20 border-t border-border pt-12 text-foreground">
      <p className="font-mono text-xs uppercase text-pastel-lilac">Product · Workflow · AI</p>
      <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h3 className="font-display-syne text-3xl font-bold leading-tight md:text-4xl">Beyond the interface</h3>
          <p className="mt-4 text-sm leading-relaxed text-foreground/70">
            I build business systems from scratch. I map the workflow first, define the product around it, then build and test it as a developer working alongside AI, keeping business and technical teams aligned from planning to launch.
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
          Twsaa ERP brings Operations, HR, Accounting and CRM into one system. TWSAA Monitor combines a Windows/macOS desktop app, a Laravel API and a bilingual Vue dashboard. DineQR connects ordering, kitchen, waiter, Drive-Thru and cashier workflows in one platform.
        </p>
      </div>
    </div>
  );
}