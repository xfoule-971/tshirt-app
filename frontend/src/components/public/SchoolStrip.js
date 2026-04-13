import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../services/config";

const SchoolStrip = () => {

    const [logos, setLogos] = useState([]);
    const [index, setIndex] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(4);

    const navigate = useNavigate();

    // =========================
    // RESPONSIVE
    // =========================
    useEffect(() => {

        const updateView = () => {

            if (window.innerWidth < 576) {
                setItemsPerView(1);
            } else if (window.innerWidth < 992) {
                setItemsPerView(2);
            } else {
                setItemsPerView(4);
            }

        };

        updateView();
        window.addEventListener("resize", updateView);

        return () => window.removeEventListener("resize", updateView);

    }, []);

    // =========================
    // FETCH LOGOS
    // =========================
    useEffect(() => {

        const fetchLogos = async () => {

            try {

                const res = await fetch(`${API_URL}/api/logos`);
                const data = await res.json();

                setLogos(data);

            } catch (err) {
                console.error(err);
            }

        };

        fetchLogos();

    }, []);

    // =========================
    // NAVIGATION
    // =========================
    const next = () => {

        if (index + itemsPerView < logos.length) {
            setIndex(index + itemsPerView);
        }

    };

    const prev = () => {

        if (index - itemsPerView >= 0) {
            setIndex(index - itemsPerView);
        }

    };

    // =========================
    // SLICE
    // =========================
    const visibleLogos = logos.slice(index, index + itemsPerView);

    return (

        <section className="container my-5">

            <div className="d-flex align-items-center">

                {/* LEFT */}
                <button 
                    className="btn btn-dark me-2"
                    onClick={prev}
                >
                    ←
                </button>

                {/* CAROUSEL */}
                <div className="row flex-grow-1">

                    {visibleLogos.map((logo) => (

                        <div 
                            key={logo.id}
                            className="col-12 col-sm-6 col-lg-3 mb-3"
                        >
                            <div 
                                className="card text-center h-100 survol-logo"
                                style={{ cursor: "pointer" }}
                                onClick={() => navigate(`/commander/${logo.ecole_id}`)}
                            >
                                <img
                                    src={`${API_URL}/uploads/${logo.image}`}
                                    className="card-img-top p-3"
                                    alt={logo.nom}
                                    style={{ height: "120px", objectFit: "contain" }}
                                />

                                <div className="card-body p-2">
                                    <small className="fw-bold">
                                        {logo.ecole_nom || logo.nom}
                                    </small>
                                </div>

                            </div>
                        </div>

                    ))}

                </div>

                {/* RIGHT */}
                <button 
                    className="btn btn-dark ms-2"
                    onClick={next}
                >
                    →
                </button>

            </div>

            <h3 className="text-center mb-4">
                Clique sur ton école pour commander
            </h3>

        </section>

    );

};

export default SchoolStrip;