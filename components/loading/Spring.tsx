"use client";

//============== Component ==============//

export default function Spring() {
  return (
    <>
      {/*============== Spring ==============*/}

      <div className="spring-spinner">
        <div className="spring spring-1"></div>
        <div className="spring spring-2"></div>
        <div className="spring spring-3"></div>
        <div className="spring spring-4"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .spring-spinner,
        .spring-spinner * {
          box-sizing: border-box;
        }

        .spring-spinner {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 6px;
          width: 64px;
          height: 64px;
        }

        .spring {
          width: 8px;
          height: 18px;
          border-radius: 9999px;
          background: rgb(34 211 238);
          transform-origin: bottom center;
          animation: spring-loading 1s ease-in-out infinite;
        }

        .spring-1 {
          animation-delay: 0s;
        }

        .spring-2 {
          animation-delay: 0.12s;
        }

        .spring-3 {
          animation-delay: 0.24s;
        }

        .spring-4 {
          animation-delay: 0.36s;
        }

        @keyframes spring-loading {
          0%,
          100% {
            height: 18px;
            opacity: 0.35;
            transform: scaleY(0.8);
          }

          50% {
            height: 44px;
            opacity: 1;
            transform: scaleY(1);
          }
        }
      `}</style>
    </>
  );
}
