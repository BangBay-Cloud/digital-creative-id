"use client";

//============== Component ==============//

export default function SwappingSquares() {
  return (
    <>
      {/*============== Swapping Squares ==============*/}

      <div className="swapping-squares">
        <div className="square square-1"></div>
        <div className="square square-2"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .swapping-squares,
        .swapping-squares * {
          box-sizing: border-box;
        }

        .swapping-squares {
          position: relative;
          width: 64px;
          height: 64px;
        }

        .square {
          position: absolute;
          width: 24px;
          height: 24px;
          border-radius: 6px;
          background: rgb(34 211 238);
          animation-duration: 1.4s;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        .square-1 {
          animation-name: swap-one;
        }

        .square-2 {
          animation-name: swap-two;
        }

        @keyframes swap-one {
          0% {
            top: 0;
            left: 0;
            transform: scale(1);
          }

          25% {
            top: 0;
            left: 40px;
          }

          50% {
            top: 40px;
            left: 40px;
            transform: scale(0.8);
          }

          75% {
            top: 40px;
            left: 0;
          }

          100% {
            top: 0;
            left: 0;
            transform: scale(1);
          }
        }

        @keyframes swap-two {
          0% {
            top: 40px;
            left: 40px;
            transform: scale(0.8);
          }

          25% {
            top: 40px;
            left: 0;
          }

          50% {
            top: 0;
            left: 0;
            transform: scale(1);
          }

          75% {
            top: 0;
            left: 40px;
          }

          100% {
            top: 40px;
            left: 40px;
            transform: scale(0.8);
          }
        }
      `}</style>
    </>
  );
}
