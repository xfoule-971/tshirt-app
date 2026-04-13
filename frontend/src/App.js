import { Routes, Route } from "react-router-dom";

import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Commande from "./pages/Commande";
import Help from "./pages/Help";
import Contact from "./pages/Contact";

import AdminLogin from "./pages/admin/AdminLogin"
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminEcole from "./pages/admin/AdminEcole";
import AdminLogos from "./pages/admin/AdminLogos";
import AdminTaille from "./pages/admin/AdminTaille";

import Error from "./pages/Error";

import Mentions from "./pages/Mentions";
import Confidence from "./pages/Confidence";
import Cookies from "./pages/Cookies";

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
                <Route path="/admin/ecoles" element={<AdminEcole />}/>
                <Route path="/admin/logos" element={<AdminLogos />}/>
                <Route path="/admin/tailles" element={<AdminTaille />}/>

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
