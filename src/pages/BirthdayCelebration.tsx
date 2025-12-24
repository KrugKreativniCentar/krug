import { useState, FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import {
    Cake,
    Calendar,
    Users,
    Star,
    Heart,
    Sparkles,
    ArrowLeft,
    CheckCircle,
    AlertCircle,
    Phone,
    User,
    Mail,
    Gift,
    Music
} from 'lucide-react';

export default function BirthdayCelebration() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [formData, setFormData] = useState({
        parent_name: '',
        phone: '',
        email: '',
        child_name: '',
        child_age: '',
        booking_date: '',
        booking_time: '',
        guest_count: '',
        theme_preference: '',
        additional_requests: ''
    });

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { error: submitError } = await supabase
                .from('birthday_bookings')
                .insert([
                    {
                        parent_name: formData.parent_name,
                        phone: formData.phone,
                        email: formData.email,
                        child_name: formData.child_name,
                        child_age: parseInt(formData.child_age),
                        booking_date: formData.booking_date,
                        booking_time: formData.booking_time,
                        guest_count: formData.guest_count ? parseInt(formData.guest_count) : null,
                        theme_preference: formData.theme_preference,
                        additional_requests: formData.additional_requests
                    }
                ]);

            if (submitError) throw submitError;

            setSubmitted(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (err: any) {
            console.error('Error submitting booking:', err);
            setError('Došlo je do greške pri rezervaciji. Molimo pokušajte ponovo ili nas pozovite direktno.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    if (submitted) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center px-4 transition-colors duration-300">
                <div className="max-w-2xl w-full bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 md:p-12 text-center border border-transparent dark:border-gray-800 animate-fadeIn">
                    <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                        <CheckCircle className="text-green-500" size={48} />
                    </div>
                    <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                        Rezervacija Uspešna!
                    </h2>
                    <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 font-medium">
                        Hvala Vam što ste odabrali Krug! Naš tim će Vas kontaktirati u najkraćem mogućem roku radi potvrde termina i dogovora oko detalja.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="px-10 py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                    >
                        Nazad na Početnu
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300 overflow-x-hidden">
            {/* Header / Hero */}
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 dark:from-indigo-900 dark:to-purple-950 text-white py-16 px-4 relative">
                <div className="absolute top-10 left-10 animate-pulse opacity-50">
                    <Star className="text-yellow-300" size={40} />
                </div>
                <div className="absolute bottom-10 right-10 animate-bounce opacity-50">
                    <Cake className="text-pink-300" size={40} />
                </div>

                <div className="max-w-4xl mx-auto relative z-10 text-center">
                    <div className="flex justify-start mb-8">
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors font-bold group"
                        >
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                                <ArrowLeft size={18} />
                            </div>
                            <span>Nazad</span>
                        </button>
                    </div>

                    <div className="inline-flex items-center justify-center p-3 bg-white/20 backdrop-blur-md rounded-2xl mb-6 shadow-xl transform hover:rotate-6 transition-transform">
                        <Cake size={48} />
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-bold mb-6 tracking-tight">
                        Proslava Rođendana u Krugu
                    </h1>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto font-medium leading-relaxed">
                        Pretvorite poseban dan vašeg deteta u čarobnu avanturu! Popunite formular ispod i rezervišite termin za nezaboravnu proslavu.
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-16">
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    <div className="bg-orange-50 dark:bg-orange-900/10 p-6 rounded-3xl text-center border border-orange-100 dark:border-orange-900/20">
                        <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                            <Users className="text-orange-500" size={24} />
                        </div>
                        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">Animacija</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Profesionalni animatori i program prilagođen uzrastu.</p>
                    </div>
                    <div className="bg-pink-50 dark:bg-pink-900/10 p-6 rounded-3xl text-center border border-pink-100 dark:border-pink-900/20">
                        <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                            <Sparkles className="text-pink-500" size={24} />
                        </div>
                        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">Dekoracija</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Tematsko uređenje prostora prema vašim željama.</p>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-3xl text-center border border-blue-100 dark:border-blue-900/20">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                            <Music className="text-blue-500" size={24} />
                        </div>
                        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">Zabava</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Diskoteka, karaoke i uzbudljive timske igre.</p>
                    </div>
                </div>

                {/* Booking Form */}
                <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-transparent dark:border-gray-800">
                    <div className="bg-gradient-to-r from-orange-400 to-pink-500 p-8 text-white">
                        <h2 className="text-3xl font-bold flex items-center gap-3">
                            <Calendar size={28} />
                            <span>Rezervišite Termin</span>
                        </h2>
                        <p className="opacity-90 font-medium mt-1">Svi podaci su obavezni kako bismo mogli da najbolje organizujemo proslavu.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
                        {error && (
                            <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-900/30 rounded-2xl p-5 flex items-start space-x-3">
                                <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={24} />
                                <p className="text-red-700 dark:text-red-400 font-bold">{error}</p>
                            </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Parent Info */}
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2 border-b border-gray-100 dark:border-gray-800 pb-2">
                                    <User size={20} className="text-orange-500" />
                                    Kontakt Podaci
                                </h3>
                                <div>
                                    <label htmlFor="parent_name" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">Ime Roditelja</label>
                                    <input
                                        type="text"
                                        id="parent_name"
                                        value={formData.parent_name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:border-orange-400 dark:focus:border-orange-500 focus:outline-none transition-all dark:text-white"
                                        placeholder="Vaše ime i prezime"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">Broj Telefona</label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                            type="tel"
                                            id="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:border-orange-400 dark:focus:border-orange-500 focus:outline-none transition-all dark:text-white"
                                            placeholder="Broj Telefona"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">Email (opciono)</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                            type="email"
                                            id="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:border-orange-400 dark:focus:border-orange-500 focus:outline-none transition-all dark:text-white"
                                            placeholder="vas@email.com"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Child Info */}
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2 border-b border-gray-100 dark:border-gray-800 pb-2">
                                    <Heart size={20} className="text-pink-500" />
                                    Slavljenik/ca
                                </h3>
                                <div>
                                    <label htmlFor="child_name" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">Ime Deteta</label>
                                    <input
                                        type="text"
                                        id="child_name"
                                        value={formData.child_name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:border-pink-400 dark:focus:border-pink-500 focus:outline-none transition-all dark:text-white"
                                        placeholder="Ime slavljenika"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="child_age" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">Uzrast</label>
                                        <input
                                            type="number"
                                            id="child_age"
                                            value={formData.child_age}
                                            onChange={handleChange}
                                            required
                                            min="1"
                                            max="99"
                                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:border-pink-400 dark:focus:border-pink-500 focus:outline-none transition-all dark:text-white"
                                            placeholder="Koji rođendan?"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="guest_count" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">Broj dece</label>
                                        <div className="relative">
                                            <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                type="number"
                                                id="guest_count"
                                                value={formData.guest_count}
                                                onChange={handleChange}
                                                className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:border-pink-400 dark:focus:border-pink-500 focus:outline-none transition-all dark:text-white"
                                                placeholder="Orijentirno"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Event Details */}
                        <div className="space-y-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2 mb-4">
                                <Calendar size={20} className="text-purple-500" />
                                Detalji Proslave
                            </h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div>
                                    <label htmlFor="booking_date" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">Datum</label>
                                    <input
                                        type="date"
                                        id="booking_date"
                                        value={formData.booking_date}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:border-purple-400 dark:focus:border-purple-500 focus:outline-none transition-all dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="booking_time" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">Vreme</label>
                                    <select
                                        id="booking_time"
                                        value={formData.booking_time}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:border-purple-400 dark:focus:border-purple-500 focus:outline-none transition-all dark:text-white appearance-none"
                                    >
                                        <option value="">Odaberite termin</option>
                                        <option value="11:00 - 13:00">11:00 - 13:00</option>
                                        <option value="14:00 - 16:00">14:00 - 16:00</option>
                                        <option value="17:00 - 19:00">17:00 - 19:00</option>
                                        <option value="Drugo">Drugo</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="theme_preference" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">Tema proslave</label>
                                    <div className="relative">
                                        <Gift className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                            type="text"
                                            id="theme_preference"
                                            value={formData.theme_preference}
                                            onChange={handleChange}
                                            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:border-purple-400 dark:focus:border-purple-500 focus:outline-none transition-all dark:text-white"
                                            placeholder="npr. Princeze, Superheroji..."
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="additional_requests" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">Posebne Napomene ili Želje</label>
                            <textarea
                                id="additional_requests"
                                rows={4}
                                value={formData.additional_requests}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl focus:border-orange-400 dark:focus:border-orange-500 focus:outline-none transition-all dark:text-white"
                                placeholder="Recite nam nešto više o željama vašeg deteta..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-5 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white font-bold text-xl rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                        >
                            {loading ? (
                                <>
                                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                    <span>Rezervisanje...</span>
                                </>
                            ) : (
                                <>
                                    <Sparkles size={24} />
                                    <span>Rezervišite Čarobnu Proslavu</span>
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="mt-16 text-center text-gray-500 dark:text-gray-400 font-medium pb-12">
                    <p>Imate dodatnih pitanja? Pozovite nas direktno na:</p>
                    <p className="text-2xl text-orange-500 font-bold mt-2">+381 621653990</p>
                </div>
            </div>
        </div>
    );
}
