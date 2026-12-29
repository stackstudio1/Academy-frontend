import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { LucideIcon, ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";
import { useNavigation } from "../../context/NavigationContext";
import { NavbarDropdown, DropdownSectionId } from "../layout/NavbarDropdown";

export interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
  dropdownId?: DropdownSectionId;
}

export interface NavBarProps {
  items: NavItem[];
  className?: string;
  /**
   * 'floating' matches the standalone 21st.dev fixed positioning (bottom on mobile, top on desktop).
   * 'inline' embeds the tubelight pill bar directly inside an existing header layout.
   */
  variant?: "floating" | "inline";
  /**
   * Unique Framer Motion layoutId for the tubelight lamp indicator so multiple instances don't conflict.
   */
  lampLayoutId?: string;
}

export function NavBar({
  items,
  className,
  variant = "floating",
  lampLayoutId = "lamp",
}: NavBarProps) {
  const { path, navigate } = useNavigation();
  const [activeTab, setActiveTab] = useState(items[0]?.name || "");
  const [isMobile, setIsMobile] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownSectionId | null>(null);

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Sync activeTab with current route path
  useEffect(() => {
    const matched = items.find((item) => {
      if (item.url === "/") return path === "/" || path === "";
      return path.startsWith(item.url);
    });
    if (matched) {
      setActiveTab(matched.name);
    }
    setOpenDropdown(null);
  }, [path, items]);

  // Outside click handler for dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = (dropdownId?: DropdownSectionId) => {
    if (isMobile) return;
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (dropdownId) {
      setOpenDropdown(dropdownId);
    } else {
      setOpenDropdown(null);
    }
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 160);
  };

  const handleNavigate = (url: string, name?: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (name) setActiveTab(name);
    setOpenDropdown(null);
    navigate(url);
  };

  const handleItemClick = (e: React.MouseEvent, item: NavItem) => {
    e.preventDefault();
    if (!isMobile && item.dropdownId) {
      if (openDropdown === item.dropdownId) {
        handleNavigate(item.url, item.name);
      } else {
        setActiveTab(item.name);
        setOpenDropdown(item.dropdownId);
      }
    } else {
      handleNavigate(item.url, item.name);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        variant === "floating"
          ? "fixed bottom-0 sm:top-0 left-1/2 -translate-x-1/2 z-50 mb-6 sm:pt-6"
          : "relative z-40",
        className
      )}
    >
      <div className="flex items-center gap-1 xl:gap-1.5 bg-[var(--color-surface)]/85 border border-[var(--color-border)] backdrop-blur-lg py-1.5 px-1.5 rounded-full shadow-lg">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;
          const hasDropdown = Boolean(item.dropdownId) && variant === "inline";
          const isDropdownOpen = hasDropdown && openDropdown === item.dropdownId;

          return (
            <div
              key={item.name}
              className="relative shrink-0"
              onMouseEnter={() => hasDropdown ? handleMouseEnter(item.dropdownId) : handleMouseEnter(undefined)}
              onMouseLeave={hasDropdown ? handleMouseLeave : undefined}
            >
              <a
                href={item.url}
                aria-haspopup={hasDropdown ? "menu" : undefined}
                aria-expanded={hasDropdown ? isDropdownOpen : undefined}
                onClick={(e) => handleItemClick(e, item)}
                onKeyDown={(e) => {
                  if (hasDropdown && e.key === "ArrowDown") {
                    e.preventDefault();
                    setOpenDropdown(item.dropdownId!);
                  }
                }}
                className={cn(
                  "relative inline-flex items-center gap-1 cursor-pointer text-xs xl:text-sm font-semibold px-3.5 xl:px-4 py-2 rounded-full transition-colors whitespace-nowrap select-none",
                  "text-[var(--color-heading)]/85 hover:text-[var(--color-brand-text)]",
                  (isActive || isDropdownOpen) &&
                    "bg-[var(--color-accent-tint)] text-[var(--color-brand-text)]"
                )}
              >
                <span className={cn(variant === "floating" ? "hidden md:inline" : "inline")}>
                  {item.name}
                </span>
                {variant === "floating" && (
                  <span className="md:hidden">
                    <Icon size={18} strokeWidth={2.5} />
                  </span>
                )}
                {hasDropdown && (
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-200",
                      isDropdownOpen
                        ? "rotate-180 text-[var(--color-brand-text)]"
                        : "text-[var(--color-text)]"
                    )}
                  />
                )}

                {isActive && (
                  <motion.div
                    layoutId={lampLayoutId}
                    className="absolute inset-0 w-full bg-[var(--color-primary)]/10 rounded-full -z-10"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                  >
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-[var(--color-primary)] rounded-t-full">
                      <div className="absolute w-12 h-6 bg-[var(--color-primary)]/30 rounded-full blur-md -top-2 -left-2" />
                      <div className="absolute w-8 h-6 bg-[var(--color-primary)]/30 rounded-full blur-md -top-1" />
                      <div className="absolute w-4 h-4 bg-[var(--color-primary)]/30 rounded-full blur-sm top-0 left-2" />
                    </div>
                  </motion.div>
                )}
              </a>

              {hasDropdown && item.dropdownId && (
                <NavbarDropdown
                  id={item.dropdownId}
                  isOpen={isDropdownOpen}
                  onClose={() => setOpenDropdown(null)}
                  onNavigate={(href) => handleNavigate(href, item.name)}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
