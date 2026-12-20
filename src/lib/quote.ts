import { whatsapp } from "./site";

export type Quote = {
  name: string;
  event: string;
  date: string;
  location: string;
  details: string;
};

export const buildQuoteUrl = (values: Quote): string => {
  const lines = [
    `Olá, Trio Intermezzo! Meu nome é ${values.name.trim()} e gostaria de conversar sobre meu evento.`,
    `Evento: ${values.event}`,
    values.date && `Data: ${values.date.split("-").reverse().join("/")}`,
    values.location.trim() && `Local: ${values.location.trim()}`,
    values.details.trim() && `Detalhes: ${values.details.trim()}`,
  ].filter(Boolean);
  return `${whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
};
