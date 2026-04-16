const CustomerForm = ({ client, setClient }) => {

    const handleChange = (e) => {
        const { name, value } = e.target;
        setClient((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <div className="mt-3">

            <input
                className="form-control mb-2"
                placeholder="Nom complet"
                name="nom"
                value={client.nom || ""}
                onChange={handleChange}
            />

            <input
                className="form-control mb-2"
                placeholder="Email"
                type="email"
                name="email"
                value={client.email || ""}
                onChange={handleChange}
            />

            <input
                className="form-control mb-2"
                placeholder="Téléphone (ex: 0612345678 ou +33612345678)"
                type="tel"
                name="telephone"
                value={client.telephone || ""}
                onChange={handleChange}
            />

            <select
                className="form-select mb-2"
                name="pays"
                value={client.pays || "FR"}
                onChange={handleChange}
            >
                <option value="FR">🇫🇷 France (+33)</option>
                <option value="GP">🇬🇵 Guadeloupe (+590)</option>
            </select>

        </div>

    );
    
};

export default CustomerForm;
