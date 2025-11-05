import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface InterestCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

export function InterestCard({
  icon: Icon,
  title,
  description,
  delay = 0,
}: InterestCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <Card
        className="p-6 h-full hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer"
        data-testid={`card-interest-${title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold" data-testid={`text-title-${title.toLowerCase().replace(/\s+/g, "-")}`}>
            {title}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}
