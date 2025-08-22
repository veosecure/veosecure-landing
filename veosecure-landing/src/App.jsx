import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

export default function App() {
  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <header className="text-center py-8 bg-gray-800 shadow-lg">
        <h1 className="text-4xl font-bold">VEOSECURE</h1>
        <p className="text-lg mt-2">Seguridad electrónica avanzada para tu hogar y empresa</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
        {['Cámaras de Seguridad', 'Cercos Eléctricos', 'Alarmas Inteligentes'].map((producto, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800 p-6 rounded-2xl shadow-lg cursor-pointer"
          >
            <img src={`/src/assets/producto${index + 1}.jpg`} alt={producto} className="rounded-xl mb-4" loading="lazy" />
            <h2 className="text-xl font-semibold">{producto}</h2>
            <p className="text-gray-400 mt-2">Protección confiable y tecnología avanzada</p>
          </motion.div>
        ))}
      </section>

      <section className="text-center p-6">
        <h2 className="text-2xl font-bold mb-4">Contáctanos</h2>
        <form className="flex flex-col items-center gap-4 max-w-md mx-auto">
          <input type="text" placeholder="Nombre" className="p-2 w-full rounded bg-gray-700 text-white" />
          <input type="email" placeholder="Correo" className="p-2 w-full rounded bg-gray-700 text-white" />
          <textarea placeholder="Mensaje" className="p-2 w-full rounded bg-gray-700 text-white"></textarea>
          <a href="mailto:veosecure.ar@gmail.com" className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-500">Enviar</a>
        </form>
      </section>

      <a href="https://wa.me/541126290068" target="_blank" rel="noopener noreferrer" className="fixed bottom-4 right-4 bg-green-500 p-4 rounded-full shadow-lg">
        <FaWhatsapp size={32} />
      </a>
    </div>
  );
}
