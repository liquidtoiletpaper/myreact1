import { motion } from "framer-motion";
import Footer from "../components/Footer.jsx";

export default function Contacts() {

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
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen pt-28 bg-white"
        >
            <section className="max-w-5xl mx-auto text-center px-6">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl font-bold text-gray-900"
                >
                    Контакты
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto"
                >
                    Свяжитесь с нами любым удобным способом или оставьте сообщение через форму.
                </motion.p>
            </section>

            <section className="max-w-6xl mx-auto px-6 mt-16 grid md:grid-cols-2 gap-12">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.2 }}
                    className="space-y-6"
                >
                    <h2 className="text-3xl font-semibold text-gray-900">Контактная информация</h2>
                    <p className="text-gray-600 leading-relaxed">
                        Мы всегда готовы ответить на ваши вопросы и обсудить проект.
                    </p>

                    <div className="space-y-4 text-gray-700">
                        <p><span className="font-medium text-indigo-600">Телефон:</span> +7 (999) 123-45-67</p>
                        <p><span className="font-medium text-indigo-600">Email:</span> info@mybusiness.com</p>
                        <p><span className="font-medium text-indigo-600">Адрес:</span> Якутск, Россия</p>
                    </div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.2 }}
                >
                    <form className="bg-gray-50 p-8 rounded-xl shadow-sm space-y-4">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Имя</label>
                            <input
                                type="text"
                                placeholder="Ваше имя"
                                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Email</label>
                            <input
                                type="email"
                                placeholder="Ваш email"
                                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Сообщение</label>
                            <textarea
                                rows="4"
                                placeholder="Ваше сообщение"
                                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="px-6 py-3 bg-indigo-600 text-white rounded-md font-medium hover:bg-indigo-700 transition-colors"
                        >
                            Отправить
                        </button>
                    </form>
                </motion.div>
            </section>

            <div className="h-24" />
        </motion.div>
        <Footer />
        </>
    );
}