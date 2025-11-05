import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-lg border-b"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Home className="h-6 w-6 text-primary" />
            <span className="text-xl font-serif font-semibold">
              HomeConnect
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a
              href="#interests"
              className="text-sm font-medium hover-elevate px-3 py-2 rounded-md transition-colors"
              data-testid="link-interests"
            >
              Interests
            </a>
            <a
              href="#community"
              className="text-sm font-medium hover-elevate px-3 py-2 rounded-md transition-colors"
              data-testid="link-community"
            >
              Community
            </a>
            <a
              href="#stories"
              className="text-sm font-medium hover-elevate px-3 py-2 rounded-md transition-colors"
              data-testid="link-stories"
            >
              Stories
            </a>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              className="hidden md:inline-flex"
              data-testid="button-sign-in"
            >
              Sign In
            </Button>
            <Button
              className="hidden md:inline-flex"
              data-testid="button-get-started"
            >
              Get Started
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t overflow-hidden"
          >
            <div className="px-6 py-4 space-y-3">
              <a
                href="#interests"
                className="block text-sm font-medium hover-elevate px-3 py-2 rounded-md"
                data-testid="link-mobile-interests"
              >
                Interests
              </a>
              <a
                href="#community"
                className="block text-sm font-medium hover-elevate px-3 py-2 rounded-md"
                data-testid="link-mobile-community"
              >
                Community
              </a>
              <a
                href="#stories"
                className="block text-sm font-medium hover-elevate px-3 py-2 rounded-md"
                data-testid="link-mobile-stories"
              >
                Stories
              </a>
              <Button
                variant="ghost"
                className="w-full justify-start"
                data-testid="button-mobile-sign-in"
              >
                Sign In
              </Button>
              <Button
                className="w-full"
                data-testid="button-mobile-get-started"
              >
                Get Started
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
