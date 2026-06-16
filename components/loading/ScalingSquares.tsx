"use client";

//============== Component ==============//

export default function ScalingSquares() {
  return (
    <>
      {/*============== Scaling Squares ==============*/}

      <div className="scaling-squares">
        <div className="square"></div>
        <div className="square"></div>
        <div className="square"></div>
        <div className="square"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .scaling-squares,
        .scaling-squares * {
          box-sizing: border-box;
        }

        .scaling-squares {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 6px;
          width: 64px;
          height: 64px;
        }

        .square {
          width: 29px;
          height: 29px;
          border-radius: 6px;
          background: rgb(34 211 238);
          animation: scaling-square 1.2s ease-in-out infinite;
        }

        .square:nth-child(1) {
          animation-delay: 0s;
        }

        .square:nth-child(2) {
          animation-delay: 0.15s;
        }

        .square:nth-child(3) {
          animation-delay: 0.3s;
        }

        .square:nth-child(4) {
          animation-delay: 0.45s;
        }

        @keyframes scaling-square {
          0%,
          100% {
            transform: scale(0.45);
            opacity: 0.35;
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
