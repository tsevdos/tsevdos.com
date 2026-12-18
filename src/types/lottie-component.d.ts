import type { AstroBuiltinAttributes } from "astro";
import type { LottieAnimationConfig } from "astro-integration-lottie";

// TODO: remove when the Lottie lib fix the problem
export type Props = LottieAnimationConfig & {
  class?: string;
  "class:list"?: AstroBuiltinAttributes["class:list"];
};

declare const LottieAnimation: (props: Props) => unknown;

export default LottieAnimation;
