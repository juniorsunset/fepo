"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/kesfet", label: "Keşfet" },
  { href: "/profil", label: "Profil" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/profil") {
    return pathname === "/profil" || pathname.startsWith("/profil/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({
  variant,
}: {
  variant: "sidebar" | "bottom";
}) {
  const pathname = usePathname();
  return <NavList variant={variant} pathname={pathname} />;
}

export function NavLinksFallback({
  variant,
}: {
  variant: "sidebar" | "bottom";
}) {
  return <NavList variant={variant} pathname="" />;
}

function NavList({
  variant,
  pathname,
}: {
  variant: "sidebar" | "bottom";
  pathname: string;
}) {
  return (
    <ul
      className={
        variant === "bottom"
          ? "grid grid-cols-3"
          : "flex flex-col gap-1"
      }
    >
      {items.map((item) => {
        const active = pathname ? isActive(pathname, item.href) : false;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className={
                variant === "bottom"
                  ? `flex min-h-14 flex-col items-center justify-center text-sm ${
                      active ? "font-semibold text-navy" : "text-muted"
                    }`
                  : `flex items-center rounded-xl px-3 py-2.5 text-[15px] transition ${
                      active
                        ? "bg-paper font-semibold text-navy"
                        : "text-ink hover:bg-paper"
                    }`
              }
            >
              {item.label}
              {variant === "bottom" && active ? (
                <span className="mt-1 h-0.5 w-6 rounded-full bg-yellow" />
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
