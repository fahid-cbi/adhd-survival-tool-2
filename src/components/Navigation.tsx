import { Link, useLocation } from "@/lib/router-compat";
import { CircleDashed } from "lucide-react";
import { CartDrawer } from "./CartDrawer";

export function Navigation() {
  const location = useLocation();

  return (
    <nav className="w-full border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <CircleDashed
              className="w-6 h-6 text-primary absolute group-hover:animate-[spin_20s_linear_infinite]"
              strokeWidth={1.5}
            />
            <CircleDashed
              className="w-4 h-4 text-accent absolute group-hover:animate-[spin_15s_linear_infinite_reverse]"
              strokeWidth={1.5}
            />
          </div>
          <span className="text-xs tracking-[0.15em] uppercase text-primary font-medium hidden sm:inline-block">
            Modern Mom University
          </span>
        </Link>
        <div className="flex items-center gap-6 text-sm tracking-wide uppercase text-primary/70">
          <Link
            to="/"
            className={`transition-colors hover:text-primary ${location.pathname === "/" ? "text-primary font-medium" : ""}`}
          >
            Assessment
          </Link>
          <Link
            to="/products"
            className={`transition-colors hover:text-primary ${location.pathname === "/products" ? "text-primary font-medium" : ""}`}
          >
            Resources
          </Link>
          <CartDrawer />
        </div>
      </div>
    </nav>
  );
}
