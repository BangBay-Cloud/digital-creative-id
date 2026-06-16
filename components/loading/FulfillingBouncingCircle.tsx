"use client";

//============== Component ==============//

export default function FulfillingBouncingCircle() {
  return (
    <>
      {/*============== Fulfilling Bouncing Circle ==============*/}

      <div className="fulfilling-bouncing-circle">
        <div className="circle"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .fulfilling-bouncing-circle,
        .fulfilling-bouncing-circle * {
          box-sizing: border-box;
        }

        .fulfilling-bouncing-circle {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 64px;
        }

        .circle {
          position: relative;
          width: 40px;
          height: 40px;
          border: 2px solid rgb(34 211 238);
          border-radius: 9999px;
          overflow: hidden;
          animation: circle-bounce 1.6s ease-in-out infinite;
        }

        .circle::before {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 0%;
          background: rgb(34 211 238);
          animation: circle-fill 1.6s ease-in-out infinite;
        }

        @keyframes circle-bounce {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }

          25% {
            transform: translateY(-8px) scale(1.05);
          }

          50% {
            transform: translateY(0) scale(0.95);
          }

          75% {
            transform: translateY(-4px) scale(1.02);
          }
        }

        @keyframes circle-fill {
          0% {
            height: 0%;
          }

          50% {
            height: 100%;
          }

          100% {
            height: 0%;
          }
        }
      `}</style>
    </>
  );
}
