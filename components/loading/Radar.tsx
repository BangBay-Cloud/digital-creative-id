"use client";

//============== Component ==============//

export default function Radar() {
  return (
    <>
      {/*============== Radar ==============*/}

      <div className="radar-spinner">
        <div className="radar-circle"></div>
        <div className="radar-circle"></div>
        <div className="radar-circle"></div>

        <div className="radar-line"></div>

        <div className="radar-dot"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .radar-spinner,
        .radar-spinner * {
          box-sizing: border-box;
        }

        .radar-spinner {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 64px;
        }

        .radar-circle {
          position: absolute;
          border: 2px solid rgb(34 211 238 / 0.25);
          border-radius: 9999px;
        }

        .radar-circle:nth-child(1) {
          width: 64px;
          height: 64px;
        }

        .radar-circle:nth-child(2) {
          width: 44px;
          height: 44px;
        }

        .radar-circle:nth-child(3) {
          width: 24px;
          height: 24px;
        }

        .radar-line {
          position: absolute;
          bottom: 50%;
          left: 50%;
          width: 2px;
          height: 32px;
          background: rgb(34 211 238);
          transform-origin: bottom center;
          animation: radar-rotate 1.2s linear infinite;
        }

        .radar-dot {
          position: absolute;
          top: 8px;
          left: 50%;
          width: 8px;
          height: 8px;
          margin-left: -4px;
          border-radius: 9999px;
          background: rgb(34 211 238);
          box-shadow: 0 0 10px rgb(34 211 238 / 0.8);
          animation: radar-dot 1.2s linear infinite;
        }

        @keyframes radar-rotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes radar-dot {
          from {
            transform: rotate(0deg) translateY(0);
          }

          to {
            transform: rotate(360deg) translateY(0);
          }
        }
      `}</style>
    </>
  );
}
