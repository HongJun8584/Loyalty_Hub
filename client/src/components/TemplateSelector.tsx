import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Grid3x3, Map, Image, Calendar, CreditCard } from "lucide-react";

interface Template {
  id: string;
  name: string;
  description: string;
  icon: typeof Grid3x3;
  features: {
    tasks: boolean;
    news: boolean;
    events: boolean;
    ads: boolean;
    video: boolean;
  };
}

const templates: Template[] = [
  {
    id: "classic",
    name: "Classic Progress",
    description: "Clear stamp grid + points bar",
    icon: Grid3x3,
    features: { tasks: true, news: false, events: false, ads: false, video: false }
  },
  {
    id: "journey",
    name: "Journey Map",
    description: "Gamified map path with nodes",
    icon: Map,
    features: { tasks: true, news: false, events: true, ads: false, video: false }
  },
  {
    id: "hero",
    name: "Hero Grid",
    description: "Media-first hero + task grid",
    icon: Image,
    features: { tasks: true, news: true, events: true, ads: true, video: true }
  },
  {
    id: "event",
    name: "Event Focus",
    description: "Events/news center stage",
    icon: Calendar,
    features: { tasks: true, news: true, events: true, ads: false, video: true }
  },
  {
    id: "wallet",
    name: "Wallet Card",
    description: "Digital membership card",
    icon: CreditCard,
    features: { tasks: true, news: false, events: true, ads: true, video: false }
  }
];

interface TemplateSelectorProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function TemplateSelector({ selectedId, onSelect }: TemplateSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
      {templates.map((template) => {
        const Icon = template.icon;
        const isSelected = selectedId === template.id;
        
        return (
          <Card
            key={template.id}
            className={cn(
              "p-4 cursor-pointer transition-all hover-elevate active-elevate-2",
              isSelected && "ring-2 ring-primary"
            )}
            onClick={() => onSelect(template.id)}
            data-testid={`template-${template.id}`}
          >
            <div className="flex flex-col items-center text-center gap-2">
              <div className={cn(
                "w-12 h-12 rounded-lg flex items-center justify-center transition-colors",
                isSelected ? "bg-primary text-primary-foreground" : "bg-muted"
              )}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{template.name}</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {template.description}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
