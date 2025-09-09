import * as React from "react";

import { VersionSwitcher } from "@/components/version-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  ClipboardCheck,
  Container,
  GaugeCircle,
  Layers,
  TableOfContents,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

// This is sample data.
const data = {
  versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
  navMain: [
    {
      url: "#",
      items: [
        {
          title: "Dashboard",
          url: "/",
          icon: <GaugeCircle />,
        },
        {
          title: "Spesification Group",
          url: "#",
          icon: <Layers />,
        },
        {
          title: "Work Order Master",
          url: "#",
          icon: <TableOfContents />,
        },
        {
          title: "Checklist",
          url: "#",
          icon: <ClipboardCheck />,
        },
        {
          title: "Dry Docks",
          url: "/dry-docks",
          icon: <Container />,
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const location = useLocation();
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <VersionSwitcher />
      </SidebarHeader>
      <SidebarContent>
        {/* We create a SidebarGroup for each parent. */}
        {data.navMain.map((item, index) => (
          <SidebarGroup key={index + 1}>
            {/* <SidebarGroupLabel>{item.title}</SidebarGroupLabel> */}
            <SidebarGroupContent>
              <SidebarMenu>
                {item.items.map((item) => {
                  const isActive =
                    item.url === "/"
                      ? location.pathname === "/"
                      : location.pathname.startsWith(item.url);

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <Link
                          to={item.url}
                          className={`flex gap-3 px-3 py-2 rounded-md ${
                            isActive
                              ? "bg-blue-600 text-muted"
                              : "text-gray-300 hover:bg-blue-500 hover:text-muted"
                          }`}
                        >
                          <div>{item.icon}</div>
                          <div>{item.title}</div>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
