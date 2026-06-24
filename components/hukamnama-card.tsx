import Link from "next/link";
import { ArrowRight, Headphones, Play, Volume2 } from "lucide-react";
import { getLatestHukamnama } from "@/lib/content";

const FALLBACK = {
  gurmukhi:
    "ਕਹੁ ਨਾਨਕ ਪ੍ਰਭ ਮੇਰੈ ਸਾਥਿ ॥ ਸੇਈ ਸਹਜਿ ਸੁਖੀਏ ਜਿਨ ਹਰਿ ਨਾਮੁ ਵਸਿਆ ਮਨਿ ਆਥਿ ॥",
  english:
    "O Nanak, the One is always with us; peace comes to those who keep Naam alive in the heart.",
  audio: null as string | null
};

export async function HukamnamaCard() {
  const entry = await getLatestHukamnama();
  const gurmukhi = entry?.gurmukhi_text ?? FALLBACK.gurmukhi;
  const english = entry?.english_translation ?? FALLBACK.english;
  const audio = entry?.audio_url ?? FALLBACK.audio;
  const dateLabel = entry?.hukamnama_date
    ? new Date(entry.hukamnama_date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric"
      })
    : null;

  return (
    <article className="panel hukamnama">
      <div className="section-title between">
        <span>
          <Headphones aria-hidden="true" />
          <h2>Daily Hukamnama</h2>
        </span>
        {dateLabel && <small className="hukamnama-date">{dateLabel}</small>}
      </div>
      <blockquote className="gurmukhi">{gurmukhi}</blockquote>
      {english && <p className="translation">{english}</p>}

      {audio ? (
        <audio controls preload="none" src={audio} className="hukamnama-audio">
          Your browser does not support audio playback.
        </audio>
      ) : (
        <div className="audio-player" aria-label="Hukamnama audio player">
          <Play size={18} />
          <span>0:00 / 1:32</span>
          <div className="audio-line">
            <span />
          </div>
          <Volume2 size={18} />
        </div>
      )}

      <Link href="/daily-schedule#hukamnama" className="text-link">
        View full Hukamnama <ArrowRight size={16} />
      </Link>
    </article>
  );
}
