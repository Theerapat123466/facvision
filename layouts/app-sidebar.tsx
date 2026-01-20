"use client"

import * as React from "react"
import {
  FileText,
  LayoutDashboard,
  Building2,
  Users,
  Settings,
} from "lucide-react"
import { usePathname } from "next/navigation"

import { NavMain } from "@/layouts/nav-main"
import { NavUser } from "@/layouts/nav-user"
import { StationSwitcher } from "@/layouts/station-switcher"
import { TeamSwitcher } from "@/layouts/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/ui/sidebar"
import { getUserRole } from "@/lib/helpers"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const userRole = getUserRole()
  const pathname = usePathname()
  const [stationCode, setStationCode] = React.useState<string | null>(null)

  // Extract station code from pathname (e.g., /station/PD002_CM_ETWS/dashboard -> PD002_CM_ETWS)
  React.useEffect(() => {
    if (pathname.startsWith("/station/")) {
      const code = pathname.split("/station/")[1]?.split("/")[0]
      setStationCode(code || null)
    } else {
      setStationCode(null)
    }
  }, [pathname])

  // Menu for SUPER_ADMIN
  const superAdminMenu = [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
      isActive: true,
      items: [
        {
          title: "Overview",
          url: "/dashboard",
        },
        {
          title: "Analytics",
          url: "/dashboard/analytics",
        },
      ],
    },
    {
      title: "Stations",
      url: "#",
      icon: Building2,
      items: [
        {
          title: "All Stations",
          url: "/dashboard/stations",
        },
        {
          title: "Add Station",
          url: "/dashboard/stations/add",
        },
      ],
    },
    {
      title: "Users",
      url: "#",
      icon: Users,
      items: [
        {
          title: "All Users",
          url: "/dashboard/users",
        },
        {
          title: "Add User",
          url: "/dashboard/users/add",
        },
      ],
    },
    {
      title: "Reports",
      url: "#",
      icon: FileText,
      items: [
        {
          title: "Report Daily",
          url: "/reports",
        },
        {
          title: "Report Monthly",
          url: "/reports/monthly",
        },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings,
      items: [
        {
          title: "System Settings",
          url: "/dashboard/settings",
        },
        {
          title: "Configuration",
          url: "/dashboard/config",
        },
      ],
    },
  ]

  // Menu for ADMIN
  const adminMenu = [
    {
      title: "Station",
      url: "#",
      icon: Building2,
      isActive: true,
      items: [
        {
          title: "Dashboard",
          url: "/station",
        },
        {
          title: "Monitoring",
          url: "/station/monitoring",
        },
      ],
    },
    {
      title: "Reports",
      url: "#",
      icon: FileText,
      items: [
        {
          title: "Report Daily",
          url: stationCode ? `/station/${stationCode}/reports` : "/station",
        },
        {
          title: "Report Monthly",
          url: stationCode ? `/station/${stationCode}/reports?tab=monthly` : "/station",
        },
      ],
    },
  ]

  const menuItems = userRole === "SUPER_ADMIN" ? superAdminMenu : adminMenu

  // Team data for Super Admin
  const teams = [
    {
      name: "UU SCADA",
      logo: LayoutDashboard,
      plan: "Super Admin",
    },
  ]

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        {userRole === "SUPER_ADMIN" ? (
          <TeamSwitcher teams={teams} />
        ) : (
          <StationSwitcher />
        )}
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={menuItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

