const Footer = () => {
  return (
    <footer className="grid grid-cols-2 items-start gap-7 bg-forest px-[7%] py-[55px] text-xs text-[#d8e3d7] min-[701px]:flex min-[701px]:items-center min-[701px]:justify-between min-[701px]:gap-[25px] [&>span]:text-[#a8baad] [&>a:last-child]:border-b [&>a:last-child]:border-[#97ae9c] [&>a:last-child]:pb-1.5">
      <a
        href="#inicio"
        className="inline-flex flex-col items-start leading-none text-[#f5f3eb] min-[701px]:items-center [&_span]:font-display [&_span]:text-[17px] [&_span]:italic [&_strong]:font-display [&_strong]:text-[17px] [&_strong]:font-normal [&_strong]:tracking-[.16em] min-[701px]:[&_strong]:text-[20px]"
      >
        <span>Trio</span>
        <strong>INTERMEZZO</strong>
      </a>
      <p>Música para os momentos que ficam.</p>
      <span>Rio de Janeiro, Brasil</span>
      <a href="#inicio">Voltar ao início ↑</a>
    </footer>
  );
};

export default Footer;
