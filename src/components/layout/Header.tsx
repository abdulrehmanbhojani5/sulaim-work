"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Smile, X } from "lucide-react";
import { clinic } from "@/data/clinic";
import { mainNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-transparent bg-white/90 backdrop-blur-md transition-shadow",
        scrolled && "border-border shadow-sm"
      )}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint text-teal">
            <Smile className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold uppercase tracking-[0.12em] text-navy">
              Smile Dental
            </span>
            <span className="block text-xs font-medium text-muted">
              Clinic · DHA Karachi
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {mainNavigation.map((item) => {
            if (item.children) {
              return (
                <div key={item.href} className="relative group">
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold text-navy transition hover:bg-mint/70",
                      pathname.startsWith("/services") && "bg-mint/70 text-teal-dark"
                    )}
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4" />
                  </Link>
                  <div className="invisible absolute left-0 top-full z-50 min-w-[14rem] translate-y-2 rounded-2xl border border-border bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-1 group-hover:opacity-100">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-xl px-3 py-2 text-sm font-medium text-text hover:bg-mint/60"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-semibold text-navy transition hover:bg-mint/70",
                  active && "bg-mint/70 text-teal-dark"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link href="/appointment" className="btn-primary !py-2.5 !text-sm">
            Book Appointment
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-navy lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-white lg:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {mainNavigation.map((item) => (
                <div key={item.href}>
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-base font-semibold text-navy"
                        onClick={() => setServicesOpen((v) => !v)}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition",
                            servicesOpen && "rotate-180"
                          )}
                        />
                      </button>
                      {servicesOpen
                        ? item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="ml-3 block rounded-xl px-3 py-2 text-sm font-medium text-muted"
                            >
                              {child.label}
                            </Link>
                          ))
                        : null}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="block rounded-xl px-3 py-3 text-base font-semibold text-navy"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <Link href="/appointment" className="btn-primary mt-2 w-full">
                Book Appointment
              </Link>
              <p className="px-3 pt-2 text-xs text-muted">
                {clinic.address.full}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
