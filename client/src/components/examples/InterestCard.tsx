import { InterestCard } from "../InterestCard";
import { Leaf } from "lucide-react";

export default function InterestCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <InterestCard
        icon={Leaf}
        title="Gardening"
        description="Grow your green thumb with fellow garden enthusiasts. Share tips, seeds, and success stories."
      />
    </div>
  );
}
