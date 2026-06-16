"use client";

//============== Component ==============//

export default function Atom() {
  return (
    <>
      {/*============== Atom ==============*/}

      <div className="atom-spinner">
        <div className="orbit orbit-1"></div>
        <div className="orbit orbit-2"></div>
        <div className="orbit orbit-3"></div>

        <div className="nucleus"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .atom-spinner,
        .atom-spinner * {
          box-sizing: border-box;
        }

        .atom-spinner {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 64px;
        }

        .orbit {
          position: absolute;
          width: 64px;
          height: 64px;
          border: 2px solid rgb(34 211 238 / 0.65);
          border-radius: 9999px;
        }

        .orbit-1 {
          animation: atom-orbit-1 1.2s linear infinite;
          transform: rotateX(70deg);
        }

        .orbit-2 {
          animation: atom-orbit-2 1.2s linear infinite;
          transform: rotateY(70deg);
        }

        .orbit-3 {
          animation: atom-orbit-3 1.2s linear infinite;
          transform: rotateZ(70deg);
        }

        .nucleus {
          width: 10px;
          height: 10px;
          border-radius: 9999px;
          background: rgb(34 211 238);
          box-shadow: 0 0 12px rgb(34 211 238 / 0.8);
        }

        @keyframes atom-orbit-1 {
          from {
            transform: rotateX(70deg) rotateZ(0deg);
          }

          to {
            transform: rotateX(70deg) rotateZ(360deg);
          }
        }

        @keyframes atom-orbit-2 {
          from {
            transform: rotateY(70deg) rotateZ(0deg);
          }

          to {
            transform: rotateY(70deg) rotateZ(360deg);
          }
        }

        @keyframes atom-orbit-3 {
          from {
            transform: rotate(70deg) rotateZ(0deg);
          }

          to {
            transform: rotate(70deg) rotateZ(360deg);
          }
        }
      `}</style>
    </>
  );
}
