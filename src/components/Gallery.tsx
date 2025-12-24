import { Image } from 'lucide-react';

export default function Gallery() {
  const galleryItems = [
    {
      title: 'Sesija Umetnosti i Zanata',
      description: 'Deca stvaraju šarena remek-dela',
      emoji: '🎨',
      color: 'from-pink-400 to-red-400',
    },
    {
      title: 'Vreme za Muziku',
      description: 'Učenje instrumenata i zajedničko pevanje',
      emoji: '🎵',
      color: 'from-blue-400 to-cyan-400',
    },
    {
      title: 'Naučni Eksperimenti',
      description: 'Uzbudljiva otkrića u našoj STEM laboratoriji',
      emoji: '🔬',
      color: 'from-green-400 to-teal-400',
    },
    {
      title: 'Dramska Predstava',
      description: 'Deca izvode svoje kreativne priče',
      emoji: '🎭',
      color: 'from-orange-400 to-yellow-400',
    },
    {
      title: 'Avanture na Otvorenom',
      description: 'Istraživanje prirode i zabava napolju',
      emoji: '🌳',
      color: 'from-teal-400 to-green-500',
    },
    {
      title: 'Proslave Rođendana',
      description: 'Stvaranje posebnih uspomena zajedno',
      emoji: '🎂',
      color: 'from-red-400 to-pink-500',
    },
  ];

  return (
    <section id="gallery" className="py-20 px-4 transition-colors duration-300 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 bg-clip-text text-transparent">
              Galerija
            </span>
          </h2>
          <div className="w-24 h-2 bg-gradient-to-r from-pink-400 to-orange-400 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto font-medium">
            Beleženje trenutaka radosti, kreativnosti i učenja!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-gray-900 rounded-3xl shadow-lg hover:shadow-2xl overflow-hidden transform hover:-translate-y-2 transition-all duration-300 border border-transparent dark:border-gray-800"
            >
              <div className={`bg-gradient-to-br ${item.color} h-64 flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-white bg-opacity-10 backdrop-blur-sm"></div>
                <div className="relative">
                  <div className="text-8xl mb-4 transform group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                    {item.emoji}
                  </div>
                  <div className="absolute -top-4 -right-4 w-20 h-20 bg-white bg-opacity-20 rounded-full blur-xl"></div>
                  <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-white bg-opacity-20 rounded-full blur-xl"></div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 font-medium">{item.description}</p>
              </div>
              <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 bg-opacity-90 dark:bg-opacity-90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                <Image size={20} className="text-gray-700 dark:text-gray-300" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 rounded-3xl p-8 text-center shadow-lg border-4 border-yellow-200 dark:border-yellow-400/20">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            📸 Želite da Vidite Više?
          </h3>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 font-medium leading-relaxed">
            Pratite nas na društvenim mrežama za dnevne novosti, fotografije i video snimke naših neverovatnih aktivnosti!
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="https://www.facebook.com/krugkreativnicentar/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300 overflow-hidden group backdrop-blur-sm shadow-md"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 font-bold uppercase tracking-wide">Facebook</span>
            </a>
            <a
              href="https://www.instagram.com/krugkreativnicentar/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300 overflow-hidden group backdrop-blur-sm shadow-md"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 font-bold uppercase tracking-wide">Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
