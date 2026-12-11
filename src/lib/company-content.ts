import { siteAssets } from "@/lib/site-assets";

export type HeroSlide = {
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** How the image fills the hero frame. Cut-out product shots use contain. */
  fit?: "cover" | "contain";
  /** Multiply a white studio background into the frame so it blends. */
  imageBlend?: boolean;
  cta?: { label: string; to: "/products" };
};

export const heroSlides: HeroSlide[] = [
  {
    label: "Internet of Things",
    title: "Connected systems. Better decisions.",
    description:
      "Real-time data collection and analysis help teams make informed decisions, automate work, and improve operational efficiency.",
    image: siteAssets.iotHero,
    imageAlt: "Connected technology systems representing Internet of Things solutions",
  },
  {
    label: "Drone solutions",
    title: "A clearer view from above.",
    description:
      "Drone services support aerial surveying, precision agriculture, and real-time monitoring with greater efficiency and accuracy.",
    image: siteAssets.souryaProDrone,
    imageAlt:
      "A SouryaPro-powered drone built by the KanProkaGno team, with the leaf-shaped board at its centre",
    fit: "contain",
    imageBlend: true,
  },
  {
    label: "SouryaPro Board 2.0",
    title: "Our own hardware. Built to build on.",
    description:
      "SouryaPro Board 2.0 pairs a 250 MHz STM32 Cortex-M4 with a dual-core ESP32, 32 GPIO and an 8-channel ADC — the in-house platform behind our drones, robots and IoT builds.",
    image: siteAssets.souryaProBoardAngle,
    imageAlt: "The SouryaPro Board 2.0 leaf-shaped PCB",
    fit: "contain",
    cta: { label: "Explore SouryaPro Board 2.0", to: "/products" },
  },
];

export const companyPrinciples = [
  {
    title: "Vision",
    icon: "visibility",
    content:
      "To be a pioneer in technology and education, transforming technology into a strategic partner through open-ended solutions.",
  },
  {
    title: "Mission",
    icon: "work",
    content:
      "To deliver cost-effective, consistent, trustworthy, and customer-centric enterprise solutions through innovation and agility.",
  },
  {
    title: "Objective",
    icon: "trending_up",
    content:
      "Leverage recent IT technologies and efficient delivery strategies to create value for every stakeholder.",
  },
  {
    title: "KanProkaGno Innovation Private Limited",
    icon: "bolt",
    content:
      "An aggregator for enterprise services, harnessing emerging technology and collaboration to deliver better products.",
  },
];

export const strategyItems = [
  "Artificial Intelligence & Machine Learning",
  "Blockchain",
  "Business Analytics",
  "Data and Stream Analytics",
  "Data Science",
  "Deep Learning",
  "Drone Technology",
  "Finance Analytics",
  "Internet of Things",
  "Robotic Automation",
  "Robotics",
];

export const mottoMilestones = [
  { title: "Imagine", description: "We imagine the future and bring transformative solutions." },
  {
    title: "Ideate",
    description: "We shape ideas into efficient, scalable, flexible, and cost-effective solutions.",
  },
  { title: "Innovate", description: "We innovate with agility and emerging technology." },
  {
    title: "Implement",
    description: "We implement solutions that are robust, reliable, and practical.",
  },
  {
    title: "Integrate",
    description: "We build solutions that are scalable and ready for what comes next.",
  },
];

export const trainingHighlights = [
  {
    id: "iot",
    title: "INTERNET OF THINGS",
    subtitle: "Revolutionizing Connectivity",
    description:
      "IoT is transforming industries by connecting devices, systems, and data—from smart homes to industrial automation.",
    image: siteAssets.iotTraining,
    imageAlt: "Internet of Things learning program",
  },
  {
    id: "drones",
    title: "DRONES",
    subtitle: "Unmanned Aerial Innovations",
    description:
      "Explore how drones are changing agriculture, delivery, surveying, and monitoring through efficient automation.",
    image: siteAssets.droneTraining,
    imageAlt: "Drone technology learning program",
  },
  {
    id: "robotics",
    title: "ROBOTICS",
    subtitle: "Intelligent machines in motion",
    description:
      "Explore how robots combine sensors, control systems, and automation to perform practical tasks across industries.",
    image: siteAssets.roboticsTraining,
    imageAlt: "Robotic arm and autonomous robot in an engineering lab",
  },
];

export const serviceItems = [
  {
    title: "Theme of Concept (ToC)",
    content:
      "A clear roadmap is crucial for product success. Our Theme of Concept service creates clarity and precision from the start.",
    image: siteAssets.conceptService,
    imageAlt: "Planning a technology concept",
    icon: "📝",
  },
  {
    title: "Nearshore Outsourcing",
    content:
      "Scale operations efficiently by connecting with a global talent pool that integrates with your business needs.",
    image: siteAssets.nearshoreService,
    imageAlt: "A team collaborating on a project",
    icon: "🌐",
  },
  {
    title: "Product-Based Experiential Learning",
    content:
      "Build practical skills through hands-on learning designed for dynamic, product-driven environments.",
    image: siteAssets.learningService,
    imageAlt: "A learner working through a digital course",
    icon: "🧠",
  },
  {
    title: "Design, Develop, and Deploy (DDD)",
    content:
      "From concept to launch, our DDD service streamlines product development and delivers practical outcomes.",
    image: siteAssets.designService,
    imageAlt: "A product team planning a digital interface",
    icon: "🚀",
  },
];

export const productCategories = ["All", "Electronics", "Fashion", "Home", "Sports"] as const;

export const productCatalog = Array.from({ length: 25 }, (_, index) => ({
  id: index + 1,
  name: `Product ${index + 1}`,
  category: productCategories[index % productCategories.length] ?? "Misc",
  price: (index + 1) * 10,
}));
