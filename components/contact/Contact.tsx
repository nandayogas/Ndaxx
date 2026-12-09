import Magnetic from "@/components/effects/Magnetic";

export default function Contact() {
  return (
    <section id="contact" className="flex min-h-[90vh] flex-col justify-between border-t border-white/10 px-[6vw] py-28">
      <div>
        <div className="mono">05 / CONTACT</div>
        <h2 className="display mt-6 text-[clamp(64px,13vw,220px)]">
          LET&apos;S CREATE<br />SOMETHING<br />
          <span className="text-pink">UNEXPECTED.</span>
        </h2>
      </div>
      <div className="mt-14 flex flex-wrap gap-4">
        <Magnetic>
          <a className="btn" href="mailto:email@example.com">EMAIL</a>
        </Magnetic>
        <Magnetic>
          <a className="btn" href="https://instagram.com/username" target="_blank" rel="noopener noreferrer">INSTAGRAM</a>
        </Magnetic>
        <Magnetic>
          <a className="btn" href="https://wa.me/620000000000" target="_blank" rel="noopener noreferrer">WHATSAPP</a>
        </Magnetic>
      </div>
    </section>
  );
}
