import { PlayIcon } from './Icons.jsx';
import Navbar from './Navbar.jsx';
import { ReelScreen } from './Art.jsx';

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      <span className="absolute -right-32 -top-36 h-[520px] w-[520px] animate-blob-a rounded-full bg-sun" aria-hidden="true" />
      <span className="absolute -left-32 top-[380px] h-[360px] w-[360px] animate-blob-b rounded-full bg-mint" aria-hidden="true" />
      <div className="relative z-10">
        <Navbar />
        <section className="container-x grid items-center gap-14 pb-24 pt-8 md:grid-cols-2 md:pt-12">
          <div className="grid gap-6">
            <span className="chip w-fit animate-fade-up">Big ideas. Bold creativity. Real impact.</span>
            <h1 className="animate-fade-up text-5xl leading-[1.02] [animation-delay:120ms] sm:text-6xl lg:text-[84px]">
              Content that makes people <span className="text-violet">smile</span>, share and buy.
            </h1>
            <p className="max-w-md animate-fade-up text-lg leading-relaxed text-muted [animation-delay:240ms]">
              BuzzMint turns creative ideas into meaningful digital experiences with creators, UGC and AI video.
            </p>
            <div className="flex animate-fade-up flex-wrap gap-3 [animation-delay:360ms]">
              <a href="#services" className="btn-primary">Explore services</a>
              <a href="#enquiry" className="btn-ghost">Work with us</a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[340px] animate-fade-up py-6 [animation-delay:200ms]">
            <div className="animate-float-slow">
              <div className="relative mx-auto grid h-[540px] w-[290px] place-items-center rounded-[48px] border-8 border-ink bg-white shadow-pop">
                {/* TODO: <ReelScreen /> hata kar yahan apni <video> ya <img> lagao */}
                <ReelScreen className="absolute inset-0 h-full w-full overflow-hidden rounded-[38px]" />
                <span className="relative grid h-20 w-20 place-items-center rounded-full bg-violet text-white">
                  <span className="absolute inset-0 animate-ring rounded-full bg-violet" aria-hidden="true" />
                  <span className="relative"><PlayIcon size={30} /></span>
                </span>
              </div>
            </div>
            {/* Teeno stickers ghoomte rehte hain (drift), aur "Create. Connect. Grow." ke words slide hote hain */}
            <span className="absolute left-0 top-12"><span className="block animate-drift-a rounded-full bg-pinky-soft px-4 py-2.5 text-sm font-extrabold shadow-soft">5000+ creators</span></span>
            <span className="absolute bottom-20 right-0"><span className="block animate-drift-b rounded-full bg-mint px-4 py-2.5 text-sm font-extrabold shadow-soft [animation-delay:-2s]">30+ cities</span></span>
            <span className="absolute -right-2 top-56">
              <span className="block animate-drift-c rounded-full bg-sun px-5 shadow-soft [animation-delay:-1s]" aria-label="Create. Connect. Grow.">
                <span className="block h-10 w-[104px] overflow-hidden text-center text-sm font-extrabold" aria-hidden="true">
                  <span className="block animate-slide-words">
                    {['Create.', 'Connect.', 'Grow.', 'Create.'].map((w, i) => (
                      <span key={i} className="flex h-10 items-center justify-center">{w}</span>
                    ))}
                  </span>
                </span>
              </span>
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}