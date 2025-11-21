export default function Reviews() {
    return (
        <section className="max-w-4xl mx-auto px-6 py-16">
            <h3 className="text-sm text-indigo-600 font-semibold">Отзывы</h3>
            <h2 className="text-2xl font-bold mt-2">Что говорят клиенты</h2>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <blockquote className="p-6 border border-gray-200 rounded-xl bg-white shadow">
                    <p className="text-gray-700">«Представьте, что здесь положительный отзыв»</p>
                    <footer className="mt-4 text-sm text-gray-500">— Клиент 1</footer>
                </blockquote>

                <blockquote className="p-6 border border-gray-200 rounded-xl bg-white shadow">
                    <p className="text-gray-700">«Представьте, что здесь тоже положительный отзыв, но чуть другой»</p>
                    <footer className="mt-4 text-sm text-gray-500">— Клиент 2</footer>
                </blockquote>
            </div>
        </section>
    );
}