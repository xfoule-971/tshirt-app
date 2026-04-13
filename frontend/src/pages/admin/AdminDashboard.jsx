import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

import AdminHeroCard from "../../components/admin/AdminHerocard";
import AdminCard from "../../components/admin/AdminCard";

import { PackageSearch, GraduationCap, Paintbrush, Ruler, ShoppingBag } from "lucide-react";

const AdminDashboard = () => {
    
    const navigate = useNavigate();

    /**
     * CHECK LOGIN
     */
    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {

            navigate("/admin/login");

        }

    }, [navigate]);

    const modules = [

        {
            icone: PackageSearch,
            titre: "produits",
            path: "/admin/produits"
        },
        {
            icone: GraduationCap,
            titre: "ecoles",
            path: "/admin/ecoles",
        },
        {
            icone: Paintbrush,
            titre: "logos",
            path: "/admin/logos"
        },
        {
            icone: Ruler,
            titre: "tailles",
            path: "/admin/tailles"
        },
        {
            icone: ShoppingBag,
            titre: "commandes",
            path: "/admin/commandes"
        }

    ];

    return (

        <>
    
           <AdminHeroCard 
                titre1="Bienvenue Mr Christophe" 
                titre2="Votre tableau de bord"
                showDashboardLink={false}
                showButtonLink={true}
            />

            <main className="container my-5">

                <div className="row justify-content-center g-5">
                    
                    {modules.map((item, idx) => (

                        <div 
                            key={idx}
                            className="col-12 col-md-6 col-lg-4"
                        >
                            <AdminCard
                                icone={item.icone}
                                titre={item.titre}
                                path={item.path}
                            />
                        </div>

                    ))}
                    
                </div>
                
            </main>

        </>

    );

};

export default AdminDashboard;