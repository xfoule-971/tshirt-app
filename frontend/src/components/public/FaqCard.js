import { Link } from 'react-router-dom';

const FaqCard = ({ fullVersion = false }) => {

  const essentialFaq = [
    { id: "1", q: "Où se fait le retrait ?", a: "À Petit-Bourg. Tu recevras un SMS dès que c'est prêt !" },
    { id: "2", q: "Quels sont les délais ?", a: "Entre 3 et 5 jours ouvrés." }
  ];

  const fullFaq = [
    ...essentialFaq,
    { id: "3", q: "Puis-je payer en espèces ?", a: "Le paiement se fait à la livraison, oui vous pouvez payer en espèces et aussi en cb." },
    { id: "4", q: "Comment laver mon t-shirt ?", a: "Lavage à 30°C à l'envers pour préserver l'impression." }
  ];

  const questions = fullVersion ? fullFaq : essentialFaq;

  const accordionId = fullVersion ? "faqFull" : "faqHome";

  return (
    <section className={`py-5 ${fullVersion ? 'bg-white' : 'bg-light'}`}>

      <div className="container" style={{ maxWidth: '800px' }}>

        <h2 className="text-center mb-5 fw-bold" style={{ fontFamily: 'Bebas Neue' }}>
          {fullVersion ? "FOIRE AUX QUESTIONS COMPLETE" : "DES QUESTIONS ?"}
        </h2>
        
        <div className="accordion shadow-sm" id={accordionId}>

          {questions.map((item) => (

            <div className="accordion-item border-0 mb-2" key={item.id}>

              <h3 className="accordion-header" id={`heading${item.id}`}>

                <button
                  className="accordion-button collapsed fw-bold"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${item.id}`}
                  aria-expanded="false"
                  aria-controls={`collapse${item.id}`}
                >
                  {item.q}
                </button>

              </h3>

              <div
                id={`collapse${item.id}`}
                className="accordion-collapse collapse"
                aria-labelledby={`heading${item.id}`}
                data-bs-parent={`#${accordionId}`}
              >
                <div className="accordion-body text-muted">
                  {item.a}
                </div>
              </div>

            </div>

          ))}

        </div>

        {!fullVersion && (
          <div className="text-center mt-4">
            <Link to="/help" className="text-dark fw-bold text-decoration-none small">
              Voir toutes les questions →
            </Link>
          </div>
        )}

      </div>

    </section>
  );
};

export default FaqCard;