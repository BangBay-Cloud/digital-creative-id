"use client";

//============== Component ==============//

export default function Pixel() {
  return (
    <>
      {/*============== Pixel Spinner ==============*/}

      <div className="pixel-spinner">
        {Array.from({ length: 9 }).map((_, index) => (
          <div key={index} className="pixel"></div>
        ))}
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .pixel-spinner,
        .pixel-spinner * {
          box-sizing: border-box;
        }

        .pixel-spinner {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 4px;
          width: 64px;
          height: 64px;
        }

        .pixel {
          width: 18px;
          height: 18px;
          border-radius: 4px;
          background: rgb(34 211 238);
          animation: pixel-loading 1.2s infinite ease-in-out;
        }

        .pixel:nth-child(1) {
          animation-delay: 0s;
        }

        .pixel:nth-child(2) {
          animation-delay: 0.1s;
        }

        .pixel:nth-child(3) {
          animation-delay: 0.2s;
        }

        .pixel:nth-child(4) {
          animation-delay: 0.3s;
        }

        .pixel:nth-child(5) {
          animation-delay: 0.4s;
        }

        .pixel:nth-child(6) {
          animation-delay: 0.5s;
        }

        .pixel:nth-child(7) {
          animation-delay: 0.6s;
        }

        .pixel:nth-child(8) {
          animation-delay: 0.7s;
        }

        .pixel:nth-child(9) {
          animation-delay: 0.8s;
        }

        @keyframes pixel-loading {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(0.7);
          }

          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </>
  );
}
