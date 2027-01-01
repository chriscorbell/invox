import { FileText, Settings2, Users } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { NavItem, ThemePicker, Toaster } from "@chriscorbell/motif";

const nav = [
  { to: "/", label: "Invoices", icon: FileText },
  { to: "/clients", label: "Clients", icon: Users },
  { to: "/settings", label: "Settings", icon: Settings2 },
];

export default function App() {
  const { pathname } = useLocation();
  const items = nav.map(({ to, icon: Icon, label }) => {
    const active =
      to === "/" ? pathname === "/" || pathname.startsWith("/invoices") : pathname.startsWith(to);
    return (
      <NavItem key={to} asChild>
        <Link to={to} aria-current={active ? "page" : undefined}>
          <Icon aria-hidden="true" />
          {label}
        </Link>
      </NavItem>
    );
  });

  return (
    <div className="flex min-h-[100dvh]">
      <aside className="app-rail fixed inset-y-0 left-0 z-30 w-56 border-r border-border max-md:hidden">
        <div className="flex h-[60px] items-center gap-3 border-b border-border px-5">
          <div className="flex size-6 items-center justify-center rounded-md bg-primary font-mono text-sm font-bold text-primary-foreground">
            i
          </div>
          <span className="flex-1 text-base font-semibold tracking-tight">invox</span>
          <ThemePicker />
        </div>
        <nav className="grid gap-1 px-3 py-4">{items}</nav>
      </aside>
      <nav className="app-mobile fixed inset-x-0 bottom-0 z-30 flex items-center justify-around gap-1 border-t border-border p-2 md:hidden">
        {items}
        <ThemePicker />
      </nav>
      <main className="min-w-0 flex-1 md:pl-56">
        <div className="mx-auto w-full max-w-4xl px-4 py-8 pb-24 md:px-8 md:py-10">
          <Outlet />
        </div>
      </main>
      <Toaster position="bottom-right" />
    </div>
  );
}
