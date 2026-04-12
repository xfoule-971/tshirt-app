const SubmitButton = ({ onSubmit }) => (

    <button 
        className="btn btn-success text-uppercase text-light fw-bold survol-btn w-100"
        onClick={onSubmit}
    >
        Valider la commande
    </button>

);

export default SubmitButton;