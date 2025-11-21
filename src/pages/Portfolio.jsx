import { motion } from "framer-motion";
import Footer from "../components/Footer.jsx";

export default function Portfolio() {
    const fadeUp = {
        hidden: { opacity: 0, y: 20 },
        show: (i = 0) => ({
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: i * 0.1 }
        })
    };

    const projects = [
        {
            title: "Интернет-магазин одежды",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
            category: "E-commerce"
        },
        {
            title: "Корпоративный сайт агентства",
            image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66",
            category: "Корпоративный сайт"
        },
        {
            title: "Лендинг ресторана",
            image: "https://images.unsplash.com/photo-1552566626-52f8b828add9",
            category: "Лендинг"
        },
        {
            title: "Портал для обучения",
            image: "https://images.unsplash.com/photo-1553531888-a3d6e0eac05e",
            category: "Web-приложение"
        },
        {
            title: "Сайт-портфолио дизайнера",
            image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
            category: "Портфолио"
        },
        {
            title: "Лендинг приложения",
            image: "https://images.unsplash.com/photo-1551650975-87deedd944c3",
            category: "Лендинг"
        }
    ];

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
                    Наши работы
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto"
                >
                    Мы создаём современные сайты, брендинг и интерфейсы.
                    Вот некоторые проекты, которыми мы гордимся.
                </motion.p>
            </section>

            {/* сетка */}
            <section className="max-w-6xl mx-auto px-6 mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                {projects.map((project, i) => (
                    <motion.div
                        key={i}
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: false, amount: 0.2 }}
                        custom={i}
                        className="group rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-white
                       hover:shadow-lg transition-shadow"
                    >
                        <div className="overflow-hidden">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        <div className="p-6">
                            <p className="text-sm text-indigo-600 font-medium">
                                {project.category}
                            </p>
                            <h3 className="mt-2 text-xl font-semibold text-gray-900">
                                {project.title}
                            </h3>
                        </div>
                    </motion.div>
                ))}
            </section>

            <div className="h-24" />
        </div>
        <Footer />
        </>
    );
}