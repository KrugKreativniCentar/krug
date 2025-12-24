import { Clock, Calendar } from 'lucide-react';

export default function Schedule() {
  const schedule = [
    {
      day: 'Ponedeljak',
      color: 'from-pink-400 to-red-400',
      sessions: [
        { time: '10:00 - 11:30', activity: 'Umetnost i Zanati', age: '4-7 godina' },
        { time: '14:00 - 15:30', activity: 'STEM Avanture', age: '8-12 godina' },
      ],
    },
    {
      day: 'Utorak',
      color: 'from-blue-400 to-cyan-400',
      sessions: [
        { time: '10:00 - 11:30', activity: 'Muzika i Pokret', age: '4-7 godina' },
        { time: '14:00 - 15:30', activity: 'Dramska Sekcija', age: '6-10 godina' },
      ],
    },
    {
      day: 'Sreda',
      color: 'from-green-400 to-teal-400',
      sessions: [
        { time: '10:00 - 11:30', activity: 'Istraživači Prirode', age: '5-9 godina' },
        { time: '14:00 - 15:30', activity: 'Klub Avanturista', age: '7-12 godina' },
      ],
    },
    {
      day: 'Četvrtak',
      color: 'from-orange-400 to-yellow-400',
      sessions: [
        { time: '10:00 - 11:30', activity: 'Vreme za Priču', age: '4-7 godina' },
        { time: '14:00 - 15:30', activity: 'Umetnost i Zanati', age: '8-12 godina' },
      ],
    },
    {
      day: 'Petak',
      color: 'from-red-400 to-pink-500',
      sessions: [
        { time: '10:00 - 11:30', activity: 'Zabava sa Više Aktivnosti', age: '4-8 godina' },
        { time: '14:00 - 15:30', activity: 'Specijalni Projekti', age: '9-12 godina' },
      ],
    },
  ];

  return (
    <section id="schedule" className="py-20 px-4 transition-colors duration-300 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-green-500 via-teal-500 to-blue-500 bg-clip-text text-transparent">
              Nedeljni Raspored
            </span>
          </h2>
          <div className="w-24 h-2 bg-gradient-to-r from-green-400 to-blue-400 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto font-medium">
            Pogledajte naše nedeljne aktivnosti pune zabave!
          </p>
        </div>

        <div className="grid gap-6">
          {schedule.map((day, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-transparent dark:border-gray-800"
            >
              <div className={`bg-gradient-to-r ${day.color} p-4 sm:p-6 text-white shadow-md`}>
                <div className="flex items-center space-x-3">
                  <Calendar size={28} />
                  <h3 className="text-2xl sm:text-3xl font-bold">{day.day}</h3>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  {day.sessions.map((session, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 rounded-2xl p-4 border-2 border-gray-100 dark:border-gray-700 hover:border-yellow-300 dark:hover:border-yellow-400/50 transition-all duration-300 shadow-sm"
                    >
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 mb-2">
                        <Clock size={18} />
                        <span className="font-bold">{session.time}</span>
                      </div>
                      <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-1">{session.activity}</h4>
                      <p className="text-sm text-gray-700 dark:text-yellow-200 bg-yellow-100 dark:bg-yellow-900/30 inline-block px-3 py-1 rounded-full font-bold border border-transparent dark:border-yellow-900/50">
                        {session.age}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-yellow-100 to-orange-100 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-3xl p-8 text-center shadow-lg border border-transparent dark:border-yellow-900/40">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            Subotnji Specijalni Događaji! 🎉
          </h3>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4 font-medium">
            Pridružite nam se na specijalnim radionicama, aktivnostima za roditelje i decu, i tematskim događajima svake subote!
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Raspitajte se o Specijalnim Događajima
          </button>
        </div>
      </div>
    </section>
  );
}
