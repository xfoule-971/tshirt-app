const CustomerForm = ({ client, setClient }) => (

    <>
        <h3 className="fs-5">Informations</h3>

        <input
            type="text"
            placeholder="Nom"
            className="form-control mb-2"
            value={client.nom}
            onChange={(e) => setClient({ ...client, nom: e.target.value })}
            required
        />

        <input
            type="email"
            placeholder="Email"
            className="form-control mb-2"
            value={client.email}
            onChange={(e) => setClient({ ...client, email: e.target.value })}
            required
        />

        <input
            type="text"
            placeholder="Téléphone"
            className="form-control mb-4"
            value={client.telephone}
            onChange={(e) => setClient({ ...client, telephone: e.target.value })}
            required
        />
    </>
);

export default CustomerForm;