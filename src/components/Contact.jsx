export default function Contact() {
    return (
        <section className="bg-indigo-600 text-white py-12">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h3 className="text-2xl font-bold">Готовы обсудить проект?</h3>
                    <p className="mt-2 text-indigo-100">Свяжитесь с нами — ответим в течение 24 часов.</p>
                </div>
                <div className="flex gap-4">
                    <a href="mailto:info@mybusiness.com" className="px-5 py-3 bg-white text-indigo-600 rounded-md font-medium">Написать</a>
                    <a href="/contact" className="px-5 py-3 border border-white rounded-md">Подробнее</a>
                </div>
            </div>
        </section>
    );
}