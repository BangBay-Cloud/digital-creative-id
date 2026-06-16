"use client";

//============== Component ==============//

export default function Flower() {
  return (
    <>
      {/*============== Flower Spinner ==============*/}

      <div className="flower-spinner">
        <div className="dots-container">
          <div className="bigger-dot">
            <div className="smaller-dot"></div>
          </div>
        </div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .flower-spinner,
        .flower-spinner * {
          box-sizing: border-box;
        }

        .flower-spinner {
          position: relative;
          width: 64px;
          height: 64px;
        }

        .dots-container {
          position: relative;
          width: 100%;
          height: 100%;
          animation: flower-rotate 2.5s linear infinite;
        }

        .bigger-dot {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bigger-dot::before,
        .bigger-dot::after,
        .smaller-dot,
        .smaller-dot::before,
        .smaller-dot::after,
        .dots-container::before,
        .dots-container::after,
        .flower-spinner::before {
          content: "";
          position: absolute;
          width: 12px;
          height: 12px;
          border-radius: 9999px;
          background: rgb(34 211 238);
        }

        .flower-spinner::before {
          top: 0;
          left: 50%;
          transform: translateX(-50%);
        }

        .dots-container::before {
          top: 14px;
          right: 6px;
        }

        .dots-container::after {
          bottom: 14px;
          right: 6px;
        }

        .bigger-dot::before {
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
        }

        .bigger-dot::after {
          bottom: 14px;
          left: 6px;
        }

        .smaller-dot {
          top: 14px;
          left: 6px;
        }

        .smaller-dot::before {
          top: 18px;
          left: 20px;
        }

        .smaller-dot::after {
          top: 18px;
          right: -20px;
        }

        @keyframes flower-rotate {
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
