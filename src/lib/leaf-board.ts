import { siteAssets } from "@/lib/site-assets";

export type LeafSpecGroup = {
  title: string;
  rows: Array<{ label: string; value: string }>;
};

export type LeafFeature = {
  icon: string;
  title: string;
  description: string;
};

export type LeafVariant = {
  name: string;
  /** Compact label for selects and tight UI. */
  shortName?: string;
  badge?: string;
  price: number | null;
  priceNote: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export type LeafApplication = {
  icon: string;
  title: string;
  description: string;
  examples: string[];
};

export type LeafResource = {
  title: string;
  description: string;
};

export const leafBoard = {
  name: "Leaf Board 2.0",
  descriptor: "Dual-core STM32 + ESP32 development board",
  image: siteAssets.leafBoard,
  imageSmall: siteAssets.leafBoardSmall,
  imageAlt: "Leaf Board 2.0 dual-core STM32 and ESP32 development board",
  stats: [
    { label: "Processing", value: "STM32U575", detail: "Cortex-M33 · 160 MHz" },
    { label: "Wireless", value: "ESP32-S3", detail: "Dual-core · 240 MHz" },
    { label: "Connectivity", value: "Wi-Fi + BLE", detail: "Bluetooth 5.0" },
    { label: "Memory", value: "12 MB", detail: "Combined flash" },
  ],
  specs: [
    {
      title: "Processing",
      rows: [
        { label: "Microcontroller", value: "STM32U575 · Cortex-M33" },
        { label: "Clock speed", value: "160 MHz" },
        { label: "STM32 memory", value: "4 MB flash · 512 KB SRAM" },
        { label: "Wireless SoC", value: "ESP32-S3 · dual-core Xtensa" },
        { label: "ESP32 clock", value: "240 MHz" },
        { label: "Combined memory", value: "12 MB flash · 1 MB SRAM" },
      ],
    },
    {
      title: "Connectivity",
      rows: [
        { label: "Wireless", value: "Wi-Fi 802.11 b/g/n · BLE 5.0" },
        { label: "Serial", value: "2× UART" },
        { label: "Buses", value: "2× SPI · 2× I2C" },
        { label: "Fieldbus", value: "CAN · I3C · PWM" },
        { label: "USB", value: "USB 2.0 full-speed" },
        { label: "Debug", value: "JTAG / SWD" },
      ],
    },
    {
      title: "Power",
      rows: [
        { label: "DC input", value: "7–12 V · barrel jack or VCC" },
        { label: "Logic voltage", value: "3.3–5 V" },
        { label: "Active draw", value: "~150 mA" },
        { label: "Low-power modes", value: "Supported" },
        { label: "Charging", value: "Battery charging circuit ready" },
        { label: "Protection", value: "Back-voltage protection" },
      ],
    },
    {
      title: "Physical",
      rows: [
        { label: "Board size", value: "80 × 60 mm" },
        { label: "Weight", value: "~28 g" },
        { label: "Mounting", value: "Breadboard compatible" },
        { label: "Headers", value: "Gold-plated pin headers" },
        { label: "Expansion", value: "OLED header · 2 servo pins" },
        { label: "Origin", value: "Designed and made in India" },
      ],
    },
  ] satisfies LeafSpecGroup[],
  features: [
    {
      icon: "wifi",
      title: "Wi-Fi + Bluetooth BLE",
      description: "Built-in wireless connectivity for connected products and remote telemetry.",
    },
    {
      icon: "cpu",
      title: "Dual-core architecture",
      description: "STM32 handles real-time control while the ESP32-S3 manages connectivity.",
    },
    {
      icon: "power",
      title: "7–12 V input",
      description: "Power the board from a barrel jack or the VCC pin, with 3.3–5 V logic.",
    },
    {
      icon: "bootloader",
      title: "In-built bootloader",
      description: "Program the board without extra flashing hardware or a separate programmer.",
    },
    {
      icon: "switches",
      title: "Programmable switches",
      description: "User-configurable switches for mode selection and project controls.",
    },
    {
      icon: "battery",
      title: "Power-bank compatible",
      description: "Run projects from a standard power bank for field work and demos.",
    },
    {
      icon: "ota",
      title: "OTA programming",
      description: "Update firmware wirelessly once the board is deployed.",
    },
    {
      icon: "motor",
      title: "Motor-driver ready",
      description: "Built-in support for motor control in robots and automation builds.",
    },
    {
      icon: "display",
      title: "OLED display support",
      description: "Connect an OLED panel for status, readings, and simple interfaces.",
    },
    {
      icon: "io",
      title: "10+ I/O devices",
      description: "Enough expansion for multiple sensors, actuators, and modules at once.",
    },
    {
      icon: "servo",
      title: "Dedicated servo pins",
      description: "Two servo control pins for arms, joints, and steering mechanisms.",
    },
    {
      icon: "protection",
      title: "Voltage protection",
      description: "Built-in protection against back voltage when prototyping power circuits.",
    },
  ] satisfies LeafFeature[],
  variants: [
    {
      name: "Leaf Board 2.0 — 16 GPIO",
      shortName: "16 GPIO",
      badge: "Popular",
      price: 5999,
      priceNote: "",
      features: [
        "STM32U575 + ESP32-S3",
        "16 GPIO pins",
        "Wi-Fi + Bluetooth",
        "Robotics and IoT ready",
      ],
      cta: "Pre-order 16 GPIO",
      featured: true,
    },
    {
      name: "Leaf Board 2.0 — 32 GPIO",
      shortName: "32 GPIO",
      badge: "Best value",
      price: 9999,
      priceNote: "",
      features: ["STM32U575 + ESP32-S3", "32 GPIO pins", "Rich expansion", "Wi-Fi + Bluetooth"],
      cta: "Pre-order 32 GPIO",
    },
    {
      name: "Classroom & bulk",
      shortName: "Classroom & bulk",
      badge: "For teams",
      price: null,
      priceNote: "Volume pricing",
      features: [
        "Pricing for 10+ units",
        "Setup and onboarding",
        "Curriculum guidance",
        "Dedicated support",
      ],
      cta: "Request a quote",
    },
  ] satisfies LeafVariant[],
  applications: [
    {
      icon: "iot",
      title: "IoT & smart devices",
      description: "Build connected products, from sensor nodes to smart appliances.",
      examples: ["Smart homes", "Environmental sensors", "Connected appliances"],
    },
    {
      icon: "robotics",
      title: "Robotics & drones",
      description: "Drive motors, read sensors, and control autonomous systems in real time.",
      examples: ["Robot arms", "Quadcopters", "Line-following robots"],
    },
    {
      icon: "industrial",
      title: "Industrial automation",
      description: "Monitor machines, log production data, and prototype control panels.",
      examples: ["Machine monitoring", "Process control", "Data logging"],
    },
    {
      icon: "wearable",
      title: "Wearable technology",
      description: "Prototype compact, battery-friendly devices with wireless connectivity.",
      examples: ["Fitness trackers", "Health monitors", "Smart accessories"],
    },
    {
      icon: "education",
      title: "Education & learning",
      description: "Teach embedded systems, programming, and electronics through hands-on builds.",
      examples: ["School projects", "Coding bootcamps", "Maker workshops"],
    },
    {
      icon: "environment",
      title: "Environmental monitoring",
      description: "Collect field data and publish readings from remote locations.",
      examples: ["Weather stations", "Soil monitors", "Water-quality sensors"],
    },
  ] satisfies LeafApplication[],
  resources: [
    {
      title: "Leaf Board 2.0 specifications",
      description: "Pin map, electrical limits, and board dimensions.",
    },
    {
      title: "ST Link usage guide",
      description: "Flash and debug the STM32 over SWD.",
    },
    {
      title: "ESP32 & STM32 communication",
      description: "Pass data between the two processors.",
    },
    {
      title: "LCD interfacing",
      description: "Wire and drive a character or graphic display.",
    },
    {
      title: "IR sensor with LED and buzzer",
      description: "Build a simple presence alarm.",
    },
    {
      title: "Ultrasonic distance measurement",
      description: "Read range data over GPIO.",
    },
    {
      title: "Water-level sensing with ADC",
      description: "Calibrate an analog level sensor.",
    },
    {
      title: "Cloud dashboard integration",
      description: "Publish telemetry over Wi-Fi.",
    },
  ] satisfies LeafResource[],
} as const;
