"use client";

//============== Component ==============//

export default function CirclesToRhombuses() {
  return (
    <>
      {/*============== Circles To Rhombuses ==============*/}

      <div className="circles-to-rhombuses-spinner">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .circles-to-rhombuses-spinner,
        .circles-to-rhombuses-spinner * {
          box-sizing: border-box;
        }

        .circles-to-rhombuses-spinner {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 64px;
          height: 64px;
        }

        .shape {
          width: 14px;
          height: 14px;
          background: rgb(34 211 238);
          border-radius: 9999px;
          animation: circles-to-rhombuses 1.2s ease-in-out infinite;
        }

        .shape:nth-child(2) {
          animation-delay: 0.2s;
        }

        .shape:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes circles-to-rhombuses {
          0%,
          100% {
            border-radius: 9999px;
            transform: rotate(0deg) scale(0.8);
            opacity: 0.5;
          }

          50% {
            border-radius: 2px;
            transform: rotate(45deg) scale(1.2);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
