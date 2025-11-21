import { motion } from "framer-motion";

export default function Mainy() {
    return (
        <section className="bg-gradient-to-r from-indigo-50 to-white">
            <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1">
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight"
                    >
                        Помогаем бизнесу расти с помощью цифровых решений
                    </motion.h1>

                    <motion.p
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="mt-6 text-gray-600 max-w-xl"
                    >
                        Разработка сайтов, брендинг, маркетинг и кейсы — всё, чтобы ваш бизнес выглядел профессионально и привлекал клиентов.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mt-8 flex gap-4"
                    >
                        <a href="/services" className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition">
                            Заказать услугу
                        </a>
                        <a href="/portfolio" className="inline-block px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition">
                            Смотреть работы
                        </a>
                    </motion.div>
                </div>

                <motion.div
                    className="flex-1"
                    initial={{ scale: 0.98, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Здесь можно вставить изображение/иллюстрацию */}
                    <div className="w-full rounded-2xl overflow-hidden shadow-lg">
                        <img src="/brandbird-GitHub-logotype.svg" alt="Mainy" className="w-full h-72 object-cover" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}