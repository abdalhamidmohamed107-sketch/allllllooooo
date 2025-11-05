import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import womanAvatar from "@assets/generated_images/Profile_woman_homeowner_8a9bd078.png";
import manAvatar from "@assets/generated_images/Profile_man_homeowner_9e44c83a.png";
import youngManAvatar from "@assets/generated_images/Profile_young_man_homeowner_87747e60.png";

const members = [
  {
    name: "Sarah Mitchell",
    location: "Portland, OR",
    avatar: womanAvatar,
    interests: ["Gardening", "DIY Projects", "Interior Design"],
  },
  {
    name: "Michael Chen",
    location: "Austin, TX",
    avatar: manAvatar,
    interests: ["Smart Home", "Home Maintenance", "DIY Projects"],
  },
  {
    name: "James Rodriguez",
    location: "Seattle, WA",
    avatar: youngManAvatar,
    interests: ["Gardening", "Smart Home", "Local Meetups"],
  },
];

export function FeaturedMembers() {
  return (
    <section id="community" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-serif font-bold" data-testid="text-members-heading">
            Meet Your Community
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover homeowners in your area who share your interests and are
            ready to connect.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {members.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className="p-6 space-y-4 hover-elevate active-elevate-2 transition-all cursor-pointer"
                data-testid={`card-member-${member.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage
                      src={member.avatar}
                      alt={member.name}
                    />
                    <AvatarFallback>
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg" data-testid={`text-member-name-${index}`}>
                      {member.name}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {member.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {member.interests.map((interest) => (
                    <Badge
                      key={interest}
                      variant="secondary"
                      data-testid={`badge-interest-${interest.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
