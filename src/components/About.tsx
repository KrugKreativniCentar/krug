import { Users, Award, Smile, Target } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Users,
      title: 'Iskusan Tim',
      description: 'Strastveni edukatori posvećeni razvoju vašeg deteta',
      color: 'from-pink-400 to-red-400',
    },
    {
      icon: Award,
      title: 'Kvalitetni Programi',
      description: 'Pažljivo osmišljene aktivnosti za optimalno učenje',
      color: 'from-blue-400 to-cyan-400',
    },
    {
      icon: Smile,
      title: 'Učenje kroz Zabavu',
      description: 'Stvaranje radosnih iskustava svakog dana',
      color: 'from-green-400 to-teal-400',
    },
    {
      icon: Target,
      title: 'Individualni Razvoj',
      description: 'Podrška jedinstvenom putovanju svakog deteta',
      color: 'from-orange-400 to-yellow-400',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 transition-colors duration-300 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-500 via-green-500 to-teal-500 bg-clip-text text-transparent">
              O Nama
            </span>
          </h2>
          <div className="w-24 h-2 bg-gradient-to-r from-blue-400 to-green-400 mx-auto rounded-full"></div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 md:p-12 mb-12 border border-transparent dark:border-gray-800">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">
                Dobrodošli u Krug! 🎈
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4 leading-relaxed font-medium">
                Mi smo kreativni edukativni centar posvećen negovanju mladih umova kroz igru, istraživanje i maštu. Naši programi su osmišljeni da inspirišu radoznalost, grade samopouzdanje i podstiču doživotnu ljubav prema učenju.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4 leading-relaxed font-medium">
                U Krugu je svako dete posebno. Stvaramo toplo, bezbedno i podsticajno okruženje gde deca mogu da se izraze, steknu prijatelje i otkriju svoje jedinstvene talente.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                Pridružite se našem krugu kreativnosti i gledajte kako vaše dete cveta!
              </p>
            </div>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-yellow-200/50 to-orange-200/50 dark:from-yellow-400/20 dark:to-orange-400/20 rounded-3xl transform rotate-3"></div>
              <div className="relative bg-gradient-to-br from-orange-400 via-pink-400 to-red-400 rounded-3xl p-8 text-white shadow-xl">
                <div className="text-6xl mb-4">🎨</div>
                <h4 className="text-2xl font-bold mb-4">Naša Misija</h4>
                <p className="text-lg leading-relaxed font-medium">
                  Da pružimo radosno, kreativno i negujuće mesto gde deca mogu da uče, igraju se i rastu u samouverene, radoznale i brižne pojedince.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border border-transparent dark:border-gray-800"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 shadow-md`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">{feature.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 font-medium">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
