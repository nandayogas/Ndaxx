export default function Footer() {
  return (
    <footer className="mono flex flex-wrap justify-between gap-4 border-t border-white/10 px-[6vw] pb-16 pt-10 text-neutral-500">
      <span>© {new Date().getFullYear()} FRAME//RAW — PINKPRINT EDITION</span>
      <span>ALL RIGHTS RESERVED</span>
    </footer>
  );
}
