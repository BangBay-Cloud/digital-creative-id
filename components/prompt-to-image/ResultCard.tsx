import { Download, ImageIcon, RefreshCw, Sparkles } from "lucide-react";

export default function ResultCard() {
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
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          -right-10
          -bottom-10
          h-40
          w-40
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
              AI RESULT
            </p>

            <h2 className="mt-2 text-3xl font-bold">Generated Image</h2>

            <p className="mt-2 text-slate-400">
              Hasil generate AI akan muncul di bawah ini.
            </p>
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
            <Sparkles size={24} className="text-cyan-400" />
          </div>
        </div>

        {/* Preview */}

        <div
          className="
            mt-8
            flex
            h-105
            flex-col 
            items-center
            justify-center
            rounded-3xl
            border-2
            border-dashed
            border-slate-800
            bg-slate-900/40
            transition-all
            duration-300
            hover:border-cyan-500
          "
        >
          <div
            className="
              flex
              h-24
              w-24
              items-center
              justify-center
              rounded-full
              border
              border-cyan-500/20
              bg-cyan-500/10
            "
          >
            <ImageIcon size={42} className="text-cyan-400" />
          </div>

          <h3 className="mt-6 text-2xl font-bold">No Image Yet</h3>

          <p className="mt-2 max-w-md text-center text-slate-500">
            Klik tombol Generate Image untuk membuat gambar AI menggunakan
            prompt dan model yang telah dipilih.
          </p>
        </div>

        {/* Footer */}

        <div className="mt-8 flex flex-wrap gap-4">
          <button
            className="
              flex
              items-center
              gap-2
              rounded-12xl
              border
              border-slate-800
              bg-slate-900
              px-5
              py-3
              transition-all
              duration-300
              hover:border-cyan-500
            "
          >
            <RefreshCw size={18} />
            Generate Again
          </button>

          <button
            className="
              flex
              items-center
              gap-2
              rounded-2xl
              bg-cyan-500
              px-5
              py-3
              font-semibold
              text-black
              transition-all
              duration-300
              hover:bg-cyan-400
            "
          >
            <Download size={18} />
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
