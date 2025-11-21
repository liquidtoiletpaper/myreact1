export default function Footer() {
    return (
        <footer className="bg-white border-t mt-8">
            <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
                <div>© {new Date().getFullYear()} MyBusiness. Все права защищены.</div>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <a href="/privacy" className="hover:text-indigo-600">Политика</a>
                    <a href="/contact" className="hover:text-indigo-600">Контакты</a>
                </div>
            </div>
        </footer>
    );
}