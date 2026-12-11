import { createFileRoute } from "@tanstack/react-router";

import { ProductsPage } from "@/components/pages/products-page";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "SouryaPro Board 2.0 | KanProkaGno Innovation Private Limited" },
      {
        name: "description",
        content:
          "SouryaPro (Board 2.0) pairs a 250 MHz STM32 Cortex-M4 with a dual-core ESP32 for robotics, IoT, and the classroom. 32 GPIO, USB Type-C, and Wi-Fi + BLE.",
      },
      {
        property: "og:title",
        content: "SouryaPro Board 2.0 | KanProkaGno Innovation Private Limited",
      },
      {
        property: "og:description",
        content:
          "Meet SouryaPro — a dual-controller STM32 + ESP32 development board with 32 GPIO, Wi-Fi, Bluetooth, and C, C++ and MicroPython support.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});
