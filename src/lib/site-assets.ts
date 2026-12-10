/**
 * Central image map.
 *
 * The original Lovable-hosted assets (`/__l5e/assets-v1/...`) are no longer
 * served, so every entry points at a local, versioned asset in `public/`.
 * Keep the keys stable — pages and content modules import from here.
 */
export const siteAssets = {
  logo: "/brand/kanprokagno-logo.png",
  logoMark: "/brand/kanprokagno-mark.png",
  logoFull: "/brand/kanprokagno-logo.png",
  logoLight: "/brand/kanprokagno-logo-light.png",
  iotHero: "/images/iot-hero.jpg",
  droneHero: "/images/drone-hero.jpg",
  conceptService: "/images/concept-service.jpg",
  nearshoreService: "/images/nearshore-service.jpg",
  learningService: "/images/learning-service.jpg",
  designService: "/images/design-service.jpg",
  iotTraining: "/images/iot-training.jpg",
  droneTraining: "/images/drone-training.jpg",
  roboticsTraining: "/images/robotics-training.jpg",
  cyberTraining: "/images/cyber-training.jpg",
  developmentTraining: "/images/development-training.jpg",
  souryaPro: "/images/souryapro-board.webp",
  souryaProSmall: "/images/souryapro-board-small.webp",
  souryaProBoardView1: "/images/souryapro-board-view-1.webp",
  souryaProBoardView2: "/images/souryapro-board-view-2.webp",
  souryaProBoardAngle: "/images/souryapro-pcb-angle.webp",
  souryaProDrone: "/images/souryapro-drone.webp",
  team: "/images/team.jpg",
} as const;
