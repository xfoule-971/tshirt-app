import { Routes, Route } from "react-router-dom";

import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Commande from "./pages/Commande";
import Help from "./pages/Help";
import Contact from "./pages/Contact";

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
