"use client";

//============== Component ==============//

export default function HollowDots() {
  return (
    <>
      {/*============== Hollow Dots ==============*/}

      <div className="hollow-dots">
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .hollow-dots,
        .hollow-dots * {
          box-sizing: border-box;
        }

        .hollow-dots {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 64px;
          height: 64px;
        }

        .dot {
          width: 14px;
          height: 14px;
          border: 2px solid rgb(34 211 238);
          border-radius: 9999px;
          background: transparent;
          animation: hollow-dot 1s ease-in-out infinite;
        }

        .dot:nth-child(2) {
          animation-delay: 0.2s;
        }

        .dot:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes hollow-dot {
          0%,
          100% {
            transform: scale(0.7);
            opacity: 0.4;
          }

          50% {
            transform: scale(1.2);
            opacity: 1;
            background: rgb(34 211 238);
          }
        }
      `}</style>
    </>
  );
}
