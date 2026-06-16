"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";

import {
  User,
  Mail,
  Shield,
  Sparkles,
  ImageIcon,
  Clock3,
} from "lucide-react";

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* HEADER */}

        <div className="flex items-center gap-3">

          <User
            size={20}
            className="text-cyan-400"
          />

          <h1
            className="
              text-2xl
              font-bold
            "
          >
            Profil Saya
          </h1>

        </div>

        {/* PROFILE CARD */}

        <div
          className="
            rounded-lg
            border
            border-slate-800
            bg-slate-950
            p-6
          "
        >
          <div className="flex items-center gap-5">

            {/* AVATAR */}

            <div
              className="
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-lg
                bg-cyan-500/10
                border
                border-cyan-500/20
              "
            >
              <User
                size={36}
                className="text-cyan-400"
              />
            </div>

            {/* INFO */}

            <div>

              <h2
                className="
                  text-xl
                  font-bold
                "
              >
                Digital Creative User
              </h2>

              <p className="text-slate-400">
                user@email.com
              </p>

            </div>

          </div>
        </div>

        {/* ACCOUNT INFO */}

        <div
          className="
            rounded-lg
            border
            border-slate-800
            bg-slate-950
            p-6
          "
        >
          <h3
            className="
              mb-5
              text-lg
              font-semibold
            "
          >
            Informasi Akun
          </h3>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <Mail
                size={16}
                className="text-cyan-400"
              />

              <span className="text-slate-300">
                user@email.com
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Shield
                size={16}
                className="text-cyan-400"
              />

              <span className="text-slate-300">
                Akun Aktif
              </span>
            </div>

          </div>
        </div>

        {/* ACCOUNT STATS */}

        <div
          className="
            grid
            gap-4
            md:grid-cols-3
          "
        >
          <div
            className="
              rounded-lg
              border
              border-slate-800
              bg-slate-950
              p-5
            "
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-slate-500 text-sm">
                  Total Generate
                </p>

                <h3
                  className="
                    mt-2
                    text-3xl
                    font-bold
                  "
                >
                  0
                </h3>
              </div>

              <ImageIcon
                size={24}
                className="text-cyan-400"
              />

            </div>
          </div>

          <div
            className="
              rounded-lg
              border
              border-slate-800
              bg-slate-950
              p-5
            "
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-slate-500 text-sm">
                  Token Digunakan
                </p>

                <h3
                  className="
                    mt-2
                    text-3xl
                    font-bold
                  "
                >
                  0
                </h3>
              </div>

              <Sparkles
                size={24}
                className="text-cyan-400"
              />

            </div>
          </div>

          <div
            className="
              rounded-lg
              border
              border-slate-800
              bg-slate-950
              p-5
            "
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-slate-500 text-sm">
                  Bergabung
                </p>

                <h3
                  className="
                    mt-2
                    text-xl
                    font-bold
                  "
                >
                  Hari Ini
                </h3>
              </div>

              <Clock3
                size={24}
                className="text-cyan-400"
              />

            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}