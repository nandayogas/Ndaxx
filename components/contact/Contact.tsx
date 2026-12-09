import { ArrowRight } from "lucide-react";
import Magnetic from "@/components/effects/Magnetic";

export default function Contact() {
  return (
    <section id="contact" className="grid-bg relative border-t border-steel px-[6vw] py-32 text-center">
      <div className="mono">03 / CONTACT</div>
      <h2 className="display mx-auto mt-6 text-[clamp(64px,12vw,200px)]">JOIN THE JOURNEY</h2>
      <p className="mx-auto mt-8 max-w-xl text-lg text-silver/80">Let&apos;s create something extraordinary.</p>
      <div className="mt-14 flex justify-center">
        <Magnetic>
          <a href="mailto:email@example.com" className="btn btn-glow">
            GET IN TOUCH <ArrowRight size={16} />
          </a>
        </Magnetic>
      </div>
    </section>
  );
}
