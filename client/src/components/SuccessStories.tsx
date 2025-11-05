import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import gardenImage from "@assets/generated_images/Backyard_vegetable_garden_success_d30c3cc0.png";
import livingRoomImage from "@assets/generated_images/DIY_painted_living_room_717f073b.png";
import smartHomeImage from "@assets/generated_images/Smart_home_automation_setup_0c790808.png";

const stories = [
  {
    image: gardenImage,
    title: "From Bare Yard to Thriving Garden",
    description:
      "Connected with local gardeners who helped me transform my backyard into a productive vegetable garden. The support and knowledge sharing has been incredible!",
    author: "Maria G.",
  },
  {
    image: livingRoomImage,
    title: "DIY Living Room Makeover",
    description:
      "Found a group of DIY enthusiasts who guided me through my first major home project. Saved thousands and made great friends in the process.",
    author: "Tom R.",
  },
  {
    image: smartHomeImage,
    title: "Smart Home Journey",
    description:
      "The smart home community helped me automate my entire house. Now I share my setup to help other homeowners embrace the technology.",
    author: "Alex P.",
  },
];

export function SuccessStories() {
  return (
    <section id="stories" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-serif font-bold" data-testid="text-stories-heading">
            Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real homeowners, real transformations. See what our community has
            accomplished together.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={story.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all h-full">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover"
                    data-testid={`img-story-${index}`}
                  />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-semibold" data-testid={`text-story-title-${index}`}>
                    {story.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    "{story.description}"
                  </p>
                  <p className="text-sm font-medium text-primary">
                    — {story.author}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
