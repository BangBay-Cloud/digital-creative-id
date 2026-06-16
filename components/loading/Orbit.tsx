"use client";

//============== Component ==============//

export default function Orbit() {
  return (
    <>
      {/*============== Orbit Spinner ==============*/}

      <div className="orbit-spinner">
        <div className="orbit"></div>
        <div className="orbit"></div>
        <div className="orbit"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .orbit-spinner,
        .orbit-spinner * {
          box-sizing: border-box;
        }

        .orbit-spinner {
          position: relative;
          width: 64px;
          height: 64px;
          perspective: 800px;
        }

        .orbit {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
        }

        .orbit:nth-child(1) {
          border-bottom: 2px solid rgb(34 211 238);
          animation: orbit-one 900ms linear infinite;
        }

        .orbit:nth-child(2) {
          border-right: 2px solid rgb(34 211 238);
          animation: orbit-two 900ms linear infinite;
        }

        .orbit:nth-child(3) {
          border-top: 2px solid rgb(34 211 238);
          animation: orbit-three 900ms linear infinite;
        }

        @keyframes orbit-one {
          from {
            transform: rotateX(35deg) rotateY(-45deg) rotateZ(0deg);
          }

          to {
            transform: rotateX(35deg) rotateY(-45deg) rotateZ(360deg);
          }
        }

        @keyframes orbit-two {
          from {
            transform: rotateX(50deg) rotateY(10deg) rotateZ(0deg);
          }

          to {
            transform: rotateX(50deg) rotateY(10deg) rotateZ(360deg);
          }
        }

        @keyframes orbit-three {
          from {
            transform: rotateX(35deg) rotateY(55deg) rotateZ(0deg);
          }

          to {
            transform: rotateX(35deg) rotateY(55deg) rotateZ(360deg);
          }
        }
      `}</style>
    </>
  );
}
