import { NavLink as RouterNavLink, useLocation } from "@/lib/router-compat";
import { useRouterState } from "@tanstack/react-router";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

interface NavLinkCompatProps extends Omit<
  ComponentPropsWithoutRef<typeof RouterNavLink>,
  "className"
> {
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
  end?: boolean;
  caseSensitive?: boolean;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  (
    {
      className,
      activeClassName,
      pendingClassName,
      to,
      end,
      caseSensitive,
      ...props
    },
    ref,
  ) => {
    const location = useLocation();
    const destination = new URL(
      to,
      `https://router.invalid${location.pathname.endsWith("/") ? location.pathname : `${location.pathname}/`}`,
    ).pathname;
    const current = caseSensitive
      ? location.pathname
      : location.pathname.toLowerCase();
    const target = caseSensitive ? destination : destination.toLowerCase();
    const isActive =
      current === target ||
      (!end &&
        target !== "/" &&
        current.startsWith(`${target.replace(/\/$/, "")}/`));
    const isPending = useRouterState({
      select: (state) =>
        state.status === "pending" && state.location.pathname === destination,
    });
    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={cn(
          className,
          isActive && activeClassName,
          isPending && pendingClassName,
        )}
        {...props}
      />
    );
  },
);

NavLink.displayName = "NavLink";
export { NavLink };
