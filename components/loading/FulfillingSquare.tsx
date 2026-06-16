"use client";

//============== Component ==============//

export default function FulfillingSquare() {
  return (
    <>
      {/*============== Fulfilling Square ==============*/}

      <div className="fulfilling-square-spinner">
        <div className="square"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .fulfilling-square-spinner,
        .fulfilling-square-spinner * {
          box-sizing: border-box;
        }

        .fulfilling-square-spinner {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 64px;
          transform: rotate(45deg);
        }

        .square {
          position: relative;
          width: 40px;
          height: 40px;
          border: 2px solid rgb(34 211 238);
          overflow: hidden;
        }

        .square::before {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 0%;
          background: rgb(34 211 238);
          animation: filling 1.6s ease-in-out infinite;
        }

        @keyframes filling {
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
