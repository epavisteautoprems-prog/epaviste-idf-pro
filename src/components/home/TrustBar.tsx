import { AwardIcon, CheckIcon, ClockIcon, ShieldIcon } from "@/components/ui/Icons";

const items = [
  { Icon: ShieldIcon, label: "Agréé Préfecture", sub: "Filière VHU officielle" },
  { Icon: CheckIcon, label: "Membre FEDEREC", sub: "Fédération du recyclage" },
  { Icon: AwardIcon, label: "Certificat de destruction", sub: "Remis à l’enlèvement" },
  { Icon: ClockIcon, label: "7j/7 de 7 h à 22 h", sub: "Dans les 8 départements" },
];

export function TrustBar() {
  return (
    <div className="border-b border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-6 md:grid-cols-4">
        {items.map(({ Icon, label, sub }) => (
          <div key={label} className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <Icon size={20} />
            </span>
            <span>
              <span className="block text-sm font-semibold text-primary">{label}</span>
              <span className="block text-xs text-neutral-600">{sub}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
