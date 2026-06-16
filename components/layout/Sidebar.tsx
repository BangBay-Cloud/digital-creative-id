"use client";

import Image from "next/image";
import Link from "next/link";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { usePathname } from "next/navigation";

import { MENU } from "@/constants/menu";
import { useToken } from "@/hooks/useToken";

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const pathname = usePathname();

  const { currentToken } = useToken();

  return (
    <aside
      className={`
        sticky
        top-4
        ml-4
        h-[calc(100vh-32px)]
        shrink-0
        z-50
        flex
        flex-col
        overflow-hidden
        rounded-xl
        border
        border-white/5
        bg-[#030814]
        shadow-[0_20px_60px_rgba(0,0,0,.45)]
        backdrop-blur-xl
        transition-all
        duration-300
        ease-in-out

    ${collapsed ? "w-20" : "w-60"}
  `}
    >
      {/* HEADER */}

      <div
        className={`
          border-b
          border-white/5
          transition-all
          duration-300
          ${
            collapsed
              ? "flex justify-center py-4"
              : "flex items-center justify-between px-4 py-4"
          }
        `}
      >
        {!collapsed && (
          <div className="flex items-center gap-2 overflow-hidden">
            <Image
              src="/logo/logo.png"
              alt="logo"
              width={56}
              height={56}
              className="
    rounded-xl
    shrink-0
  "
            />

            <div className="overflow-hidden">
              <div
                className="
      leading-[0.88]
      font-bold
      text-white
    "
              >
                <div
                  className="
        text-[20px]
        tracking-tight
      "
                >
                  Digital
                </div>

                <div
                  className="
        text-[20px]
        tracking-tight
      "
                >
                  Creative.ID
                </div>
              </div>

              <p
                className="
      mt-1
      text-[10px]
      font-medium
      text-slate-400
    "
              >
                AI Studio Platform
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() => {
            const next = !collapsed;

            setCollapsed(next);

            localStorage.setItem("sidebar-collapsed", String(next));
          }}
          className={`
    flex
    h-9
    w-9
    items-center
    justify-center
    rounded-xl
    border
    border-white/5
    bg-[#0B1324]
    text-slate-300
    transition-all
    duration-300
    hover:border-cyan-500/40
    hover:bg-[#111C33]
    hover:text-cyan-400

    ${collapsed ? "" : "-mt-10 translate-x-2"}
  `}
        >
          {collapsed ? (
            <PanelLeftOpen size={17} />
          ) : (
            <PanelLeftClose size={17} />
          )}
        </button>
      </div>

      {/* MENU */}

      <div className="flex-1 overflow-y-auto py-6">
        {MENU.map((section) => (
          <div key={section.title} className="mb-8">
            {!collapsed && (
              <p
                className="
                  mb-3
                  px-6
                  text-xs
                  uppercase
                  tracking-[0.3em]
                  text-slate-500
                "
              >
                {section.title}
              </p>
            )}

            <div className="space-y-1 px-3">
              {section.items.map((item) => {
                const Icon = item.icon;

                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`
                      flex
                      items-center
                      rounded-xl
                      transition-all

                      ${collapsed ? "justify-center py-4" : "gap-3 px-4 py-3"}

                      ${
                        active
                          ? "bg-cyan-500 text-black"
                          : "text-slate-300 hover:bg-slate-900 hover:text-white"
                      }
                    `}
                  >
                    <Icon size={20} className="shrink-0" />

                    {!collapsed && (
                      <span className="font-medium">{item.name}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}

      <div
        className={`
          border-t
          border-white/5
          ${collapsed ? "p-2" : "p-3"}
        `}
      >
        <div
          className={`
            overflow-hidden
            rounded-xl
            border
            border-white/5
            bg-linear-to-b
            from-[#101827]
            to-[#07101E]

            ${
              collapsed
                ? `
                  flex
                  min-h-24
                  flex-col
                  items-center
                  justify-center
                  px-2
                `
                : `
                  px-4
                  py-4
                `
            }
          `}
        >
          {collapsed ? (
            <>
              <div
                className="
                  text-2xl
                  font-bold
                  leading-none
                  text-white
                "
              >
                {currentToken}
              </div>

              <div
                className="
                  mt-2
                  text-[9px]
                  uppercase
                  tracking-[0.45em]
                  text-slate-500
                "
              >
                TOKEN
              </div>
            </>
          ) : (
            <>
              <div
                className="
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.25em]
                  text-slate-500
                "
              >
                Available Token
              </div>

              <div
                className="
                  mt-3
                  text-3xl
                  font-bold
                  leading-none
                  text-white
                "
              >
                {currentToken}
              </div>

              <div
                className="
                  mt-4
                  h-2
                  rounded-full
                  bg-slate-800
                "
              >
                <div
                  className="
                    h-2
                    w-3/4
                    rounded-full
                    bg-cyan-400
                  "
                />
              </div>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
