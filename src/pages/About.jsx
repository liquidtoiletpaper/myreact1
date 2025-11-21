import { motion } from "framer-motion";
import Footer from "../components/Footer.jsx";

export default function About() {

    const fadeUp = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <>
        <div className="min-h-screen pt-28 bg-white">
            <section className="max-w-5xl mx-auto text-center px-6">
                <motion.h1
                    variants={fadeUp}
                    initial="hidden"
                    animate="show"
                    className="text-5xl font-bold text-gray-900"
                >
                    О компании
                </motion.h1>

                <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate="show"
                    transition={{ delay: 0.2 }}
                    className="mt-6 text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto"
                >
                    Мы создаём современные сайты, фирменные стили и маркетинговые решения,
                    которые помогают бизнесам расти и выделяться среди конкурентов.
                </motion.p>
            </section>

            <section className="max-w-6xl mx-auto px-6 mt-20 grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                    variants={fadeUp}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    whileInView="show"
                    viewport={{ once: true }}
                    className="space-y-6"
                >
                    <h2 className="text-3xl font-semibold text-gray-900">
                        Наша миссия — создавать цифровые решения, которые работают
                    </h2>
                    <p className="text-gray-600 leading-relaxed">
                        Мы объединяем дизайн, технологии и стратегический маркетинг,
                        чтобы создавать продукты, которые действительно помогают бизнесам
                        становиться заметнее, эффективнее и прибыльнее.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        С каждым проектом мы стремимся показать, что красота и функциональность
                        могут идти рядом, создавая комфорт для клиентов и их аудитории.
                    </p>
                </motion.div>

                <motion.div
                    variants={fadeUp}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    whileInView="show"
                    viewport={{ once: true }}
                    className="rounded-xl bg-blue-100 p-12"
                >
                    <h3 className="text-2xl font-semibold text-blue-700 mb-4">Что мы делаем</h3>

                    <ul className="space-y-4 text-gray-700">
                        <li className="flex gap-3">
                            <span className="text-blue-600 text-xl">•</span>
                            <span>Разработка сайтов любой сложности</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-blue-600 text-xl">•</span>
                            <span>Создание фирменного стиля и бренд-айдентики</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-blue-600 text-xl">•</span>
                            <span>Маркетинг и продвижение</span>
                        </li>
                    </ul>
                </motion.div>
            </section>

            <section className="max-w-6xl mx-auto px-6 mt-24">
                <motion.h2
                    variants={fadeUp}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    whileInView="show"
                    viewport={{ once: true }}
                    className="text-3xl font-semibold text-gray-900 text-center"
                >
                    Наши ценности
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-10 mt-12">
                    {[
                        {
                            title: "Честность",
                            text: "Мы открыто общаемся с клиентами и всегда говорим правду о сроках, ценах и результатах."
                        },
                        {
                            title: "Качество",
                            text: "Каждый проект проходит несколько этапов проверки, чтобы вы получили идеальный результат."
                        },
                        {
                            title: "Ответственность",
                            text: "Мы не просто выполняем задачи — мы доводим проекты до успеха."
                        }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeUp}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileInView="show"
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                        >
                            <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                            <p className="mt-3 text-gray-600 leading-relaxed">{item.text}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            <div className="h-20" />
        </div>
        <Footer />
        </>
    );
}