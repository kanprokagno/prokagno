import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Bluetooth,
  Bot,
  Brain,
  CircuitBoard,
  Cloud,
  Cog,
  Cpu,
  Factory,
  Fan,
  Gauge,
  GraduationCap,
  Info,
  Layers,
  Lightbulb,
  Mail,
  MapPin,
  MemoryStick,
  Monitor,
  MoreHorizontal,
  Phone,
  PlugZap,
  Power,
  Radar,
  Radio,
  ScanLine,
  Signal,
  Sprout,
  Star,
  Tablet,
  Thermometer,
  Usb,
  Waves,
  Wifi,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteAssets } from "@/lib/site-assets";
import { souryaPro } from "@/lib/sourya-pro";

const skills = [
  { icon: Cpu, title: "Dual controller", detail: "STM32 + ESP32" },
  { icon: Wifi, title: "Wi-Fi & Bluetooth", detail: "ESP32 module" },
  { icon: CircuitBoard, title: "Rich connectivity", detail: "UART, SPI, I²C, CAN, PWM" },
  { icon: Bot, title: "Robotics ready", detail: "Motors, sensors & actuators" },
  { icon: Lightbulb, title: "Built for innovation", detail: "Students, makers, researchers" },
  { icon: GraduationCap, title: "Education ready", detail: "Learn, build, innovate" },
];

const specGroups = [
  {
    icon: Cpu,
    label: "Processor",
    lines: ["STM32 ARM Cortex®-M4, Up to 250 MHz", "ESP32 Dual Core 240 MHz"],
  },
  {
    icon: MemoryStick,
    label: "Memory",
    lines: ["STM32: 2 MB Flash, 640 KB SRAM", "ESP32: 4 MB Flash, 520 KB SRAM"],
  },
  {
    icon: CircuitBoard,
    label: "GPIO",
    lines: ["32 GPIO Pins (3.3 V Logic)", "Multiple GPIO Expansion"],
  },
  {
    icon: Activity,
    label: "ADC",
    lines: ["8 ADC Channels (12-bit)", "Analog Input Range: 0 – 3.3 V"],
  },
  {
    icon: Waves,
    label: "PWM",
    lines: ["Multiple PWM Outputs", "Motor, Servo, LED Dimming"],
  },
  {
    icon: Usb,
    label: "Communication",
    lines: ["UART, SPI, I²C, I3C, CAN", "USB Type-C, USB to UART"],
  },
  {
    icon: PlugZap,
    label: "Power supply",
    lines: [
      "Input Voltage: 7 V – 12 V DC",
      "3.3 V Regulated Output",
      "Reverse Polarity Protection",
    ],
  },
  {
    icon: Star,
    label: "Other features",
    lines: ["User Buttons, Status LEDs", "On-board Power Regulation", "Compact & Ergonomic Design"],
  },
];

const moduleIcons = {
  ultrasonic: Radar,
  ir: ScanLine,
  oled: Monitor,
  lcd: Tablet,
  gps: MapPin,
  gsm: Signal,
  bluetooth: Bluetooth,
  wifi: Wifi,
  relay: Power,
  servo: Gauge,
  motor: Cog,
  stepper: Fan,
  temperature: Thermometer,
  rfid: Radio,
  sdcard: MemoryStick,
  more: MoreHorizontal,
} as const;

const posterModules = [
  { icon: "ultrasonic", label: "Ultrasonic sensor" },
  { icon: "ir", label: "IR sensor" },
  { icon: "oled", label: "OLED display" },
  { icon: "lcd", label: "LCD (I²C) display" },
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
  { icon: "more", label: "And more…" },
] as const;

const keyFeatures = [
  "Dual processor architecture (STM32 + ESP32)",
  "High performance 250 MHz MCU",
  "Wi-Fi & Bluetooth connectivity (ESP32)",
  "Rich GPIO expansion",
  "Multiple communication interfaces",
  "Robotics & IoT ready",
  "Industrial grade components",
  "User buttons & status LEDs",
  "Compact & ergonomic design",
];

const whyChoose = [
  "High performance & reliable",
  "Rich connectivity options",
  "Robotics & IoT ready",
  "Easy to use & beginner friendly",
  "Open source friendly",
  "Perfect for students, researchers & innovators",
  "Compact, robust & future ready",
];

