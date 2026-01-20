"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { logout, useAuthStore } from "@/lib/api";
import { useRouter, usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ProfileModal from "@/components/Profile/ProfileModal";
import ChangePasswordModal from "@/components/Profile/ChangePasswordModal";
import { Building2 } from "lucide-react";

export default function CustomNavbar() {
  const router = useRouter();
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);
  const stations = useAuthStore((state) => state.stations);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);

  // 📍 ดึง stationCode จาก URL path
  const currentStationCode = useMemo(() => {
    if (pathname?.startsWith("/station/")) {
      return pathname.split("/station/")[1]?.split("/")[0] || null;
    }
    return null;
  }, [pathname]);

  // 📍 ดึงชื่อ station ปัจจุบัน
  const currentStation = useMemo(() => {
    if (!stations || !currentStationCode) return null;
    return stations.find((s) => s.stationCode === currentStationCode);
  }, [stations, currentStationCode]);

  // 📍 เมื่อเปลี่ยน station
  const handleStationChange = (newStationCode: string) => {
    if (newStationCode === currentStationCode) return;

    // หา current page (overview, dashboard, master-data, reports)
    let currentPage = "overview"; // default
    if (pathname?.includes("/dashboard")) currentPage = "dashboard";
    else if (pathname?.includes("/master-data")) currentPage = "master-data";
    else if (pathname?.includes("/reports")) currentPage = "reports";
    else if (pathname?.includes("/overview")) currentPage = "overview";

    // Navigate ไปหน้าเดิมของ station ใหม่
    router.push(`/station/${newStationCode}/${currentPage}`);
  };

  const handleLogout = async () => {
    await logout();
  };

  // 📍 แสดง Station Selector เฉพาะ ADMIN ที่มี > 1 stations และอยู่ในหน้า /station/...
  const showStationSelector =
    user?.userRole === "ADMIN" &&
    stations &&
    stations.length > 1 &&
    pathname?.startsWith("/station/");

  return (
    <>
      {/* Background white bar - ensure it's visible */}
      <div
        className="bg-white w-full h-[8px] fixed top-0 left-0"
        style={{ zIndex: 999 }}
      />

      {/* Navbar with gradient - ensure it's above everything */}
      <nav className="navbar" style={{ zIndex: 1000 }}>
        <Link href="/dashboard" className="navbar-logo">
          <Image
            src="/factoryProLogo.svg"
            width={270}
            height={45}
            alt="logo"
            priority
          />
        </Link>

        <div className="navbar-img flex items-center gap-3">
          {/* 📍 Station Selector สำหรับ ADMIN */}
          {showStationSelector && (
            <Select
              value={currentStationCode || ""}
              onValueChange={handleStationChange}
            >
              <SelectTrigger className="w-[220px] bg-white/90 backdrop-blur-sm border-white/50 rounded-lg shadow-md text-black">
                <Building2 className="mr-2 h-4 w-4 text-black" />
                <SelectValue placeholder="เลือก Station">
                  {currentStation?.name || "เลือก Station"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent style={{ zIndex: 1001 }}>
                {stations?.map((station) => (
                  <SelectItem key={station.id} value={station.stationCode}>
                    {station.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="ml-3 rounded-full hover:opacity-80 w-[50px] h-[50px] flex items-center justify-center transition-opacity">
                <Image
                  src="/profileIcon.svg"
                  width={36}
                  height={35}
                  alt="user"
                />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-[200px] bg-[#f5f5f5] rounded-[10px] mt-2"
              align="end"
              style={{ zIndex: 1001 }}
            >
              <DropdownMenuItem
                onClick={() => setShowProfileModal(true)}
                className="text-black text-base cursor-pointer hover:bg-white relative pl-6"
              >
                <div className="absolute top-0 bottom-0 left-[5px] w-[2px] bg-black" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setShowChangePasswordModal(true)}
                className="text-black text-base cursor-pointer hover:bg-white relative pl-6 mt-1"
              >
                <div className="absolute top-0 bottom-0 left-[5px] w-[2px] bg-black" />
                Change Password
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleLogout}
                className="text-black text-base cursor-pointer hover:bg-white relative pl-6 mt-1"
              >
                <div className="absolute top-0 bottom-0 left-[5px] w-[2px] bg-black" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>

      <ProfileModal
        openModal={showProfileModal}
        onClose={() => setShowProfileModal(false)}
      />

      <ChangePasswordModal
        openModal={showChangePasswordModal}
        onClose={() => setShowChangePasswordModal(false)}
      />
    </>
  );
}
