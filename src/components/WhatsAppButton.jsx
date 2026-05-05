import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const phoneNumber = "919876543210"; // Replace with actual number
  const message = encodeURIComponent("Hello! I'm interested in return gifts from TANU RETURN GIFTS. Could you please share more details?");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a 
      href={whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="whatsapp-float"
      aria-label="Order on WhatsApp"
    >
      <MessageCircle size={30} />
      <span className="tooltip">Chat with us!</span>

    </a>
  );
};

export default WhatsAppButton;
