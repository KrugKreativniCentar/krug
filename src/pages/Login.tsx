import { useState, FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { LogIn, AlertCircle, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;

            if (data.session) {
                navigate('/admin/dashboard');
            }
        } catch (err: any) {
            setError(err.message || 'Došlo je do greške pri prijavljivanju');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center px-4 transition-colors duration-300">
            <div className="max-w-md w-full">
                <div className="absolute top-8 right-8">
                    <button
                        onClick={toggleTheme}
                        className="p-3 rounded-full bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 transition-all duration-300 shadow-lg backdrop-blur-sm border border-gray-100 dark:border-gray-700"
                        aria-label="Toggle theme"
                    >
                        {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
                    </button>
                </div>

                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center space-x-3 mb-4">
                        <img
                            src="/logo.png"
                            alt="Krug Logo"
                            className="w-20 h-20 object-contain drop-shadow-xl transform hover:scale-110 transition-transform duration-300"
                        />
                    </div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 bg-clip-text text-transparent uppercase tracking-tight">
                        Admin Prijava
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2 font-baloo font-medium">Krug Kreativni Edukativni Centar</p>
                </div>

                {/* Login Form */}
                <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 border border-transparent dark:border-gray-800">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-start space-x-3">
                                <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
                                <p className="text-red-700 text-sm">{error}</p>
                            </div>
                        )}

                        <div>
                            <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={loading}
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-pink-400 focus:outline-none transition-all duration-300 disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed font-medium"
                                placeholder="admin@primer.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-gray-700 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-wider">
                                Lozinka
                            </label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                disabled={loading}
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-pink-400 focus:outline-none transition-all duration-300 disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed font-medium"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full px-6 py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    <span>Prijavljivanje...</span>
                                </>
                            ) : (
                                <>
                                    <LogIn size={20} />
                                    <span>Prijavi se</span>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => navigate('/')}
                            className="text-gray-600 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors text-sm font-bold flex items-center justify-center w-full"
                        >
                            ← Nazad na početnu stranicu
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
