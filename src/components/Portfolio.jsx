import { motion } from "framer-motion";

const works = [
    { title: "Музыкальная платформа", img: "/spotify.svg" },
    { title: "ИИ разработки", img: "/openai.svg" },
    { title: "Стриминговый сервис", img: "/netflix.svg" },
];

export default function Portfolio() {
    return (
        <section id="portfolio" className="bg-slate-50 py-16">
            <div className="max-w-6xl mx-auto px-6">
                <h3 className="text-sm text-indigo-600 font-semibold">Портфолио</h3>
                <h2 className="text-3xl font-bold mt-2">Наши работы</h2>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {works.map((w, i) => (
                        <motion.div
                            key={w.title}
                            className="rounded-lg overflow-hidden shadow bg-white"
                            whileHover={{ scale: 1.03 }}
                            transition={{ type: "spring", stiffness: 200 }}
                        >
                            <img src={w.img} alt={w.title} className="w-full object-cover p-4" />
                            <div className="p-4">
                                <h4 className="font-semibold">{w.title}</h4>
                                <p className="mt-2 text-sm text-gray-500">Краткое описание проекта.</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}