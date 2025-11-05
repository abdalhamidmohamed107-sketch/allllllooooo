import { Hammer, Leaf, Lightbulb, Palette, Users, Wrench } from "lucide-react";
import { InterestCard } from "./InterestCard";

const interests = [
  {
    icon: Leaf,
    title: "Gardening",
    description:
      "Grow your green thumb with fellow garden enthusiasts. Share tips, seeds, and success stories.",
  },
  {
    icon: Hammer,
    title: "DIY Projects",
    description:
      "From small fixes to major renovations, learn and share your home improvement journey.",
  },
  {
    icon: Palette,
    title: "Interior Design",
    description:
      "Create beautiful spaces together. Get inspiration and feedback on your design ideas.",
  },
  {
    icon: Lightbulb,
    title: "Smart Home",
    description:
      "Embrace home automation. Discuss the latest tech and smart solutions for modern living.",
  },
  {
    icon: Wrench,
    title: "Home Maintenance",
    description:
      "Keep your home in top shape. Exchange maintenance tips and find trusted advice.",
  },
  {
    icon: Users,
    title: "Local Meetups",
    description:
      "Connect in person with neighbors. Join local events and build your community.",
  },
];

export function InterestGrid() {
  return (
    <section id="interests" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-serif font-bold" data-testid="text-interests-heading">
            Discover Your Interests
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect with homeowners who share your passion. Join groups,
            exchange ideas, and grow together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {interests.map((interest, index) => (
            <InterestCard
              key={interest.title}
              icon={interest.icon}
              title={interest.title}
              description={interest.description}
              delay={index * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
