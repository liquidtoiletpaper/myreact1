import { motion } from "framer-motion";
import { ShieldCheckIcon, FolderIcon, DocumentTextIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import Footer from "../components/Footer.jsx";

export default function Privacy() {
    const sections = [
        {
            title: "Сбор информации",
            text: "Мы собираем только необходимую информацию для связи с клиентами и предоставления услуг: имя, email, телефон и сообщения, которые вы оставляете через формы.",
            icon: <FolderIcon className="w-8 h-8 text-indigo-600" />
        },
        {
            title: "Использование информации",
            text: "Ваши данные используются исключительно для связи, обработки запросов и предоставления услуг. Мы не передаем ваши данные третьим лицам без вашего согласия.",
            icon: <ShieldCheckIcon className="w-8 h-8 text-indigo-600" />
        },
        {
            title: "Хранение данных",
            text: "Все данные хранятся на защищенных серверах. Мы принимаем меры для предотвращения несанкционированного доступа и потери информации.",
            icon: <DocumentTextIcon className="w-8 h-8 text-indigo-600" />
        },
        {
            title: "Ваши права",
            text: "Вы можете запросить удаление своих данных или получить их копию в любое время. Для этого свяжитесь с нами через контактную форму на странице Контакты.",
            icon: <UserCircleIcon className="w-8 h-8 text-indigo-600" />
        }
    ];

    return (
        <>
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen pt-28 bg-white"
        >
            {/* Hero */}
            <section className="max-w-5xl mx-auto text-center px-6">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl font-bold text-gray-900"
                >
                    Политика конфиденциальности
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto"
                >
                    Мы ценим вашу конфиденциальность и гарантируем безопасность ваших данных.
                </motion.p>
            </section>

            {/* Timeline / Cards */}
            <section className="max-w-6xl mx-auto px-6 mt-16 relative">
                {/* Вертикальная линия */}
                <div className="absolute left-4 top-0 bottom-0 w-1 bg-indigo-100 hidden md:block"></div>

                <div className="space-y-12">
                    {sections.map((sec, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6"
                        >
                            <div className="flex-shrink-0 md:relative">
                                <div className="flex items-center justify-center w-12 h-12 bg-indigo-50 rounded-full">
                                    {sec.icon}
                                </div>
                                <div className="hidden md:block absolute left-5 top-12 w-1 h-full bg-indigo-100"></div>
                            </div>
                            <div className="flex-1 bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                <h3 className="text-2xl font-semibold text-gray-900 mb-2">{sec.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{sec.text}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <div className="h-24" />
        </motion.div>
        <Footer />
        </>
    );
}