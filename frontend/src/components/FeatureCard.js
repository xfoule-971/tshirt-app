// src/components/FeatureCard.js

import { Zap, Shirt, Factory } from "lucide-react";

const FeatureCard = () => {

    const data = [
        {
            icon: Factory,
            title: "100% LOCAL",
            text: "Imprimé à Petit-Bourg."
        },
        {
            icon: Zap,
            title: "RAPIDE",
            text: "Prêt en 3 à 5 jours."
        },
        {
            icon: Shirt,
            title: "QUALITÉ",
            text: "Coton premium HD."
        }
    ];

    return (

        <section className="py-5 bg-white">

            <div className="container">

                <div className="row g-4 text-center">

                    {data.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <div key={index} className="col-12 col-md-4">

                                <div className="feature-card p-4 h-100 shadow-sm rounded">

                                    {/* ICON */}
                                    <div className="icon-wrapper mb-3">
                                        <Icon size={32} color="green" strokeWidth={2}/>
                                    </div>

                                    {/* TITLE */}
                                    <h3 className="h6 fw-bold text-uppercase mb-2">
                                        {item.title}
                                    </h3>

                                    {/* TEXT */}
                                    <p className="text-muted small mb-0">
                                        {item.text}
                                    </p>

                                </div>

                            </div>

                        );

                    })}

                </div>

            </div>

        </section>

    );

};

export default FeatureCard;