"use client";

//============== Component ==============//

export default function LoopingRhombuses() {
  return (
    <>
      {/*============== Looping Rhombuses ==============*/}

      <div className="looping-rhombuses">
        <div className="rhombus rhombus-1"></div>
        <div className="rhombus rhombus-2"></div>
        <div className="rhombus rhombus-3"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .looping-rhombuses,
        .looping-rhombuses * {
          box-sizing: border-box;
        }

        .looping-rhombuses {
          position: relative;
          width: 64px;
          height: 64px;
        }

        .rhombus {
          position: absolute;
          width: 14px;
          height: 14px;
          background: rgb(34 211 238);
          border-radius: 2px;
          transform: rotate(45deg);
          animation: looping-rhombus 1.8s linear infinite;
        }

        .rhombus-1 {
          animation-delay: 0s;
        }

        .rhombus-2 {
          animation-delay: 0.2s;
        }

        .rhombus-3 {
          animation-delay: 0.4s;
        }

        @keyframes looping-rhombus {
          0% {
            top: 0;
            left: 25px;
            opacity: 0.3;
          }

          25% {
            top: 25px;
            left: 50px;
            opacity: 1;
          }

          50% {
            top: 50px;
            left: 25px;
            opacity: 0.6;
          }

          75% {
            top: 25px;
            left: 0;
            opacity: 1;
          }

          100% {
            top: 0;
            left: 25px;
            opacity: 0.3;
          }
        }
      `}</style>
    </>
  );
}
