import React from "react";
import { Button } from "./Button";

type SectionProps = {
  titulo: React.ReactNode;   // pode aceitar <span> OURO!</span>
  descricao?: string;
  imagem?: string;
  altImagem?: string;
  textoBotao?: string;
  linkBotao?: string;
};

export const Section: React.FC<SectionProps> = ({
  titulo,
  descricao,
  imagem,
  altImagem,
  textoBotao,
  linkBotao,
}) => {
  return (
    <section className="p-8 text-center">
      <h2 className="text-xl md:text-2xl text-gray-800 mb-2">{titulo}</h2>
      {descricao && <p className="text-base mb-4">{descricao}</p>}
      {imagem && (
        <img
          src={imagem}
          alt={altImagem || "Imagem da seção"}
          className="block max-w-[90%] md:max-w-[30%] h-auto rounded-xl mx-auto mb-6"
        />
      )}
      {textoBotao && linkBotao && (
        <a href={linkBotao}>
          <Button texto={textoBotao} />
        </a>
      )}
    </section>
  );
};
