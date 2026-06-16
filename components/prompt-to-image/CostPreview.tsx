import { Coins, Cpu, Wallet } from "lucide-react";

interface CostPreviewProps {
  modelName: string;
  cost: number;
  currentToken: number;
  remainingToken: number;
}

export default function CostPreview({
  modelName,
  cost,
  currentToken,
  remainingToken,
}: CostPreviewProps) {
  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-slate-800
        bg-slate-950
        p-6
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          -right-10
          -top-10
          h-36
          w-36
          rounded-full
          bg-cyan-500/10
          blur-3xl
        "
      />

      <div className="relative z-10">
        <p
          className="
            text-xs
            uppercase
            tracking-[0.3em]
            text-cyan-400
          "
        >
          COST PREVIEW
        </p>

        <h2 className="mt-2 text-3xl font-bold">Token Usage</h2>

        <p className="mt-2 text-sm text-slate-400">
          Estimasi token sebelum proses generate dimulai.
        </p>

        <div className="mt-8 space-y-4">
          {/* Model */}

          <div
            className="
              flex
              items-center
              justify-between
              rounded-2xl
              border
              border-slate-800
              bg-slate-900/70
              p-4
            "
          >
            <div className="flex items-center gap-3">
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-cyan-500/10
                  border
                  border-cyan-500/20
                "
              >
                <Cpu size={20} className="text-cyan-400" />
              </div>

              <div>
                <p className="text-xs text-slate-500 uppercase">Model</p>

                <h4 className="font-semibold">{modelName}</h4>
              </div>
            </div>
          </div>

          {/* Cost */}

          <div
            className="
              flex
              items-center
              justify-between
              rounded-2xl
              border
              border-slate-800
              bg-slate-900/70
              p-4
            "
          >
            <div className="flex items-center gap-3">
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-cyan-500/10
                  border
                  border-cyan-500/20
                "
              >
                <Coins size={20} className="text-cyan-400" />
              </div>

              <div>
                <p className="text-xs text-slate-500 uppercase">
                  Generate Cost
                </p>

                <h4 className="font-semibold">{cost} Token</h4>
              </div>
            </div>
          </div>

          {/* Wallet */}

          <div
            className="
              flex
              items-center
              justify-between
              rounded-2xl
              border
              border-slate-800
              bg-slate-900/70
              p-4
            "
          >
            <div className="flex items-center gap-3">
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-cyan-500/10
                  border
                  border-cyan-500/20
                "
              >
                <Wallet size={20} className="text-cyan-400" />
              </div>

              <div>
                <p className="text-xs text-slate-500 uppercase">
                  Current Token
                </p>

                <h4 className="font-semibold">{currentToken}</h4>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}

        <div
          className="
            mt-8
            rounded-2xl
            border
            border-cyan-500/20
            bg-cyan-500/10
            p-5
          "
        >
          <p className="text-sm text-slate-400">Remaining Token</p>

          <h2 className="mt-2 text-4xl font-bold text-cyan-400">
            {remainingToken}
          </h2>

          <div
            className="
              mt-4
              h-2
              overflow-hidden
              rounded-full
              bg-slate-800
            "
          >
            <div
              className="
                h-full
                w-3/4
                rounded-full
                bg-cyan-500
              "
            />
          </div>
        </div>
      </div>
    </div>
  );
}
