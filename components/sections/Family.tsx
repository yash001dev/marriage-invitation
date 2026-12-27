import { wedding } from "@/config/wedding";
import Backdrop from "../Backdrop";
import Html, { Rule } from "../Html";

export default function Family() {
  const f = wedding.withLove;
  return (
    <section className="sec" id="family">
      <Backdrop image={f.backgroundImage} art={f.backgroundArt} />
      <div className="scrim" />
      <div className="wrap wrap--center">
        <div className="sec-head">
          <Html className="eyebrow reveal" html={f.eyebrow} />
          <Html as="h2" className="h2 reveal" html={f.heading} />
          <Rule />
          <Html className="lead reveal" html={f.text} />
        </div>
        <div className="grid-family">
          {f.families.map((fam, i) => (
            <div className={`fcard reveal${fam.wide ? " fcard--wide" : ""}`} key={i}>
              <Html className="fcard__side" html={fam.side} />
              <Html className="fcard__name" html={fam.familyName} />
              <Html className="fcard__parents" html={fam.parents} />
              {fam.pairs ? (
                <div className="fcard__pairs">
                  {fam.pairs.map((pair, n) => (
                    <div className="fcard__pair" key={n}>
                      <p>{pair[0]}</p>
                      <p>{pair[1]}</p>
                    </div>
                  ))}
                </div>
              ) : null}
              {fam.voices ? (
                <div className="fcard__voices">
                  {fam.voices.map((v, n) => (
                    <div key={n}>
                      <Html className="fcard__speaker" html={v.speaker} />
                      <Html className="fcard__verse" html={v.verse} />
                    </div>
                  ))}
                </div>
              ) : null}
              <Html className="fcard__closing" html={fam.closing} />
              <Html className="fcard__note" html={fam.note} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
