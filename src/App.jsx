import './App.css';
import {BrowserRouter as Router, Routes, Route, Link, useLocation} from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./pages/Home";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Contacts from "./pages/Contacts.jsx";
import Privacy from "./pages/Privacy.jsx";
import { AnimatePresence, motion } from "framer-motion";



function Layout({ children }) {
    const location = useLocation();
    const hideHeader = ["/login", "/register"].includes(location.pathname);

    return (
        <>
            {!hideHeader && <Header />}
            <main style={{ padding: "10px 10px 10px" }}>{children}</main>
        </>
    );
}

function AppWrapper() {
    return (
        <Router>
            <App />
        </Router>
    );
}

function App() {
    const location = useLocation();
    return (
        <Layout>
            <AnimatePresence mode="wait">
                <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <Routes location={location} key={location.pathname}>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/portfolio" element={<Portfolio />} />
                        <Route path="/contact" element={<Contacts />} />
                        <Route path="/privacy" element={<Privacy />} />
                    </Routes>
                </motion.div>
            </AnimatePresence>
        </Layout>
    );
}

export default AppWrapper;