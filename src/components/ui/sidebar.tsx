import * as React from "react";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";
import {
  Home,
  Package,
  Users,
  ShoppingCart,
  Truck,
  BarChart2,
  Settings,
  Bell,
  LogOut,
} from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Sidebar({ className }: SidebarProps) {
  const { user, logout } = useAuth0();

  const navItems = [
    { icon: Home, label: "Dashboard", to: "/" },
    { icon: Package, label: "Products", to: "/products" },
    { icon: Users, label: "Suppliers", to: "/suppliers" },
    { icon: ShoppingCart, label: "Orders", to: "/orders" },
    { icon: Truck, label: "Shipping", to: "/shipping" },
    { icon: BarChart2, label: "Reports", to: "/reports" },
    { icon: Bell, label: "Alerts", to: "/alerts" },
    { icon: Settings, label: "Settings", to: "/settings" },
  ];

  return (
    <div className={cn("pb-12", className)}>
      <div className="space-y-4 py-4">
        <div className="px-4 py-2">
          <h2 className="mb-2 px-2 text-lg font-semibold">Inventory Pro</h2>
          <div className="space-y-1">
            {navItems.map((item, index) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors",
                    isActive ? "bg-accent text-accent-foreground" : "transparent"
                  )
                }
              >
                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center"
                >
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.label}
                </motion.div>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-auto px-4">
        <div className="flex items-center gap-4 rounded-lg bg-accent/50 p-4">
          <Avatar>
            <AvatarImage src={user?.picture} />
            <AvatarFallback>
              {user?.name?.split(" ").map((n) => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium">{user?.name}</span>
            <span className="text-xs text-muted-foreground">{user?.email}</span>
          </div>
          <button
            onClick={() => logout()}
            className="ml-auto rounded-full p-2 hover:bg-accent"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ScrollArea({
  className,
  children,
  ...props
}: ScrollAreaPrimitive.ScrollAreaProps) {
  return (
    <ScrollAreaPrimitive.Root
      className={cn("relative overflow-hidden", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport className="h-full w-full rounded-[inherit]">
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

export function ScrollBar() {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      className={cn(
        "flex touch-none select-none transition-colors",
        "data-[orientation=vertical]:w-2.5 data-[orientation=vertical]:border-l border-l-transparent",
        "data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:border-t border-t-transparent"
      )}
      orientation="vertical"
    >
      <ScrollAreaPrimitive.ScrollAreaThumb className="relative flex-1 rounded-full bg-border" />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  );
}