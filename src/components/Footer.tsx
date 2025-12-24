import { Heart, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-800 to-gray-900 dark:from-black dark:to-gray-950 text-white py-12 px-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/logo.png"
                alt="Krug Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="text-xl font-bold">Krug</h3>
                <p className="text-sm text-gray-400 dark:text-gray-500 font-baloo font-medium">Kreativni Edukativni Centar</p>
              </div>
            </div>
            <p className="text-gray-400 dark:text-gray-500 leading-relaxed font-medium">
              Negovanje kreativnosti, radoznalosti i radosti kod svakog deteta kroz učenje zasnovano na igri i kreativno istraživanje.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 uppercase tracking-wider text-sm">Brzi Linkovi</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-white transition-colors font-medium"
                >
                  O Nama
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-white transition-colors font-medium"
                >
                  Programi
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-white transition-colors font-medium"
                >
                  Raspored
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-white transition-colors font-medium"
                >
                  Kontakt
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 uppercase tracking-wider text-sm">Povežite se sa Nama</h4>
            <p className="text-gray-400 dark:text-gray-500 mb-4 font-medium">
              Pratite nas za dnevne novosti, zabavne aktivnosti i srećne trenutke!
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.facebook.com/krugkreativnicentar/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center hover:scale-110 transition-all shadow-lg group"
                aria-label="Facebook"
              >
                <Facebook size={20} className="text-white group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://www.instagram.com/krugkreativnicentar/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center hover:scale-110 transition-all shadow-lg group"
                aria-label="Instagram"
              >
                <Instagram size={20} className="text-white group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center space-x-2">
            <span>Napravljeno sa</span>
            <Heart className="text-pink-400 fill-pink-400" size={16} />
            <span>za decu</span>
          </p>
          <p className="text-gray-500 text-sm mt-2">
            © 2024 Krug Kreativni Edukativni Centar. Sva prava zadržana.
          </p>
        </div>
      </div>
    </footer>
  );
}
