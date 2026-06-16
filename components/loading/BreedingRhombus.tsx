"use client";

//============== Component ==============//

export default function BreedingRhombus() {
  return (
    <>
      {/*============== Breeding Rhombus ==============*/}

      <div className="breeding-rhombus">
        <div className="rhombus rhombus-1"></div>
        <div className="rhombus rhombus-2"></div>
      </div>

      {/*============== Animation ==============*/}

      <style jsx>{`
        .breeding-rhombus,
        .breeding-rhombus * {
          box-sizing: border-box;
        }

        .breeding-rhombus {
          position: relative;
          width: 64px;
          height: 64px;
        }

        .rhombus {
          position: absolute;
          top: 50%;
          width: 18px;
          height: 18px;
          background: rgb(34 211 238);
          border-radius: 2px;
          transform: translateY(-50%) rotate(45deg);
          animation: breeding 1.4s ease-in-out infinite;
        }

        .rhombus-1 {
          left: 8px;
        }

        .rhombus-2 {
          right: 8px;
          animation-delay: 0.7s;
        }

        @keyframes breeding {
          0%,
          100% {
            transform: translateY(-50%) rotate(45deg) scale(0.6);
            opacity: 0.4;
          }

          50% {
            transform: translateY(-50%) translateX(19px) rotate(45deg)
              scale(1.2);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
