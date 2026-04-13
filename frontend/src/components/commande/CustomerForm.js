const CustomerForm = ({ client, setClient }) => (
    <div className="mt-3">
        <input 
            className="form-control mb-2" placeholder="Nom" value={client.nom}
            onChange={(e) => setClient({...client, nom: e.target.value})} 
        />
        <input 
            className="form-control mb-2" placeholder="Email" value={client.email}
            onChange={(e) => setClient({...client, email: e.target.value})} 
        />
        <input 
            className="form-control mb-2" placeholder="Téléphone" value={client.telephone}
            onChange={(e) => setClient({...client, telephone: e.target.value})} 
        />
    </div>
);

export default CustomerForm;