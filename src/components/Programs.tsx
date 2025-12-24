import { Palette, Music, Lightbulb, BookOpen, Rocket, Trees, Cake } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Programs() {
  const navigate = useNavigate();
  const programs = [
    {
      icon: Palette,
      title: 'Umetnost i Zanati',
      age: '4-12 godina',
      description: 'Oslobodite kreativnost kroz slikanje, crtanje, vajanje i pravljenje rukotvorina!',
      color: 'from-pink-400 to-red-400',
      activities: ['Slikanje', 'Papirne rukotvorine', 'Modeliranje gline', 'Kolaž'],
    },
    {
      icon: Music,
      title: 'Muzika i Pokret',
      age: '4-10 godina',
      description: 'Istražite ritam, ples i muzičke instrumente u zabavnom okruženju!',
      color: 'from-blue-400 to-cyan-400',
      activities: ['Pevanje', 'Ples', 'Ritmičke igre', 'Sviranje instrumenata'],
    },
    {
      icon: Lightbulb,
      title: 'STEM Avanture',
      age: '6-12 godina',
      description: 'Naučni eksperimenti i uzbudljivi tehnološki projekti!',
      color: 'from-green-400 to-teal-400',
      activities: ['Eksperimenti', 'Osnove programiranja', 'Robotika', 'Proučavanje prirode'],
    },
    {
      icon: BookOpen,
      title: 'Vreme za Priču i Dramu',
      age: '4-10 godina',
      description: 'Oživite priče kroz čitanje, glumu i maštu!',
      color: 'from-orange-400 to-yellow-400',
      activities: ['Pripovedanje', 'Igre uloga', 'Lutkarske predstave', 'Kreativno pisanje'],
    },
    {
      icon: Rocket,
      title: 'Klub Avanturista',
      age: '6-12 godina',
      description: 'Uzbudljivi izazovi, timske igre i istraživanje na otvorenom!',
      color: 'from-red-400 to-pink-500',
      activities: ['Timske igre', 'Lov na blago', 'Sport', 'Rešavanje problema'],
    },
    {
      icon: Trees,
      title: 'Istraživači Prirode',
      age: '5-12 godina',
      description: 'Otkrijte čuda prirode kroz aktivnosti na otvorenom!',
      color: 'from-teal-400 to-green-500',
      activities: ['Baštovanstvo', 'Šetnje u prirodi', 'Briga o životinjama', 'Eko projekti'],
    },
  ];

  return (
    <section id="programs" className="py-20 px-4 transition-colors duration-300 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 bg-clip-text text-transparent">
              Naši Programi
            </span>
          </h2>
          <div className="w-24 h-2 bg-gradient-to-r from-orange-400 to-pink-400 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto font-medium">
            Uzbudljive aktivnosti osmišljene da podstaknu kreativnost, radoznalost i radost!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden group border border-transparent dark:border-gray-800"
              >
                <div className={`bg-gradient-to-br ${program.color} p-6 text-white`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-16 h-16 bg-white bg-opacity-30 rounded-2xl flex items-center justify-center backdrop-blur-sm transform group-hover:rotate-12 transition-transform shadow-md">
                      <Icon size={32} />
                    </div>
                    <span className="bg-white bg-opacity-30 px-3 py-1 rounded-full text-sm font-bold backdrop-blur-sm">
                      {program.age}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                  <p className="text-white text-opacity-95 font-medium">{program.description}</p>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-gray-800 dark:text-gray-100 mb-3">Aktivnosti uključuju:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.activities.map((activity, idx) => (
                      <span
                        key={idx}
                        className="bg-yellow-100 dark:bg-yellow-900/30 text-gray-700 dark:text-yellow-200 px-3 py-1 rounded-full text-sm font-bold border border-transparent dark:border-yellow-900/50"
                      >
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          <div className="md:col-span-2 lg:col-span-3 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden group text-white relative border border-transparent dark:border-indigo-400/30">
            <div className="absolute inset-0 bg-white bg-opacity-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 h-full relative z-10">
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center backdrop-blur-sm transform group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                    <Cake size={32} className="text-white" />
                  </div>
                  <h3 className="text-3xl font-bold">Proslava Rođendana</h3>
                </div>
                <p className="text-lg text-white text-opacity-95 mb-6 max-w-2xl font-medium leading-relaxed">
                  Učinite rođendan vašeg deteta nezaboravnim! Organizujemo kreativne, zabavne i tematske proslave. Obuhvata animatore, dekoraciju, diskoteku i još mnogo toga!
                </p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  {['Tematske žurke', 'Profesionalni Animatori', 'Diskoteka', 'Kreativne Radionice'].map((activity, idx) => (
                    <span key={idx} className="bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold border border-white/10">
                      {activity}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex-shrink-0">
                <button
                  onClick={() => navigate('/rodjendani')}
                  className="px-8 py-4 bg-white text-purple-600 font-bold text-lg rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Rezervišite Termin
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Upišite Vaše Dete Danas!
          </button>
        </div>
      </div>
    </section>
  );
}
