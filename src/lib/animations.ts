import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Transition, Variants } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const editorialTransition: Transition = {
  duration: 0.85,
  ease: EDITORIAL_EASE,
};

export const lineMaskVariants: Variants = {
  hidden: {
    y: '110%',
    opacity: 0,
  },
  visible: (customDelay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.95,
      delay: customDelay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const fadeUpVariants: Variants = {
  hidden: {
    y: 28,
    opacity: 0,
  },
  visible: (customDelay = 0) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.85,
      delay: customDelay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const imageRevealVariants: Variants = {
  hidden: {
    scale: 1.1,
    opacity: 0,
  },
  visible: (customDelay = 0) => ({
    scale: 1,
    opacity: 1,
    transition: {
      duration: 1.15,
      delay: customDelay,
      ease: EDITORIAL_EASE,
    },
  }),
};