"use client";

//============== Component ==============//

export default function Fingerprint() {
  return (
    <>
      {/*============== Fingerprint ==============*/}

      <div className="fingerprint-spinner">
        <div className="fingerprint-ring ring-1"></div>
        <div className="fingerprint-ring ring-2"></div>
        <div className="fingerprint-ring ring-3"></div>
        <div className="fingerprint-ring ring-4"></div>
        <div className="fingerprint-ring ring-5"></div>
        <div className="fingerprint-ring ring-6"></div>
        <div className="fingerprint-ring ring-7"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .fingerprint-spinner,
        .fingerprint-spinner * {
          box-sizing: border-box;
        }

        .fingerprint-spinner {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 64px;
        }

        .fingerprint-ring {
          position: absolute;
          border: 2px solid transparent;
          border-top-color: rgb(34 211 238);
          border-left-color: rgb(34 211 238);
          border-radius: 9999px;
          animation: fingerprint-spin 1.8s linear infinite;
        }

        .ring-1 {
          width: 64px;
          height: 64px;
          animation-delay: 0s;
        }

        .ring-2 {
          width: 56px;
          height: 56px;
          animation-delay: 0.08s;
        }

        .ring-3 {
          width: 48px;
          height: 48px;
          animation-delay: 0.16s;
        }

        .ring-4 {
          width: 40px;
          height: 40px;
          animation-delay: 0.24s;
        }

        .ring-5 {
          width: 32px;
          height: 32px;
          animation-delay: 0.32s;
        }

        .ring-6 {
          width: 24px;
          height: 24px;
          animation-delay: 0.4s;
        }

        .ring-7 {
          width: 16px;
          height: 16px;
          animation-delay: 0.48s;
        }

        @keyframes fingerprint-spin {
          0% {
            transform: rotate(0deg);
            opacity: 0.2;
          }

          50% {
            opacity: 1;
          }

          100% {
            transform: rotate(360deg);
            opacity: 0.2;
          }
        }
      `}</style>
    </>
  );
}