const applications = [
  {
    icon: Bot,
    title: "Robotics",
    items: ["Line follower", "Maze solver", "Robotic arm", "AGV / AMR"],
  },
  {
    icon: Cloud,
    title: "IoT & connectivity",
    items: ["Smart home", "Cloud monitoring", "Data logging", "MQTT / Firebase"],
  },
  {
    icon: Factory,
    title: "Industrial automation",
    items: ["PLC systems", "CAN networks", "Data acquisition", "Industrial sensors"],
  },
  {
    icon: Brain,
    title: "AI & edge computing",
    items: ["Vision systems", "Predictive maintenance", "Edge AI projects"],
  },
  {
    icon: GraduationCap,
    title: "Education & research",
    items: ["Engineering projects", "Embedded systems learning", "R&D and prototyping"],
  },
  {
    icon: Sprout,
    title: "Smart systems",
    items: ["Smart agriculture", "Environmental monitoring", "Smart devices"],
  },
];

function BrandBlock() {
  return (
    <div className="sp-brand">
      <p className="sp-brand__lockup">
        <span className="sp-brand__name">SouryaPro</span>
        <span className="sp-brand__version">2.0</span>
      </p>

      <h1 className="sp-wordmark">
        SouryaPro{" "}
        <span>Board 2.0</span>
      </h1>

      <p className="sp-subtitle">Smart Embedded Development Platform</p>

      <div className="sp-rule" aria-hidden="true" />

      <p className="sp-tagline">
        Engineered for intelligent.
        <br />
        Empowered for tomorrow.
      </p>

      <ul className="sp-skills">
        {skills.map((skill) => (
          <li key={skill.title}>
            <span className="sp-skill__icon">
              <skill.icon size={17} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <strong>{skill.title}</strong>
            <span>{skill.detail}</span>
          </li>
        ))}
      </ul>

      <div className="sp-actions">
        <Button asChild size="lg" className="site-cta">
          <Link to="/products" hash="preorder">
            Pre-order SouryaPro
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="site-cta">
          <a href="#souryapro-specs">Technical specifications</a>
        </Button>
      </div>
    </div>
  );
}

