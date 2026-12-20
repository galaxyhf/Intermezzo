export type Quote = {
  name: string;
  event: string;
  date: string;
  location: string;
  details: string;
};
export const events = [
  "Casamento",
  "Renovação de votos",
  "Festa de 15 anos",
  "Recepção",
  "Inauguração",
  "Outro evento",
];
export const photo = (name: string) =>
  `${import.meta.env.BASE_URL}images/${name}.webp`;
export const portfolioUrl = `${import.meta.env.BASE_URL}portfolio-trio-intermezzo.pdf`;
export const whatsapp = "https://wa.me/5521974503249";
