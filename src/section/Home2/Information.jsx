
import React from "react";
import infoImage1 from '../../assets/images/marketing-consulting/information/information-01.jpg';
import infoImage2 from '../../assets/images/marketing-consulting/information/information-02.jpg';
import infoImage3 from '../../assets/images/marketing-consulting/information/information-03.jpg';

const infoCards = [
  {
    title: (
      <>
        Strategists, creatives,
        <br />
        and analysts aligned.
      </>
    ),
    number: "15+",
    label: "In-House Experts",
      image: infoImage1,
    reverse: false,
    cardClass: "style-2",
  },
  {
    title: (
      <>
        Qualified leads
        <br />
        tripled in 90 days.
      </>
    ),
    number: "3x",
    label: "Lead Generation Growth",
      image: infoImage2,
    reverse: true,
    cardClass: "",
  },
];

export default function InformationSection() {
  return (
    <section className="information-wrapper information-one section-padding pt-0">
      <div className="container-fluid">
        <div className="information-one__content">
          <div className="row">
            {infoCards.map((item, index) => (
              <div
                key={index}
                className="col-xl-3 col-lg-6 col-md-6 ks_fade_anim"
                data-delay={`.${index + 3}`}>
                {!item.reverse ? (
                  <>
                    <div className="image-1">
                      <img
                        src={item.image}
                        alt={item.label}
                        className="img-fluid"
                      />
                    </div>
                    <div className={`card-1 ${item.cardClass}`}>
                      <h3 className="title">{item.title}</h3>
                      <div className="info">
                        <h2 className="num">{item.number}</h2>
                        <p>{item.label}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className={`card-1 ${item.cardClass}`}>
                      <h3 className="title">{item.title}</h3>

                      <div className="info">
                        <h2 className="num">{item.number}</h2>
                        <p>{item.label}</p>
                      </div>
                    </div>

                    <div className="image-1">
                      <img
                        src={item.image}
                        alt={item.label}
                        className="img-fluid"
                      />
                    </div>
                  </>
                )}
              </div>
            ))}

            <div
              className="col-xl-6 col-lg-12 ks_fade_anim"
              data-delay=".5">
              <div className="image-2">
                <img
                  src={infoImage3}
                  alt="Marketing Information"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}