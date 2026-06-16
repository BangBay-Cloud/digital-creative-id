"use client";

//============== Component ==============//

export default function IntersectingCircles() {
  return (
    <>
      {/*============== Intersecting Circles ==============*/}

      <div className="intersecting-circles">
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .intersecting-circles,
        .intersecting-circles * {
          box-sizing: border-box;
        }

        .intersecting-circles {
          position: relative;
          width: 64px;
          height: 64px;
          animation: spinner-rotate 2s linear infinite;
        }

        .circle {
          position: absolute;
          width: 64px;
          height: 64px;
          border: 2px solid rgb(34 211 238);
          border-radius: 9999px;
          opacity: 0.85;
        }

        .circle:nth-child(1) {
          transform: rotate(0deg);
        }

        .circle:nth-child(2) {
          transform: rotate(60deg);
        }

        .circle:nth-child(3) {
          transform: rotate(120deg);
        }

        @keyframes spinner-rotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  );
}
