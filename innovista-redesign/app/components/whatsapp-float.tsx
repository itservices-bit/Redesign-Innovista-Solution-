"use client";

import { FaWhatsapp } from "react-icons/fa";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919910725743?text=Hi%20Innovista%20Solution%2C%20I%20have%20an%20enquiry%20about%20your%20services."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp us"
      className="whatsapp-float"
    >
      <FaWhatsapp size={24} color="#FFFFFF" />
    </a>
  );
}
