import { siteAssets } from "@/lib/site-assets";

export type SouryaProSpecGroup = {
  title: string;
  rows: Array<{ label: string; value: string }>;
};

export type SouryaProFeature = {
  icon: string;
  title: string;
  description: string;
};

export type SouryaProModule = {
  icon: string;
  label: string;
};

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

export type SouryaProApplication = {
  icon: string;
  title: string;
  description: string;
  examples: string[];
};

export type SouryaProResource = {
  title: string;
  description: string;
};

export const souryaPro = {
  name: "SouryaPro",
  fullName: "Sourya Board 2.0",
  descriptor: "Smart embedded development platform — STM32 + ESP32",
  tagline: "Engineered for intelligent. Empowered for tomorrow.",
  image: siteAssets.souryaPro,
  imageSmall: siteAssets.souryaProSmall,
  imageAlt: "SouryaPro board: a leaf-shaped green PCB with STM32 and ESP32 modules",
  imageWidth: 720,
  imageHeight: 1428,
  stats: [
    { label: "Controller", value: "STM32 Cortex-M4", detail: "Up to 250 MHz" },
    { label: "Wireless", value: "ESP32 dual-core", detail: "240 MHz · Wi-Fi + BLE" },
    { label: "I/O", value: "36 GPIO", detail: "3.3 V logic · 8× 12-bit ADC" },
    { label: "Programming", value: "C · C++ · MicroPython", detail: "Beginner friendly" },
  ],
  specs: [
    {
      title: "Processing",
      rows: [
        { label: "Primary MCU", value: "STM32 ARM Cortex-M4" },
        { label: "STM32 clock", value: "Up to 250 MHz" },
        { label: "STM32 memory", value: "2 MB flash · 640 KB SRAM" },
        { label: "Wireless MCU", value: "ESP32 dual-core" },
        { label: "ESP32 clock", value: "240 MHz" },
        { label: "ESP32 memory", value: "4 MB flash · 520 KB SRAM" },
      ],
    },
    {
      title: "I/O & sensing",
      rows: [
        { label: "GPIO", value: "36 pins · 3.3 V logic" },
        { label: "Expansion", value: "Multiple GPIO headers" },
        { label: "ADC", value: "8 channels · 12-bit" },
        { label: "Analog range", value: "0 – 3.3 V" },
        { label: "PWM", value: "Multiple outputs" },
        { label: "PWM uses", value: "Motors · servos · LED dimming" },
      ],
    },
    {
      title: "Connectivity",
      rows: [
        { label: "Serial", value: "UART · SPI · I2C · I3C" },
        { label: "Fieldbus", value: "CAN" },
        { label: "USB", value: "USB Type-C · USB-to-UART" },
        { label: "Wireless", value: "Wi-Fi 802.11 b/g/n · BT 4.2 BLE" },
        { label: "Modules", value: "15+ sensors and interfaces" },
        { label: "Cloud", value: "MQTT · Firebase" },
      ],
    },
    {
      title: "Power & board",
      rows: [
        { label: "DC input", value: "7 – 12 V" },
        { label: "Regulated output", value: "3.3 V" },
        { label: "Protection", value: "Reverse polarity" },
        { label: "Power regulation", value: "On-board" },
        { label: "Controls", value: "User buttons · status LEDs" },
        { label: "Design", value: "Compact · ergonomic" },
      ],
    },
  ] satisfies SouryaProSpecGroup[],
  features: [
    {
      icon: "cpu",
      title: "Dual-controller architecture",
      description:
        "STM32 handles real-time control and peripherals while the ESP32 manages Wi-Fi, Bluetooth, and cloud traffic.",
    },
    {
      icon: "performance",
      title: "250 MHz real-time MCU",
      description:
        "ARM Cortex-M4 performance for control loops, motion, and fast sensor sampling — without a second controller.",
    },
    {
      icon: "wifi",
      title: "Wi-Fi + Bluetooth 4.2 BLE",
      description:
        "Dual-core ESP32 connectivity for dashboards, remote control, and over-the-air updates.",
    },
    {
      icon: "io",
      title: "36 GPIO pins",
      description: "3.3 V logic and multiple expansion headers for sensors, drivers, and displays.",
    },
    {
      icon: "adc",
      title: "8-channel 12-bit ADC",
      description: "Read analog sensors across a 0 – 3.3 V range with twelve-bit resolution.",
    },
    {
      icon: "pwm",
      title: "PWM for motion",
      description: "Multiple PWM outputs for motors, servos, and LED dimming from the same board.",
    },
    {
      icon: "usb",
      title: "USB Type-C programming",
      description: "Power, flash, and debug over USB Type-C or USB-to-UART — no extra programmer.",
    },
    {
      icon: "power",
      title: "7–12 V input, 3.3 V regulated",
      description: "On-board regulation feeds logic and peripherals from a single DC supply.",
    },
    {
      icon: "protection",
      title: "Reverse polarity protection",
      description: "Built-in protection against wiring mistakes when prototyping power circuits.",
    },
    {
      icon: "switches",
      title: "User buttons and status LEDs",
      description: "On-board controls and indicators for mode selection and quick diagnostics.",
    },
    {
      icon: "code",
      title: "C, C++ and MicroPython",
      description:
        "Start in MicroPython, move to C or C++ when a project needs the extra headroom.",
    },
    {
      icon: "design",
      title: "Compact, industrial-grade build",
      description:
        "An ergonomic leaf-shaped board with industrial-grade components for real builds.",
    },
  ] satisfies SouryaProFeature[],
  modules: [
    { icon: "ultrasonic", label: "Ultrasonic sensor" },
    { icon: "ir", label: "IR sensor" },
    { icon: "oled", label: "OLED display" },
    { icon: "lcd", label: "LCD (I2C) display" },
    { icon: "gps", label: "GPS module" },
    { icon: "gsm", label: "GSM module" },
    { icon: "bluetooth", label: "Bluetooth module" },
    { icon: "wifi", label: "Wi-Fi module" },
    { icon: "relay", label: "Relay module" },
    { icon: "servo", label: "Servo motor" },
    { icon: "motor", label: "DC motor" },
    { icon: "stepper", label: "Stepper motor" },
    { icon: "temperature", label: "Temperature sensor" },
    { icon: "rfid", label: "RFID module" },
    { icon: "sdcard", label: "SD card module" },
    { icon: "more", label: "And more" },
  ] satisfies SouryaProModule[],
  programming: [
    { name: "C", detail: "Bare-metal and HAL firmware on the STM32." },
    { name: "C++", detail: "Structured firmware for larger robotics builds." },
    { name: "MicroPython", detail: "Fast prototyping on the ESP32 side." },
  ],
  variants: [
    {
      name: "SouryaPro",
      shortName: "SouryaPro",
      badge: "Flagship",
      priceNote: "Price on request",
      features: [
        "STM32 Cortex-M4 up to 250 MHz",
        "ESP32 dual-core Wi-Fi + BLE",
        "36 GPIO · 8-channel 12-bit ADC",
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
  applications: [
    {
      icon: "robotics",
      title: "Robotics",
      description: "Real-time control for line followers, arms, and autonomous platforms.",
      examples: ["Line follower", "Maze solver", "Robotic arm", "AGV / AMR"],
    },
    {
      icon: "iot",
      title: "IoT & connectivity",
      description: "Publish sensor data and control devices over Wi-Fi and MQTT.",
      examples: ["Smart home", "Cloud monitoring", "Data logging", "MQTT / Firebase"],
    },
    {
      icon: "industrial",
      title: "Industrial automation",
      description: "Prototype control panels, CAN nodes, and data-acquisition rigs.",
      examples: ["PLC systems", "CAN networks", "Data acquisition", "Industrial sensors"],
    },
    {
      icon: "ai",
      title: "AI & edge computing",
      description: "Run vision and predictive models close to the sensors.",
      examples: ["Vision systems", "Predictive maintenance", "Edge AI projects"],
    },
    {
      icon: "education",
      title: "Education & research",
      description: "Teach embedded systems with one board that covers both processors.",
      examples: ["Engineering projects", "Embedded learning", "R&D and prototyping"],
    },
    {
      icon: "smart",
      title: "Smart systems",
      description: "Deploy connected sensing in agriculture, buildings, and the environment.",
      examples: ["Smart agriculture", "Environmental monitoring", "Smart devices"],
    },
  ] satisfies SouryaProApplication[],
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
