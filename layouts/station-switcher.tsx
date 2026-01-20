"use client"

import * as React from "react"
import { ChevronsUpDown, LayoutDashboard } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/ui/sidebar"
import { getStations } from "@/lib/api"
import type { Station } from "@/lib/api"

export function StationSwitcher() {
  const { isMobile } = useSidebar()
  const router = useRouter()
  const pathname = usePathname()
  const stations = getStations() || []
  
  // Find the active station from the URL
  const getActiveStation = React.useCallback(() => {
    if (pathname.startsWith("/station/")) {
      const code = pathname.split("/station/")[1]
      return stations.find((s) => s.stationCode === code) || stations[0] || null
    }
    return stations[0] || null
  }, [pathname, stations])

  const [activeStation, setActiveStation] = React.useState<Station | null>(
    getActiveStation()
  )

  React.useEffect(() => {
    // Update the active station when pathname or stations change
    const currentStation = getActiveStation()
    if (currentStation) {
      setActiveStation(currentStation)
    }
  }, [pathname, stations, getActiveStation])

  if (!activeStation) {
    return null
  }

  const handleStationChange = (station: Station) => {
    setActiveStation(station)
    router.push(`/station/${station.stationCode}`)
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                <LayoutDashboard className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{activeStation.name}</span>
                <span className="truncate text-xs">{activeStation.stationCode}</span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-muted-foreground text-xs">
              Stations
            </DropdownMenuLabel>
            {stations.map((station, index) => (
              <DropdownMenuItem
                key={station.id}
                onClick={() => handleStationChange(station)}
                className="gap-2 p-2"
              >
                <div className="flex size-6 items-center justify-center rounded-md border">
                  <LayoutDashboard className="size-3.5 shrink-0" />
                </div>
                {station.name}
                <DropdownMenuShortcut>โ{index + 1}</DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}


