import { Home, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Home className="h-6 w-6 text-primary" />
              <span className="text-xl font-serif font-semibold">
                HomeConnect
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Building communities, one homeowner at a time.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">About</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block transition-colors"
                  data-testid="link-footer-about"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block transition-colors"
                  data-testid="link-footer-team"
                >
                  Team
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block transition-colors"
                  data-testid="link-footer-careers"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Community</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block transition-colors"
                  data-testid="link-footer-guidelines"
                >
                  Guidelines
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block transition-colors"
                  data-testid="link-footer-events"
                >
                  Events
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover-elevate px-2 py-1 rounded-md inline-block transition-colors"
                  data-testid="link-footer-blog"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Stay Updated</h3>
            <p className="text-sm text-muted-foreground">
              Get the latest community news and tips.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                data-testid="input-newsletter"
              />
              <Button data-testid="button-newsletter">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            Made with care for homeowners everywhere
          </p>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              data-testid="button-social-facebook"
            >
              <Facebook className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              data-testid="button-social-twitter"
            >
              <Twitter className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              data-testid="button-social-instagram"
            >
              <Instagram className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              data-testid="button-social-linkedin"
            >
              <Linkedin className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
