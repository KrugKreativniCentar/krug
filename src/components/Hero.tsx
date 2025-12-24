import { Sparkles, Star, Heart } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="absolute top-20 left-10 animate-bounce">
        <Star className="text-yellow-400 fill-yellow-400 opacity-50 dark:opacity-30" size={40} />
      </div>
      <div className="absolute top-40 right-20 animate-bounce delay-100">
        <Heart className="text-pink-400 fill-pink-400 opacity-50 dark:opacity-30" size={35} />
      </div>
      <div className="absolute bottom-20 left-20 animate-bounce delay-200">
        <Sparkles className="text-blue-400 opacity-50 dark:opacity-30" size={38} />
      </div>
      <div className="absolute bottom-40 right-10 animate-bounce">
        <Star className="text-orange-400 fill-orange-400 opacity-50 dark:opacity-30" size={32} />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 animate-fadeIn">
          <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Krug
          </span>
        </h1>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4 animate-fadeIn delay-100 uppercase tracking-tight font-baloo">
          Kreativni Edukativni Centar
        </h2>

        <p className="text-xl sm:text-2xl text-gray-700 dark:text-gray-300 mb-12 animate-fadeIn delay-200 max-w-3xl mx-auto font-medium leading-relaxed">
          Gde učenje postaje zabava! Pridružite nam se u kreativnim avanturama, uzbudljivim aktivnostima i radosnim otkrićima! 🎨✨
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeIn delay-300">
          <button
            onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Istražite Programe
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-800 dark:text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-4 border-yellow-300 dark:border-yellow-400/50"
          >
            Kontaktirajte Nas
          </button>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { icon: '🎨', label: 'Umetnost i Zanati', color: 'from-pink-400 to-red-400' },
            { icon: '🎭', label: 'Drama i Igra', color: 'from-blue-400 to-cyan-400' },
            { icon: '🎵', label: 'Muzika i Ples', color: 'from-green-400 to-teal-400' },
            { icon: '🔬', label: 'Naučna Zabava', color: 'from-orange-400 to-yellow-400' },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border border-transparent dark:border-gray-700"
            >
              <div className={`text-4xl mb-3 bg-gradient-to-br ${item.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-inner`}>
                {item.icon}
              </div>
              <p className="font-bold text-gray-700 dark:text-gray-200">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
