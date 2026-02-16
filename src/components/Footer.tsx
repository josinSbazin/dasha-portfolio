export default function Footer() {
  return (
    <footer className="border-t border-[#252525] py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[#8A8580] text-sm">
          &copy; {new Date().getFullYear()} Dasha. Все права защищены.
        </p>
        <a
          href="#"
          className="text-[#8A8580] hover:text-[#C8A87C] text-sm transition-colors duration-300"
        >
          Наверх &uarr;
        </a>
      </div>
    </footer>
  );
}
