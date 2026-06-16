"use client";

//============== Component ==============//

export default function HalfCircle() {
  return (
    <>
      {/*============== Half Circle ==============*/}

      <div className="half-circle-spinner">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .half-circle-spinner,
        .half-circle-spinner * {
          box-sizing: border-box;
        }

        .half-circle-spinner {
          position: relative;
          width: 64px;
          height: 64px;
        }

        .circle {
          position: absolute;
          inset: 0;
          border: 4px solid transparent;
          border-radius: 9999px;
        }

        .circle-1 {
          border-top-color: rgb(34 211 238);
          animation: rotate-clockwise 1s linear infinite;
        }

        .circle-2 {
          inset: 8px;
          border-bottom-color: rgb(34 211 238 / 0.7);
          animation: rotate-counter 0.8s linear infinite;
        }

        @keyframes rotate-clockwise {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes rotate-counter {
          from {
            transform: rotate(360deg);
          }

          to {
            transform: rotate(0deg);
          }
        }
      `}</style>
    </>
  );
}
