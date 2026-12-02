
"use client";

import Link from "next/link";
import { Moon, Sun, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "../ui/shared/logo";
import { authClient, useSession } from "@/lib/auth-client";

export default function Navbar() {
  const [theme, setTheme] = useState("light");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { data: session, isPending } = useSession();
  const router = useRouter();

  const user = session?.user;
  const role = user?.role;
  const dashboardLink =
  role === "admin"
    ? "/admin"
    : role === "vendor"
      ? "/vendor"
      : role === "customer"
        ? "/customer"
        : null;

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    document.documentElement.classList.toggle("dark");
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    setIsMenuOpen(false);
    router.refresh();
  };

  return (
    <nav className="w-full border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="font-medium hover:text-brand">
            Home
          </Link>

          <Link href="/menu" className="font-medium hover:text-brand">
            Menu
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-lg p-2 hover:bg-muted"
          >
            {theme === "light" ? (
              <Moon size={20} />
            ) : (
              <Sun size={20} />
            )}
          </button>

          {isPending ? (
            <span className="text-sm text-muted-foreground">
              Loading...
            </span>
          ) : user ? (
            <>
              <div className="flex items-center gap-3">
  {user.image ? (
    <img
      src={user.image}
      alt={user.name}
      className="h-10 w-10 rounded-full object-cover"
    />
  ) : (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
      {user.name?.charAt(0).toUpperCase() || "U"}
    </div>
  )}

  <div className="text-right">
    <p className="text-sm font-semibold">{user.name}</p>

    {dashboardLink ? (
      <Link
        href={dashboardLink}
        className="text-xs capitalize text-muted-foreground hover:text-brand"
      >
        {role}
      </Link>
    ) : (
      <p className="text-xs capitalize text-muted-foreground">
        {role}
      </p>
    )}
  </div>
</div>

              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/sign-in" className="font-medium hover:text-brand">
                Sign In
              </Link>

              <Link
                href="/sign-up"
                className="rounded-lg bg-brand px-5 py-2 text-white hover:bg-brand-dark"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="flex flex-col gap-4 border-t border-border px-4 py-4 md:hidden">
          <Link href="/" onClick={() => setIsMenuOpen(false)}>
            Home
          </Link>

          <Link href="/menu" onClick={() => setIsMenuOpen(false)}>
            Menu
          </Link>

          <button onClick={toggleTheme} className="flex items-center gap-2">
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            Toggle theme
          </button>

          {isPending ? (
            <p className="text-sm text-muted-foreground">Loading...</p>
          ) : user ? (
            <>
              <div className="flex items-center gap-3">
  {user.image ? (
    <img
      src={user.image}
      alt={user.name}
      className="h-10 w-10 rounded-full object-cover"
    />
  ) : (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
      {user.name?.charAt(0).toUpperCase() || "U"}
    </div>
  )}

  <div>
    {dashboardLink ? (
  <Link
    href={dashboardLink}
    onClick={() => setIsMenuOpen(false)}
    className="text-xs capitalize text-muted-foreground hover:text-brand"
  >
    {role}
  </Link>
) : (
  <p className="text-xs capitalize text-muted-foreground">
    {role}
  </p>
)}
  </div>
</div>

              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 text-left"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>

              <Link
                href="/sign-up"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
