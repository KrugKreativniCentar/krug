import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState, useRef } from 'react';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    childAge: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const statusRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            child_age: formData.childAge,
            message: formData.message,
          },
        ]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', childAge: '', message: '' });

      // Scroll to success message
      setTimeout(() => {
        statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);

      // Auto-hide success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (err: any) {
      console.error('Error submitting form:', err);
      setSubmitStatus('error');
      setErrorMessage(err.message || 'Došlo je do greške. Molimo pokušajte ponovo.');

      // Scroll to error message
      setTimeout(() => {
        statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 px-4 transition-colors duration-300 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent uppercase tracking-tight">
              Kontaktirajte Nas
            </span>
          </h2>
          <div className="w-24 h-2 bg-gradient-to-r from-blue-400 to-teal-400 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto font-medium">
            Spremni da se pridružite našoj kreativnoj zajednici? Voleli bismo da čujemo od vas!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-6 border border-transparent dark:border-gray-800">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">Kontakt Informacije</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-red-400 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg transform group-hover:scale-110 transition-transform">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-1">Telefon</h4>
                    <p className="text-gray-600 dark:text-gray-400 font-medium">+381 621653990</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg transform group-hover:scale-110 transition-transform">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-1">Email</h4>
                    <p className="text-gray-600 dark:text-gray-400 font-medium">krugkreativnicentar@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-400 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg transform group-hover:scale-110 transition-transform">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-1">Adresa</h4>
                    <p className="text-gray-600 dark:text-gray-400 font-medium">Nedeljka Gvozdenovića 31</p>
                    <p className="text-gray-600 dark:text-gray-400 font-medium">Novi Beograd 11070</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-400 via-pink-400 to-red-400 rounded-3xl shadow-xl p-8 text-white border border-transparent dark:border-red-400/20">
              <h3 className="text-2xl font-bold mb-4">Radno Vreme</h3>
              <div className="space-y-3 font-medium">
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <span className="font-bold">Pon, Sre, Pet:</span>
                  <span>18:00 - 21:00</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <span className="font-bold">Uto, Čet:</span>
                  <span>16:30 - 21:00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-bold">Vikend:</span>
                  <span>Rezervisano za rođendane</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden h-64 md:h-80 mt-6 md:mt-8 border border-transparent dark:border-gray-800 grayscale dark:grayscale-[0.5] hover:grayscale-0 transition-all duration-300">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2829.866531398288!2d20.363182676678486!3d44.80874817107076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a6f5beabc3121%3A0x89d19a743e938c6c!2sNedeljka%20Gvozdenovi%C4%87a%2031%2C%20Novi%20Beograd%2011070!5e0!3m2!1sen!2srs!4v1709405432042!5m2!1sen!2srs"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-transparent dark:border-gray-800">
            <div ref={statusRef}>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">Pošaljite nam Poruku</h3>
            </div>

            {/* Success Message */}
            {submitStatus === 'success' && (
              <div className="mb-6 bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800/50 rounded-xl p-4 animate-fadeIn">
                <p className="text-green-700 dark:text-green-300 font-bold">✅ Hvala na interesovanju! Kontaktiraćemo vas uskoro! 🎉</p>
              </div>
            )}

            {/* Error Message */}
            {submitStatus === 'error' && (
              <div className="mb-6 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800/50 rounded-xl p-4 animate-fadeIn">
                <p className="text-red-700 dark:text-red-300 font-bold">❌ {errorMessage}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="group">
                <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 group-hover:text-pink-500 transition-colors duration-300 uppercase text-xs tracking-wider">
                  Ime *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-pink-400 focus:outline-none transition-all duration-300 focus:scale-[1.01] focus:shadow-lg dark:focus:shadow-pink-500/10 hover:border-pink-300 dark:hover:border-pink-500/50 font-medium"
                  placeholder="Vaše ime"
                />
              </div>

              <div className="group">
                <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 group-hover:text-pink-500 transition-colors duration-300 uppercase text-xs tracking-wider">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-pink-400 focus:outline-none transition-all duration-300 focus:scale-[1.01] focus:shadow-lg dark:focus:shadow-pink-500/10 hover:border-pink-300 dark:hover:border-pink-500/50 font-medium"
                  placeholder="vas.email@primer.com"
                />
              </div>

              <div className="group">
                <label htmlFor="phone" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 group-hover:text-pink-500 transition-colors duration-300 uppercase text-xs tracking-wider">
                  Broj Telefona *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-pink-400 focus:outline-none transition-all duration-300 focus:scale-[1.01] focus:shadow-lg dark:focus:shadow-pink-500/10 hover:border-pink-300 dark:hover:border-pink-500/50 font-medium"
                  placeholder="Broj Telefona"
                />
              </div>

              <div className="group">
                <label htmlFor="childAge" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 group-hover:text-pink-500 transition-colors duration-300 uppercase text-xs tracking-wider">
                  Uzrast Deteta
                </label>
                <input
                  type="number"
                  id="childAge"
                  name="childAge"
                  value={formData.childAge}
                  onChange={handleChange}
                  min="1"
                  max="99"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-pink-400 focus:outline-none transition-all duration-300 focus:scale-[1.01] focus:shadow-lg dark:focus:shadow-pink-500/10 hover:border-pink-300 dark:hover:border-pink-500/50 font-medium"
                  placeholder="Koliko godina ima dete?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">
                  Poruka
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-pink-400 focus:outline-none transition-all duration-300 focus:scale-[1.01] focus:shadow-lg dark:focus:shadow-pink-500/10 resize-none font-medium"
                  placeholder="Recite nam nešto o interesovanjima vašeg deteta..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Slanje...</span>
                  </>
                ) : (
                  <>
                    <span>Pošalji Poruku</span>
                    <Send size={20} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
