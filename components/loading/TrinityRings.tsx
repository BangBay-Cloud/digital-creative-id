"use client";

//============== Component ==============//

export default function TrinityRings() {
  return (
    <>
      {/*============== Trinity Rings ==============*/}

      <div className="trinity-rings-spinner">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .trinity-rings-spinner,
        .trinity-rings-spinner * {
          box-sizing: border-box;
        }

        .trinity-rings-spinner {
          position: relative;
          width: 64px;
          height: 64px;
          animation: spinner-rotate 2s linear infinite;
        }

        .circle {
          position: absolute;
          width: 28px;
          height: 28px;
          border: 3px solid rgb(34 211 238);
          border-radius: 9999px;
        }

        .circle-1 {
          top: 0;
          left: 18px;
          animation: pulse-ring 1.2s ease-in-out infinite;
        }

        .circle-2 {
          bottom: 6px;
          left: 0;
          animation: pulse-ring 1.2s ease-in-out infinite 0.2s;
        }

        .circle-3 {
          bottom: 6px;
          right: 0;
          animation: pulse-ring 1.2s ease-in-out infinite 0.4s;
        }

        @keyframes spinner-rotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse-ring {
          0%,
          100% {
            transform: scale(0.85);
            opacity: 0.45;
          }

          50% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
