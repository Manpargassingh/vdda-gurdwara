import Link from "next/link";
import { ArrowRight, Headphones, Play, Volume2 } from "lucide-react";

export function HukamnamaCard() {
  return (
    <article className="panel hukamnama">
      <div className="section-title">
        <Headphones aria-hidden="true" />
        <h2>Daily Hukamnama</h2>
      </div>
      <div className="tabs" aria-label="Hukamnama language tabs">
        <button className="active" type="button">Gurmukhi</button>
        <button type="button">Punjabi</button>
        <button type="button">English</button>
      </div>
      <blockquote className="gurmukhi">
        ਕਹੁ ਨਾਨਕ ਪ੍ਰਭ ਮੇਰੈ ਸਾਥਿ ॥
        <br />
        ਸੇਈ ਸਹਜਿ ਸੁਖੀਏ ਜਿਨ ਹਰਿ ਨਾਮੁ ਵਸਿਆ ਮਨਿ ਆਥਿ ॥
      </blockquote>
      <p className="translation">
        O Nanak, the One is always with us; peace comes to those who keep Naam
        alive in the heart.
      </p>
      <div className="audio-player" aria-label="Hukamnama audio player">
        <Play size={18} />
        <span>0:00 / 1:32</span>
        <div className="audio-line"><span /></div>
        <Volume2 size={18} />
      </div>
      <Link href="/daily-schedule#hukamnama" className="text-link">
        View full Hukamnama <ArrowRight size={16} />
      </Link>
    </article>
  );
}
