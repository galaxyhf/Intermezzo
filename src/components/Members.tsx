const Members = () => {
  return (
    <section
      className="mx-[6%] grid grid-cols-3 gap-6 border-y border-[#d7dfd5] py-[26px] min-[701px]:mx-[7%] min-[701px]:grid-cols-4 min-[701px]:gap-5 [&_div]:flex [&_div]:flex-col [&_div]:gap-[7px] [&_div:first-child]:col-span-full min-[701px]:[&_div:first-child]:col-span-1 [&_div:first-child_span]:text-[10px] [&_div:first-child_span]:font-bold [&_div:first-child_span]:tracking-[.17em] [&_span]:text-[11px] [&_span]:text-[#74867c] [&_strong]:font-display [&_strong]:text-[22px] [&_strong]:font-normal min-[701px]:[&_strong]:text-[25px] max-[390px]:[&_strong]:text-[19px]"
      aria-label="Integrantes do trio"
    >
      <div>
        <span>AS VOZES DO TRIO</span>
      </div>
      <div>
        <strong>Lucas</strong>
        <span>Teclado</span>
      </div>
      <div>
        <strong>Nycole</strong>
        <span>Violino</span>
      </div>
      <div>
        <strong>Lethicia</strong>
        <span>Violino</span>
      </div>
    </section>
  );
};

export default Members;
