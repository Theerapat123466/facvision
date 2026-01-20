"use client";

import { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getUserRole } from "@/lib/helpers";
import { Menu, X } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";

interface MenuItem {
  name: string;
  href: string;
  img: string;
}

export default function CustomSidebar() {
  const pathname = usePathname();
  const userRole = getUserRole();
  const { isMobileMenuOpen, isMobile, toggleMobileMenu, closeMobileMenu } =
    useSidebar();

  // เริ่มต้นด้วยการดึงค่าจาก localStorage ถ้ามี เพื่อป้องกันลิงก์ Report กระพริบเป็นค่า default
  const [stationCode, setStationCode] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("last_station_code");
    }
    return null;
  });

  // จัดการดึงและจำ Station Code
  useEffect(() => {
    if (pathname.startsWith("/station/")) {
      const code = pathname.split("/station/")[1]?.split("/")[0];
      if (code) {
        setStationCode(code);
        localStorage.setItem("last_station_code", code);
      }
    }
    // ไม่เซ็ตเป็น null เมื่ออยู่หน้าอื่น เพื่อให้ลิงก์ Report ยังจำค่าเดิมได้
  }, [pathname]);

  // ตรวจสอบสถานะ Active ของแต่ละเมนู
  const isActive = (href: string) => {
    if (!pathname) return false;

    // 🔐 รองรับทั้ง super-admin และ admin (station) paths
    // Overview: /overview หรือ /station/[code]/overview
    if (href === "/overview" || href.endsWith("/overview")) {
      return pathname === "/overview" || pathname.includes("/overview");
    }

    // Dashboard: /dashboard หรือ /station/[code]/dashboard
    if (href === "/dashboard" || href.endsWith("/dashboard")) {
      return (
        pathname.startsWith("/dashboard") || pathname.includes("/dashboard")
      );
    }

    // Master Data: /master-data หรือ /station/[code]/master-data
    if (href === "/master-data" || href.endsWith("/master-data")) {
      return (
        pathname.startsWith("/master-data") || pathname.includes("/master-data")
      );
    }

    // Reports: /reports หรือ /station/[code]/reports
    if (href.includes("/reports")) {
      return pathname.includes("/reports");
    }

    // System & User Info (SUPER_ADMIN only)
    if (href === "/system") return pathname.startsWith("/system");
    if (href === "/user-info") return pathname.startsWith("/user-info");

    // Station selection page
    if (href === "/station") {
      return pathname === "/station";
    }

    return pathname === href;
  };

  // ใช้ useMemo เพื่อป้องกันการคำนวณเมนูใหม่บ่อยๆ ลดอาการกระพริบของ UI
  const menuItems = useMemo(() => {
    if (userRole === "SUPER_ADMIN") {
      return [
        { name: "Overview", href: "/overview", img: "/sidebar/overview.png" },
        {
          name: "Dashboard",
          href: "/dashboard",
          img: "/sidebar/dashboard.png",
        },
        {
          name: "Master Data",
          href: "/master-data",
          img: "/sidebar/master-data.png",
        },
        { name: "Report", href: "/reports", img: "/sidebar/report.png" },
        {
          name: "User Information",
          href: "/user-info",
          img: "/sidebar/user-info.png",
        },
        { name: "System", href: "/system", img: "/sidebar/system.png" },
      ];
    } else {
      // 🔐 ADMIN: ใช้ /station/[code]/ path ทุกหน้า
      // ถ้ายังไม่มี stationCode ให้ redirect ไปหน้าเลือก station
      const basePath = stationCode ? `/station/${stationCode}` : "/station";

      return [
        {
          name: "Overview",
          href: stationCode ? `${basePath}/overview` : "/station",
          img: "/sidebar/overview.png",
        },
        {
          name: "Dashboard",
          href: stationCode ? `${basePath}/dashboard` : "/station",
          img: "/sidebar/dashboard.png",
        },
        {
          name: "Master Data",
          href: stationCode ? `${basePath}/master-data` : "/station",
          img: "/sidebar/master-data.png",
        },
        {
          name: "Report",
          href: stationCode ? `${basePath}/reports` : "/station",
          img: "/sidebar/report.png",
        },
      ];
    }
  }, [userRole, stationCode]);

  return (
    <>
      {isMobile && (
        <button
          onClick={toggleMobileMenu}
          className="fixed top-[70px] left-4 z-[999] p-2 bg-white rounded-lg shadow-lg hover:bg-gray-100 transition-colors mt-3"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X size={24} className="text-gray-700" />
          ) : (
            <Menu size={24} className="text-gray-700" />
          )}
        </button>
      )}

      {isMobile && isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[19] md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      <aside
        className={`sidebar top-16 h-[calc(100vh-4rem)] ${isMobile ? `transition-transform duration-300 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}` : ""}`}
      >
        <div className="flex flex-col items-end w-full ">
          <ul className="mt-6 list-none p-0 w-[165px] space-y-1.5 ">
            {menuItems.map((item) => {
              const active = isActive(item.href);

              return (
                <li key={item.name}>
                  <Link href={item.href} onClick={closeMobileMenu}>
                    <div
                      className={`
                        flex items-center h-[45px] transition-all duration-150 ease-in-out rounded-l-[20px]
                        ${
                          active
                            ? "bg-white shadow-[0px_4px_12px_rgba(0,0,0,0.1)] text-black"
                            : "text-white hover:bg-white/10"
                        }
                      `}
                    >
                      {/* ไอคอนจะโชว์เฉพาะตอน Active เท่านั้นตามเงื่อนไขด้านล่าง */}
                      {active ? (
                        <>
                          <div className="flex-[0_0_auto] pl-3">
                            <Image
                              src={item.img}
                              width={22}
                              height={22}
                              alt={item.name}
                              priority
                            />
                          </div>
                          <div className="flex-1 text-left pl-2 font-semibold text-[14px]">
                            {item.name}
                          </div>
                        </>
                      ) : (
                        <div className="w-full text-left pl-4 text-[14px]">
                          {item.name}
                        </div>
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </>
  );
}
