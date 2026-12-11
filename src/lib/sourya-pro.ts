import { siteAssets } from "@/lib/site-assets";

export type SouryaProVariant = {
  name: string;
  /** Compact label for selects and tight UI. */
  shortName?: string;
  badge?: string;
  priceNote: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export type SouryaProResource = {
  title: string;
  description: string;
};

export const souryaPro = {
  name: "SouryaPro",
  fullName: "SouryaPro Board 2.0",
  descriptor: "Smart embedded development platform — STM32 + ESP32",
  tagline: "Engineered for intelligent. Empowered for tomorrow.",
  image: siteAssets.souryaPro,
  imageSmall: siteAssets.souryaProSmall,
  imageAlt: "SouryaPro board: a leaf-shaped green PCB with STM32 and ESP32 modules",
  imageWidth: 720,
  imageHeight: 1428,
  variants: [
    {
      name: "SouryaPro",
      shortName: "SouryaPro",
      badge: "Flagship",
      priceNote: "Price on request",
      features: [
        "STM32 Cortex-M4 up to 250 MHz",
        "ESP32 dual-core Wi-Fi + BLE",
        "32 GPIO · 8-channel 12-bit ADC",
        "USB Type-C programming",
      ],
      cta: "Pre-order SouryaPro",
      featured: true,
    },
    {
      name: "SouryaPro Classroom Pack",
      shortName: "Classroom pack",
      badge: "For classrooms",
      priceNote: "Volume pricing",
      features: [
        "Bundles for 10+ boards",
        "Setup and onboarding",
        "Curriculum guidance",
        "Dedicated support",
      ],
      cta: "Request classroom pricing",
    },
    {
      name: "Custom integration",
      shortName: "Custom build",
      badge: "For teams",
      priceNote: "Scoped per project",
      features: [
        "Firmware and enclosure work",
        "Sensor and module selection",
        "Pilot builds and validation",
        "Engineering support",
      ],
      cta: "Talk to engineering",
    },
  ] satisfies SouryaProVariant[],
  resources: [
    {
      title: "SouryaPro specifications",
      description: "Pin map, electrical limits, and board dimensions.",
    },
    {
      title: "SouryaPro quick start",
      description: "Power up, install the toolchain, and run a first program.",
    },
    {
      title: "STM32CubeIDE setup",
      description: "Configure and flash the STM32 over USB or SWD.",
    },
    {
      title: "Arduino core setup",
      description: "Program the ESP32 with the Arduino core.",
    },
    {
      title: "MicroPython guide",
      description: "Flash MicroPython and run your first script.",
    },
    {
      title: "Dual-controller communication",
      description: "Pass data between the STM32 and the ESP32.",
    },
    {
      title: "Module wiring guide",
      description: "Sensors, displays, motors, and radios on the headers.",
    },
    {
      title: "Power and protection notes",
      description: "Safe input voltages and reverse-polarity handling.",
    },
  ] satisfies SouryaProResource[],
} as const;
