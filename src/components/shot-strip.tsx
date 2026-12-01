import Image from "next/image";
import { SHOWCASE_FILM, SHOWCASE_GRAMMAR, SHOWCASE_STILL } from "@/shared/showcase-film";
import { formatCredits, formatCreditUsd, quoteVideo } from "@/shared/economy";
import { publicAsset } from "@/shared/public-asset";

const heroStill = SHOWCASE_FILM.shots[0];

export function ShotStrip() {
  return (
    <section className="cinema-block" aria-labelledby="grammar-title">
      <h2 id="grammar-title">Direct the camera, not a slot machine.</h2>
      <p className="cinema-note">
        Focal length is direction. The price is the quote for a 5 second clip at that resolution.
      </p>
      <div className="cinema-animatic" aria-label="Shot grammar animatic">
        <div className="cinema-animatic-frame">
          <Image
            src={publicAsset(heroStill.still)}
            alt={heroStill.alt}
            width={SHOWCASE_STILL.width}
            height={SHOWCASE_STILL.height}
            sizes="(max-width: 860px) 100vw, 1080px"
          />
          <span className="cinema-animatic-scan" aria-hidden="true" />
        </div>
        <ul className="cinema-grammar-overlays">
          {SHOWCASE_GRAMMAR.map((card) => {
            const shot = SHOWCASE_FILM.shots.find((item) => item.id === card.shotId);
            if (!shot) return null;
            const quote = quoteVideo(shot.resolution, shot.seconds);
            return (
              <li key={card.shotId} className="cinema-grammar-callout">
                <h3>{card.title}</h3>
                <p className="cinema-spec">{shot.resolution} · {shot.seconds}s</p>
                <p className="cinema-price">
                  {formatCredits(quote.millicredits)} cr · {formatCreditUsd(quote.millicredits)}
                </p>
                <p>{card.note}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}