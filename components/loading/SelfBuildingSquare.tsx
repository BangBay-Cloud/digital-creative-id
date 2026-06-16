"use client";

//============== Component ==============//

export default function SelfBuildingSquare() {
  return (
    <>
      {/*============== Self Building Square ==============*/}

      <div className="self-building-square">
        <div className="item item-1"></div>
        <div className="item item-2"></div>
        <div className="item item-3"></div>
        <div className="item item-4"></div>
        <div className="item item-5"></div>
        <div className="item item-6"></div>
        <div className="item item-7"></div>
        <div className="item item-8"></div>
        <div className="item item-9"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .self-building-square,
        .self-building-square * {
          box-sizing: border-box;
        }

        .self-building-square {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 4px;
          width: 64px;
          height: 64px;
        }

        .item {
          width: 18px;
          height: 18px;
          border-radius: 4px;
          background: rgb(34 211 238);
          opacity: 0;
          animation: build-square 1.2s linear infinite;
        }

        .item-1 {
          animation-delay: 0s;
        }

        .item-2 {
          animation-delay: 0.1s;
        }

        .item-3 {
          animation-delay: 0.2s;
        }

        .item-4 {
          animation-delay: 0.3s;
        }

        .item-5 {
          animation-delay: 0.4s;
        }

        .item-6 {
          animation-delay: 0.5s;
        }

        .item-7 {
          animation-delay: 0.6s;
        }

        .item-8 {
          animation-delay: 0.7s;
        }

        .item-9 {
          animation-delay: 0.8s;
        }

        @keyframes build-square {
          0% {
            opacity: 0;
            transform: scale(0.2);
          }

          40% {
            opacity: 1;
            transform: scale(1);
          }

          80% {
            opacity: 1;
            transform: scale(1);
          }

          100% {
            opacity: 0;
            transform: scale(0.2);
          }
        }
      `}</style>
    </>
  );
}
