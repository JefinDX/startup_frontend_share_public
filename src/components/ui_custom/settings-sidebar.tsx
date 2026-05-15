"use client";

import * as React from "react";
import {
  BadgeAlert,
  BellRing,
  Globe,
  HardDrive,
  KeyRound,
  LayoutGrid,
  Lock,
  Search,
  Settings,
  Smartphone,
  User,
  Wifi,
} from "lucide-react";

import { Label } from "@/components/ui/label";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const settingsGroups = [
  {
    title: "Network & Internet",
    items: [
      { title: "WiFi", icon: Wifi, url: "#wifi" },
      { title: "Mobile Network", icon: Smartphone, url: "#mobile" },
      { title: "Internet Settings", icon: Globe, url: "#internet" },
    ],
  },
  {
    title: "Connected Devices",
    items: [
      { title: "Bluetooth", icon: HardDrive, url: "#bluetooth" },
      { title: "Connected Apps", icon: LayoutGrid, url: "#apps" },
    ],
  },
  {
    title: "Apps & Notifications",
    items: [
      { title: "App Permissions", icon: BadgeAlert, url: "#permissions" },
      { title: "Notifications", icon: BellRing, url: "#notifications" },
    ],
  },
  {
    title: "Security",
    items: [
      { title: "Security Status", icon: Lock, url: "#security" },
      { title: "Screen Lock", icon: KeyRound, url: "#screen-lock" },
    ],
  },
  {
    title: "Account",
    items: [
      { title: "Your Profile", icon: User, url: "#profile" },
      { title: "System Settings", icon: Settings, url: "#system" },
    ],
  },
];

export function SettingsSidebar() {
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredGroups = React.useMemo(() => {
    if (!searchQuery) return settingsGroups;

    return settingsGroups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [searchQuery]);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <form>
            <SidebarGroup className="py-2">
              <SidebarGroupContent className="relative">
                <Label htmlFor="search" className="sr-only">
                  Search settings
                </Label>
                <SidebarInput
                  id="search"
                  placeholder="Search settings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8"
                />
                <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 select-none opacity-50" />
              </SidebarGroupContent>
            </SidebarGroup>
          </form>
        </SidebarHeader>
        <SidebarContent>
          {filteredGroups.map((group) => (
            <SidebarGroup key={group.title}>
              <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <a href={item.url}>
                          <item.icon className="mr-2" />
                          {item.title}
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <h1 className="text-lg font-semibold">Settings</h1>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
            <p>
              Select a setting from the sidebar to view and edit its options.
            </p>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
