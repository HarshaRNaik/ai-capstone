import Link from "next/link";

const navigationItems = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Tasks", href: "/tasks" },
  { name: "Calendar", href: "/calendar" },
  { name: "Notes", href: "/notes" },
  { name: "AI Assistant", href: "/ai-assistant" },
  { name: "Settings", href: "/settings" },
  { name: "Health", href: "/health" },
];

export function Navigation() {
  return (
    <nav className="border-b border-border">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <Link
          href="/dashboard"
          className="text-xl font-bold"
        >
          Student Planner
        </Link>

        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium hover:underline"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}