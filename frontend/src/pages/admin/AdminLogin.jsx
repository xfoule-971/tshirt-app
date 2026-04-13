import AdminHeroCard from "../../components/admin/AdminHerocard";
import AdminLog from "../../components/admin/AdminLog";

const AdminLogin = () => {

    return (
        <>
            <AdminHeroCard
                titre1="Bienvenue Mr Christophe"
                titre2="Veuillez vous connecter..."
                showDashboardLink={false}
                showButtonLink={false}
            />

            <AdminLog />
        </>
    );
};

export default AdminLogin;