function SpecPanel() {
  return (
    <div className="sp-panel sp-panel--specs" id="souryapro-specs">
      <p className="sp-panel__head sp-panel__head--navy">
        <Cog size={15} strokeWidth={1.8} aria-hidden="true" />
        Technical specifications
      </p>

      <dl className="sp-specs">
        {specGroups.map((group) => (
          <div className="sp-spec" key={group.label}>
            <span className="sp-spec__icon">
              <group.icon size={15} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <dt>{group.label}</dt>
            <dd>
              {group.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ModulePanel() {
  return (
    <div className="sp-panel sp-panel--modules" id="souryapro-modules">
      <p className="sp-panel__head sp-panel__head--green">Supported modules &amp; interfaces</p>

      <ul className="sp-modules">
        {posterModules.map((module) => {
          const Icon = moduleIcons[module.icon] ?? Cpu;
          return (
            <li key={module.label}>
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
              <span>{module.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AboutPanel() {
  return (
    <div className="sp-card sp-about">
      <p className="sp-card__head sp-card__head--navy">
        <Info size={14} strokeWidth={2} aria-hidden="true" />
        About SouryaPro Board 2.0
      </p>
      <p className="sp-about__copy">
        SouryaPro Board 2.0 is a next-generation embedded development platform that combines the
        high-performance STM32 microcontroller with ESP32 connectivity. It is designed for students,
        researchers, innovators and industries to build smart, connected and intelligent solutions.
      </p>
    </div>
  );
}

function ArchitecturePanel() {
  return (
    <div className="sp-card sp-arch">
      <p className="sp-arch__title">Dual controller architecture</p>

      <div className="sp-arch__grid">
        <div className="sp-arch__node">
          <span className="sp-arch__badge">Primary MCU</span>
          <h3>STM32</h3>
          <ul>
            <li>ARM® Cortex®-M4</li>
            <li>Up to 250 MHz</li>
            <li>High performance</li>
            <li>Real-time control</li>
            <li>Rich peripherals</li>
          </ul>
        </div>

        <span className="sp-arch__link" aria-hidden="true">
          ↔
        </span>

        <div className="sp-arch__node">
          <span className="sp-arch__badge">Connectivity MCU</span>
          <h3>ESP32</h3>
          <ul>
            <li>Dual core 240 MHz</li>
            <li>Wi-Fi 802.11 b/g/n</li>
            <li>Bluetooth 4.2 BLE</li>
            <li>Internet connectivity</li>
            <li>Cloud communication</li>
          </ul>
        </div>
      </div>

      <div className="sp-arch__collab">
        <p className="sp-arch__collab-title">Seamless collaboration</p>
        <p>
          STM32 handles real-time tasks and peripherals while ESP32 manages wireless communication
          and IoT connectivity.
        </p>
      </div>
    </div>
  );
}

function CardList({
  title,
  items,
  tone,
  id,
}: {
  title: string;
  items: string[];
  tone: "navy" | "green";
  id?: string;
}) {
  return (
    <div className="sp-card sp-list" id={id}>
      <p className={`sp-card__head sp-card__head--${tone}`}>{title}</p>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProgrammingPanel() {
  return (
    <div className="sp-card sp-programming">
      <p className="sp-programming__title">
        <Layers size={15} strokeWidth={1.8} aria-hidden="true" />
        Programming support
      </p>
      <p className="sp-programming__lead">
        Work with
        <span>C</span>
        <span>C++</span>
        <span>MicroPython</span>
      </p>
      <p className="sp-programming__copy">
        Develop your applications using C, C++ and MicroPython for embedded systems, robotics and
        IoT.
      </p>
    </div>
  );
}

function ApplicationsPanel() {
  return (
    <div className="sp-panel sp-panel--apps" id="souryapro-applications">
      <p className="sp-panel__head sp-panel__head--purple">Applications</p>

      <ul className="sp-apps">
        {applications.map((application) => (
          <li key={application.title}>
            <span className="sp-apps__icon">
              <application.icon size={28} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <div>
              <h3>{application.title}</h3>
              <ul>
                {application.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactStrip() {
  return (
    <div className="sp-contact">
      <p className="sp-panel__head sp-panel__head--orange">Contact information</p>

      <div className="sp-contact__grid">
        <div className="sp-contact__item">
          <span>
            <MapPin size={18} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <div>
            <strong>Address</strong>
            <p>
              17-2-40, Chinakakani,
              <br />
              Mangalagiri, Guntur,
              <br />
              Andhra Pradesh 522503
            </p>
          </div>
        </div>

        <div className="sp-contact__item">
          <span>
            <Mail size={18} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <div>
            <strong>Email</strong>
            <p>
              <a href="mailto:info@prokagno.co.in">info@prokagno.co.in</a>
            </p>
          </div>
        </div>

        <div className="sp-contact__item">
          <span>
            <Phone size={18} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <div>
            <strong>Phone</strong>
            <p>
              <a href="tel:+918985930500">+91 89859 30500</a>
            </p>
          </div>
        </div>

        <img
          className="sp-contact__logo"
          src={siteAssets.logo}
          alt="KanProkaGno Innovation Private Limited"
          width={132}
          height={44}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}

function PosterBand() {
  return (
    <div className="sp-band">
      <p>
        <span aria-hidden="true">◆</span>
        Designed in India
      </p>
      <p>
        <span aria-hidden="true">◎</span>
        Engineered for innovators
      </p>
      <p>
        <span aria-hidden="true">✓</span>
        Quality you can trust
      </p>
      <p className="sp-band__claim">
        Powering innovation.
        <span>Shaping the future.</span>
      </p>
    </div>
  );
}

export function SouryaPoster() {
  return (
    <section className="sourya-poster" id="souryapro" aria-label="SouryaPro Board 2.0 poster">
      <div className="site-container">
        <div className="sp-top">
          <BrandBlock />

          <div className="sp-media">
            <img
              src={souryaPro.image}
              srcSet={`${souryaPro.imageSmall} 420w, ${souryaPro.image} 720w`}
              sizes="(min-width: 1024px) 32rem, 82vw"
              alt={souryaPro.imageAlt}
              width={souryaPro.imageWidth}
              height={souryaPro.imageHeight}
              loading="eager"
              decoding="async"
            />
            <p className="sp-media__caption">
              SouryaPro Board 2.0 · Smart embedded development platform
            </p>
          </div>
        </div>

        <div className="sp-spec-row">
          <SpecPanel />
          <ModulePanel />
        </div>

        <div className="sp-lower">
          <AboutPanel />
          <ArchitecturePanel />
        </div>

        <div className="sp-lists">
          <CardList title="Key features" items={keyFeatures} tone="navy" id="souryapro-features" />
          <CardList title="Why choose SouryaPro board?" items={whyChoose} tone="green" />
          <ProgrammingPanel />
        </div>

        <ApplicationsPanel />
        <ContactStrip />
        <PosterBand />
      </div>
    </section>
  );
}
