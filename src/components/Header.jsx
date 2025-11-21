import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="w-full bg-white/60 backdrop-blur sticky top-0 z-50 shadow-sm">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold text-indigo-600">MyBusiness</Link>

                <nav className="hidden md:flex gap-6 items-center text-gray-700">
                    <Link to="/" className="hover:text-indigo-600">Главная</Link>
                    <Link to="/about" className="hover:text-indigo-600">О компании</Link>
                    <Link to="/services" className="hover:text-indigo-600">Услуги</Link>
                    <Link to="/portfolio" className="hover:text-indigo-600">Работы</Link>
                    <Link to="/contact" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Контакты</Link>
                </nav>

                {/* мобильное меню — можно расширить позже */}
                <div className="md:hidden">
                    <Link to="/contact" className="px-3 py-1 bg-indigo-600 text-white rounded-md">Контакты</Link>
                </div>
            </div>
        </header>
    );
}