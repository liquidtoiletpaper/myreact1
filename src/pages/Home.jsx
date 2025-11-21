import Mainy from "../components/Mainy.jsx"
import Services from "../components/Services.jsx";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import Portfolio from "../components/Portfolio.jsx";
import Reviews from "../components/Reviews.jsx";
import Contact from "../components/Contact.jsx";

export default function Home() {
    return (
        <>
            <main>
                <Mainy />
                <Services />
                <Portfolio />
                <Reviews />
                <Contact />
            </main>
            <Footer />
        </>
    )
}