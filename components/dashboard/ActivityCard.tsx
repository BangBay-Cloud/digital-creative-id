"use client";

import { Clock3, Sparkles, ImageIcon, Clapperboard } from "lucide-react";

export default function ActivityCard() {
  const activities = [
    {
      title: "Prompt To Image",
      time: "Today • 09:15",
      icon: ImageIcon,
    },
    {
      title: "Image To Video",
      time: "Today • 10:30",
      icon: Sparkles,
    },
    {
      title: "Motion Video",
      time: "Today • 13:45",
      icon: Clock3,
    },
    {
      title: "Storyboard",
      time: "Today • 15:20",
      icon: Clapperboard,
    },
  ];

  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-slate-800
        bg-slate-950
        p-7
        transition-all
        duration-300
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          -left-10
          -top-10
          h-36
          w-36
          rounded-full
          bg-cyan-500/10
          blur-3xl
        "
      />

      <div className="relative z-10">
        {/* Header */}

        <div className="flex items-center justify-between">
          <div>
            <p
              className="
                text-xs
                uppercase
                tracking-[0.3em]
                text-cyan-400
              "
            >
              Recent Activity
            </p>

            <h2 className="mt-2 text-3xl font-bold">Recent Activity</h2>
          </div>

          <div
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              border
              border-cyan-500/30
              bg-cyan-500/10
            "
          >
            <Clock3 size={24} className="text-cyan-400" />
          </div>
        </div>

        {/* Grid */}

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {activities.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="
                  flex
                  items-center
                  justify-between
                  rounded-2xl
                  border
                  border-slate-800
                  bg-slate-900/60
                  p-5
                  transition-all
                  duration-300
                  hover:border-cyan-500
                  hover:bg-slate-900
                "
              >
                <div className="flex items-center gap-4">
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-cyan-500/20
                      bg-cyan-500/10
                    "
                  >
                    <Icon size={20} className="text-cyan-400" />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-500">{item.time}</p>
                  </div>
                </div>

                <span
                  className="
    rounded-full
    bg-green-500/10
    px-3
    py-1
    text-[10px]
    font-semibold
    uppercase
    tracking-wider
    text-green-400
  "
                >
                  Success
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
