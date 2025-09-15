import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-300 p-4 text-center text-sm text-gray-700">
      <a href="/inicio" className="mx-2 hover:underline">
        Início
      </a>
      |
      <a href="/lembretes" className="mx-2 hover:underline">
        Lembretes
      </a>
      |
      <a href="/contato" className="mx-2 hover:underline">
        Contato
      </a>
      |
      <a href="/faq" className="mx-2 hover:underline">
        FAQ
      </a>
    </footer>
  );
};
