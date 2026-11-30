import Image from "next/image";
import { PIPELINE_FRAMES, SHOWCASE_FILM } from "@/shared/showcase-film";
import { landing } from "@/shared/content";
import { publicAsset } from "@/shared/public-asset";

export function CinemaPipeline() {
  return (
    <section className="cinema-block" aria-labelledby="pipeline-title">
      <h2 id="pipeline-title">Premise to cut in four moves.</h2>
      <div className="cinema-pipeline">
        {landing.pipeline.map((step, index) => {
          const frame = PIPELINE_FRAMES[index];
          const isBrief = index === 0;
          return (
            <article key={step.n} className={`cinema-card${isBrief ? " cinema-card-brief" : ""}`}>
              <p className="cinema-slate">{step.n}</p>
              {isBrief ? (
                <span className="cinema-brief-card" role="img" aria-label="Film brief card">
                  <strong>BRIEF</strong>
                  <p>{SHOWCASE_FILM.brief}</p>
                </span>
              ) : (
                <div className={`cinema-mini${index === 1 ? " cinema-mini-cast" : ""}`}>
                  <Image
                    src={publicAsset(frame.src)}
                    alt={frame.alt}
                    width={frame.width}
                    height={frame.height}
                    sizes="(max-width: 860px) 100vw, 240px"
                  />
                </div>
              )}
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}