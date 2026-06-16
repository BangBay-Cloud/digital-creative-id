"use client";

//============== Component ==============//

export default function Semipolar() {
  return (
    <>
      {/*============== Semipolar ==============*/}

      <div className="semipolar-spinner">
        <div className="semipolar-ring semipolar-ring-1"></div>
        <div className="semipolar-ring semipolar-ring-2"></div>
        <div className="semipolar-ring semipolar-ring-3"></div>
        <div className="semipolar-ring semipolar-ring-4"></div>
        <div className="semipolar-ring semipolar-ring-5"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .semipolar-spinner,
        .semipolar-spinner * {
          box-sizing: border-box;
        }

        .semipolar-spinner {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 64px;
        }

        .semipolar-ring {
          position: absolute;
          border: 2px solid transparent;
          border-top-color: rgb(34 211 238);
          border-left-color: rgb(34 211 238);
          border-radius: 9999px;
          animation: semipolar-spin linear infinite;
        }

        .semipolar-ring-1 {
          width: 64px;
          height: 64px;
          animation-duration: 1.4s;
        }

        .semipolar-ring-2 {
          width: 54px;
          height: 54px;
          animation-duration: 1.2s;
          animation-direction: reverse;
        }

        .semipolar-ring-3 {
          width: 44px;
          height: 44px;
          animation-duration: 1s;
        }

        .semipolar-ring-4 {
          width: 34px;
          height: 34px;
          animation-duration: 0.8s;
          animation-direction: reverse;
        }

        .semipolar-ring-5 {
          width: 24px;
          height: 24px;
          animation-duration: 0.6s;
        }

        @keyframes semipolar-spin {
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
