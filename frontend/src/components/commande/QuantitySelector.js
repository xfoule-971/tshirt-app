const QuantitySelector = ({ quantite, setQuantite }) => (

    <>
        <h3 className="fs-5">Quantité</h3>

        <input
            type="number"
            value={quantite}
            min="1"
            onChange={(e) => setQuantite(Number(e.target.value))}
            className="form-control mb-4"
            style={{ width: "100px" }}
        />
    </>
);

export default QuantitySelector;