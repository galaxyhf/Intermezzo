export const events = [
  "Casamento",
  "Renovação de votos",
  "Festa de 15 anos",
  "Recepção",
  "Inauguração",
  "Outro evento",
];
export const photo = (name: string) =>
  `${import.meta.env.BASE_URL}images/${name}.jpeg`;
export const portfolioUrl = `${import.meta.env.BASE_URL}portfolio-trio-intermezzo.pdf`;
export const phoneDisplay = "(21) 97067-3007";
export const whatsapp = "https://wa.me/5521970673007";
export const whatsappContact = `${whatsapp}?text=${encodeURIComponent("Olá! Conheci o Trio Intermezzo e gostaria de saber mais sobre a disponibilidade e os valores para o meu evento. 💚")}`;
