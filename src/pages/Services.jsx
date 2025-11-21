import { motion } from "framer-motion";
import Footer from "../components/Footer.jsx";

export default function Services() {

    const fadeUp = {
        hidden: { opacity: 0, y: 20 },
        show: (i = 0) => ({
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: i * 0.1 }
        })
    };

    return (
        <>
        <div className="min-h-screen pt-28 bg-white">
            <section className="max-w-5xl mx-auto text-center px-6">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl font-bold text-gray-900"
                >
                    Наши услуги
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto"
                >
                    Мы создаём современные сайты, бренд-айдентику и маркетинговые решения,
                    которые помогают вашему бизнесу расти.
                </motion.p>
            </section>

            <section className="max-w-6xl mx-auto px-6 mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                {[
                    {
                        title: "Разработка сайтов",
                        desc: "Создаём удобные, быстрые и современные сайты — от лендингов до крупных платформ.",
                        icon: "🌐"
                    },
                    {
                        title: "Фирменный стиль и брендинг",
                        desc: "Разрабатываем логотипы, брендбуки, графические элементы и полный визуальный стиль.",
                        icon: "🎨"
                    },
                    {
                        title: "Маркетинг и продвижение",
                        desc: "Прорабатываем стратегию продвижения, рекламу, анализ целевой аудитории.",
                        icon: "📈"
                    },
                    {
                        title: "UI/UX Дизайн",
                        desc: "Проектируем удобные интерфейсы, ориентированные на пользователя и задачи бизнеса.",
                        icon: "🧩"
                    },
                    {
                        title: "SEO и оптимизация",
                        desc: "Поднимаем ваш сайт выше в поисковиках и улучшаем техническую производительность.",
                        icon: "🔎"
                    },
                    {
                        title: "Поддержка и развитие",
                        desc: "Сопровождаем проект и улучшаем его после запуска.",
                        icon: "⚙️"
                    }
                ].map((service, i) => (
                    <motion.div
                        key={i}
                        variants={fadeUp}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        whileInView="show"
                        custom={i}
                        viewport={{ once: true, amount: 0.2 }}
                        className="p-8 border border-gray-200 rounded-xl shadow-sm
                       hover:shadow-md transition-shadow bg-white"
                    >
                        <div className="text-4xl mb-4">{service.icon}</div>
                        <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                        <p className="mt-3 text-gray-600 leading-relaxed">{service.desc}</p>
                    </motion.div>
                ))}
            </section>

            <div className="h-24" />
        </div>
        <Footer />
        </ >
    );
}