const SizeSelector = ({ tailles, selected, onSelect }) => (

    <>
        <h3 className="fs-5">Taille</h3>

        <div className="mb-4">

            {tailles.map(t => (

                <button
                    key={t.id}
                    className={`btn me-2 ${selected?.id === t.id ? "btn-success" : "btn-outline-secondary"}`}
                    onClick={() => onSelect(t)}
                >
                    {t.nom}
                </button>

            ))}

        </div>

    </>
    
);

export default SizeSelector;