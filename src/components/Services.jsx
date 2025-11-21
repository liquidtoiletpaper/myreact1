import { motion } from "framer-motion";
const services = [
    { title: "Веб-разработка", desc: "Создание адаптивных сайтов и интернет-магазинов" },
    { title: "Брендинг", desc: "Логотипы, айдентика и брендбуки" },
    { title: "Маркетинг", desc: "SEO, контекст, SMM" },
];

export default function Services() {
    return (
        <section id="services" className="max-w-6xl mx-auto px-6 py-16">
            <h3 className="text-sm text-indigo-600 font-semibold">Услуги</h3>
            <h2 className="text-3xl font-bold mt-2">Что мы предлагаем</h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {services.map((s, i) => (
                    <motion.div
                        key={s.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: i * 0.12 }}
                        className="p-6 border border-gray-200 rounded-xl bg-white shadow hover:shadow-lg transition"
                    >
                        <h4 className="font-semibold text-xl">{s.title}</h4>
                        <p className="mt-3 text-gray-600">{s.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}