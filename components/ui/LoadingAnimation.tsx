"use client";

//============== Import ==============//

import {
  Atom,
  BreedingRhombus,
  CirclesToRhombuses,
  Fingerprint,
  Flower,
  FulfillingBouncingCircle,
  FulfillingSquare,
  HalfCircle,
  HollowDots,
  IntersectingCircles,
  LoopingRhombuses,
  Orbit,
  Pixel,
  Radar,
  ScalingSquares,
  SelfBuildingSquare,
  Semipolar,
  Spring,
  SwappingSquares,
  TrinityRings,
} from "@/components/loading";

//============== Types ==============//

interface LoadingAnimationProps {
  variant?:
    | "orbit"
    | "flower"
    | "pixel"
    | "hollowDots"
    | "intersectingCircles"
    | "radar"
    | "scalingSquares"
    | "halfCircle"
    | "trinityRings"
    | "fulfillingSquare"
    | "circlesToRhombuses"
    | "semipolar"
    | "selfBuildingSquare"
    | "swappingSquares"
    | "fulfillingBouncingCircle"
    | "fingerprint"
    | "spring"
    | "atom"
    | "loopingRhombuses"
    | "breedingRhombus";
}

//============== Component ==============//

export default function LoadingAnimation({
  variant = "orbit",
}: LoadingAnimationProps) {
  switch (variant) {
    case "flower":
      return <Flower />;

    case "pixel":
      return <Pixel />;

    case "hollowDots":
      return <HollowDots />;

    case "intersectingCircles":
      return <IntersectingCircles />;

    case "radar":
      return <Radar />;

    case "scalingSquares":
      return <ScalingSquares />;

    case "halfCircle":
      return <HalfCircle />;

    case "trinityRings":
      return <TrinityRings />;

    case "fulfillingSquare":
      return <FulfillingSquare />;

    case "circlesToRhombuses":
      return <CirclesToRhombuses />;

    case "semipolar":
      return <Semipolar />;

    case "selfBuildingSquare":
      return <SelfBuildingSquare />;

    case "swappingSquares":
      return <SwappingSquares />;

    case "fulfillingBouncingCircle":
      return <FulfillingBouncingCircle />;

    case "fingerprint":
      return <Fingerprint />;

    case "spring":
      return <Spring />;

    case "atom":
      return <Atom />;

    case "loopingRhombuses":
      return <LoopingRhombuses />;

    case "breedingRhombus":
      return <BreedingRhombus />;

    case "orbit":
    default:
      return <Orbit />;
  }
}
