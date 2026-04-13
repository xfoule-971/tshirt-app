import { Routes, Route } from "react-router-dom";

import Navigation from "./components/public/Navigation";
import Footer from "./components/public/Footer";

import Home from "./pages/public/Home";
import Commande from "./pages/public/Commande";
import Help from "./pages/public/Help";
import Contact from "./pages/public/Contact";

import AdminLogin from "./pages/admin/AdminLogin"
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminEcoles from "./pages/admin/AdminEcoles";
import AdminLogos from "./pages/admin/AdminLogos";
import AdminTailles from "./pages/admin/AdminTailles";
import AdminCommandes from "./pages/admin/AdminCommandes"

import Error from "./pages/public/Error";

import Mentions from "./pages/public/Mentions";
import Confidence from "./pages/public/Confidence";
import Cookies from "./pages/public/Cookies";

const App = () => {

    return (
        
        <div>
            
            <Navigation />

            <Routes>

                {/* Pages visiteurs */}
                <Route path="/" element={<Home />} />
                <Route path="/commander/:ecoleId?" element={<Commande />} />
                <Route path="/help" element={<Help />} />
                <Route path="/contact" element={<Contact />} />

                {/* Pages administrateurs */}
                <Route path="/admin/login" element={<AdminLogin />}/>
                <Route path="/admin/dashboard" element={<AdminDashboard />}/>
                <Route path="/admin/produits" element={<AdminProducts />}/>
                <Route path="/admin/ecoles" element={<AdminEcoles />}/>
                <Route path="/admin/logos" element={<AdminLogos />}/>
                <Route path="/admin/tailles" element={<AdminTailles />}/>
                <Route path="/admin/commandes" element={<AdminCommandes />}/>

                {/* Erreur système */}
                <Route path="*" element={<Error />} />
                
                {/* Pages infos légales */}
                <Route path="/mentions-legales" element={<Mentions />} />
                <Route path="/confidentialite" element={<Confidence />} />
                <Route path="/cookies" element={<Cookies />} />
            </Routes>

            <Footer />

        </div>

    );
    
};

export default App;
