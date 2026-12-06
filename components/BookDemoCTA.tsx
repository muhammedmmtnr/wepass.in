'use client';

import { ArrowRight } from 'lucide-react';

export default function BookDemoCTA() {
  return (
    <a
      href="https://wa.me/917406400140?text=Chat%20with%20WE%20PASS%20on%20WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
      className="home-primary-button"
    >
      Book a Demo <ArrowRight aria-hidden="true" />
    </a>
  );
}
