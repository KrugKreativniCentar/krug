import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { LogOut, MessageSquare, Cake, Eye, Trash2, Search, X, Clock, CheckCircle, XCircle, Sun, Moon, Calendar, User, Phone, Mail, Star, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface BirthdayBooking {
    id: string;
    parent_name: string;
    phone: string;
    email: string | null;
    child_name: string;
    child_age: number;
    booking_date: string;
    booking_time: string;
    guest_count: number | null;
    theme_preference: string | null;
    additional_requests: string | null;
    status: 'new' | 'confirmed' | 'cancelled' | 'completed';
    created_at: string;
}

type FilterStatus = 'all' | 'new' | 'confirmed' | 'cancelled' | 'completed';

export default function AdminBirthdays() {
    const navigate = useNavigate();
    const [bookings, setBookings] = useState<BirthdayBooking[]>([]);
    const [filteredBookings, setFilteredBookings] = useState<BirthdayBooking[]>([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedBooking, setSelectedBooking] = useState<BirthdayBooking | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
    const { theme, toggleTheme } = useTheme();

    const stats = {
        total: bookings.length,
        new: bookings.filter(b => b.status === 'new').length,
        confirmed: bookings.filter(b => b.status === 'confirmed').length,
        cancelled: bookings.filter(b => b.status === 'cancelled').length,
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        fetchBookings();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [bookings, filterStatus, searchQuery]);

    const fetchBookings = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('birthday_bookings')
                .select('*')
                .order('booking_date', { ascending: false });

            if (error) throw error;
            setBookings(data || []);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let filtered = [...bookings];

        if (filterStatus !== 'all') {
            filtered = filtered.filter(b => b.status === filterStatus);
        }

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(b =>
                b.parent_name.toLowerCase().includes(query) ||
                b.child_name.toLowerCase().includes(query) ||
                b.phone.includes(query)
            );
        }

        setFilteredBookings(filtered);
    };

    const updateBookingStatus = async (id: string, status: BirthdayBooking['status']) => {
        try {
            const { error } = await supabase
                .from('birthday_bookings')
                .update({ status })
                .eq('id', id);

            if (error) throw error;

            setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
            if (selectedBooking?.id === id) {
                setSelectedBooking({ ...selectedBooking, status });
            }
        } catch (error) {
            console.error('Error updating booking:', error);
        }
    };

    const deleteBooking = async (id: string) => {
        try {
            const { error } = await supabase
                .from('birthday_bookings')
                .delete()
                .eq('id', id);

            if (error) throw error;

            setBookings(bookings.filter(b => b.id !== id));
            if (selectedBooking?.id === id) {
                setSelectedBooking(null);
            }
            setShowDeleteConfirm(null);
        } catch (error) {
            console.error('Error deleting booking:', error);
        }
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/admin/login');
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('sr-RS');
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'new': return 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300';
            case 'confirmed': return 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300';
            case 'cancelled': return 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300';
            case 'completed': return 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300';
            default: return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'new': return 'Novo';
            case 'confirmed': return 'Potvrđeno';
            case 'cancelled': return 'Otkazano';
            case 'completed': return 'Završeno';
            default: return status;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex transition-colors duration-300">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-gray-900 shadow-xl hidden md:block border-r border-transparent dark:border-gray-800">
                <div className="p-6">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                        Krug Admin
                    </h2>
                </div>
                <nav className="mt-6 px-4 space-y-2">
                    <button
                        onClick={() => navigate('/admin/dashboard')}
                        className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl font-medium transition-colors"
                    >
                        <MessageSquare size={20} />
                        <span>Poruke</span>
                    </button>
                    <button
                        className="w-full flex items-center space-x-3 px-4 py-3 bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 rounded-xl font-bold hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors"
                    >
                        <Cake size={20} />
                        <span>Rođendani</span>
                        {stats.new > 0 && (
                            <span className="ml-auto bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                {stats.new}
                            </span>
                        )}
                    </button>
                </nav>
                <div className="absolute bottom-0 w-64 p-4 border-t border-gray-100 dark:border-gray-800">
                    <button
                        onClick={handleLogout}
                        className="flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-medium transition-colors w-full"
                    >
                        <LogOut size={20} />
                        <span>Odjavi se</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-4 md:p-8 overflow-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 uppercase tracking-tight">Rezervacije Rođendana</h1>
                    <div className="flex items-center space-x-3">
                        <button
                            onClick={toggleTheme}
                            className="p-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-sm"
                            title={theme === 'light' ? 'Prebaci na tamnu temu' : 'Prebaci na svetlu temu'}
                        >
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>
                        <button
                            onClick={handleLogout}
                            className="md:hidden p-2.5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
                        >
                            <LogOut size={24} />
                        </button>
                    </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <Calendar className="text-gray-400" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-gray-800 dark:text-white">{stats.total}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Ukupno</p>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-blue-100 dark:border-blue-900/30 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <Clock className="text-blue-500" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.new}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Nove</p>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-green-100 dark:border-green-900/30 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <CheckCircle className="text-green-500" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.confirmed}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Potvrđene</p>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-red-100 dark:border-red-900/30 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <XCircle className="text-red-500" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-red-600 dark:text-red-400">{stats.cancelled}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Otkazane</p>
                    </div>
                </div>

                {/* Filters and Search */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 mb-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Pretraži po imenu roditelja, deteta ili telefonu..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-pink-400 focus:outline-none transition-all font-medium"
                            />
                        </div>

                        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                            <button
                                onClick={() => setFilterStatus('all')}
                                className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${filterStatus === 'all'
                                    ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white shadow-md'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    }`}
                            >
                                Sve
                            </button>
                            <button
                                onClick={() => setFilterStatus('new')}
                                className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${filterStatus === 'new'
                                    ? 'bg-blue-500 text-white shadow-md'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    }`}
                            >
                                Nove
                            </button>
                            <button
                                onClick={() => setFilterStatus('confirmed')}
                                className={`px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${filterStatus === 'confirmed'
                                    ? 'bg-green-500 text-white shadow-md'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    }`}
                            >
                                Potvrđene
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bookings List */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <div className="w-12 h-12 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
                        </div>
                    ) : filteredBookings.length === 0 ? (
                        <div className="text-center py-20">
                            <Calendar className="mx-auto text-gray-300 mb-4" size={64} />
                            <p className="text-xl font-semibold text-gray-600 mb-2">Nema rezervacija</p>
                            <p className="text-gray-400">
                                {searchQuery ? 'Pokušajte sa drugom pretragom' : 'Nove rezervacije će se pojaviti ovde'}
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Datum / Vreme</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Roditelj / Dete</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Telefon</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-right text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Akcije</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                                    {filteredBookings.map((booking) => (
                                        <tr key={booking.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-gray-900 dark:text-gray-100 whitespace-nowrap">{formatDate(booking.booking_date)}</div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400">{booking.booking_time}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-gray-900 dark:text-gray-100">{booking.child_name} ({booking.child_age} god)</div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400">Roditelj: {booking.parent_name}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-600 dark:text-gray-400 hidden lg:table-cell">{booking.phone}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${getStatusColor(booking.status)}`}>
                                                    {getStatusLabel(booking.status)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => setSelectedBooking(booking)}
                                                        className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                                                        title="Pogledaj"
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => setShowDeleteConfirm(booking.id)}
                                                        className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                                                        title="Obriši"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>

            {/* Booking Detail Modal */}
            {selectedBooking && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-all" onClick={() => setSelectedBooking(null)}>
                    <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto border border-transparent dark:border-gray-800" onClick={(e) => e.stopPropagation()}>
                        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between rounded-t-3xl z-10">
                            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 italic">Detalji Rezervacije</h3>
                            <button
                                onClick={() => setSelectedBooking(null)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Datum i Vreme</label>
                                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-1">{formatDate(selectedBooking.booking_date)} u {selectedBooking.booking_time}</p>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Status</label>
                                    <div className="mt-2 text-sm font-bold">
                                        <span className={`px-4 py-1.5 rounded-full shadow-sm ${getStatusColor(selectedBooking.status)}`}>
                                            {getStatusLabel(selectedBooking.status)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6 border-t border-gray-100 dark:border-gray-800 pt-6">
                                <div>
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-1">
                                        <User size={14} className="text-orange-500" />
                                        Roditelj
                                    </label>
                                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{selectedBooking.parent_name}</p>
                                    <div className="flex items-center gap-2 mt-2 text-gray-600 dark:text-gray-400 font-medium">
                                        <Phone size={16} />
                                        <span>{selectedBooking.phone}</span>
                                    </div>
                                    {selectedBooking.email && (
                                        <div className="flex items-center gap-2 mt-1 text-gray-600 dark:text-gray-400 font-medium">
                                            <Mail size={16} />
                                            <span>{selectedBooking.email}</span>
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-1">
                                        <Star size={14} className="text-pink-500" />
                                        Slavljenik/ca
                                    </label>
                                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{selectedBooking.child_name}</p>
                                    <div className="mt-2 font-medium text-gray-700 dark:text-gray-300">
                                        <p>Uzrast: <span className="font-bold text-pink-500">{selectedBooking.child_age} god</span></p>
                                        <p>Broj gostiju: <span className="font-bold text-blue-500">{selectedBooking.guest_count || 'Nije navedeno'}</span></p>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 dark:border-gray-800 pt-6">
                                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-1">
                                    <Sparkles size={14} className="text-purple-500" />
                                    Tema i Detalji
                                </label>
                                <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{selectedBooking.theme_preference || 'Nema specifične teme'}</p>
                                {selectedBooking.additional_requests && (
                                    <div className="mt-4">
                                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 block">Dodatne napomene</label>
                                        <p className="text-gray-900 dark:text-gray-100 font-medium bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 italic">
                                            "{selectedBooking.additional_requests}"
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div className="border-t border-gray-100 dark:border-gray-800 pt-6">
                                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-3 block">Promeni Status</label>
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={() => updateBookingStatus(selectedBooking.id, 'confirmed')}
                                        className={`px-4 py-2 rounded-xl font-bold transition-all shadow-sm flex items-center gap-2 ${selectedBooking.status === 'confirmed'
                                            ? 'bg-green-500 text-white'
                                            : 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30'
                                            }`}
                                    >
                                        <CheckCircle size={18} />
                                        Potvrdi
                                    </button>
                                    <button
                                        onClick={() => updateBookingStatus(selectedBooking.id, 'cancelled')}
                                        className={`px-4 py-2 rounded-xl font-bold transition-all shadow-sm flex items-center gap-2 ${selectedBooking.status === 'cancelled'
                                            ? 'bg-red-500 text-white'
                                            : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30'
                                            }`}
                                    >
                                        <XCircle size={18} />
                                        Otkaži
                                    </button>
                                    <button
                                        onClick={() => updateBookingStatus(selectedBooking.id, 'completed')}
                                        className={`px-4 py-2 rounded-xl font-bold transition-all shadow-sm flex items-center gap-2 ${selectedBooking.status === 'completed'
                                            ? 'bg-purple-500 text-white'
                                            : 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/30'
                                            }`}
                                    >
                                        <Calendar size={18} />
                                        Završi
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-800/50 px-6 py-4 border-t border-gray-200 dark:border-gray-800 rounded-b-3xl flex gap-3 z-10">
                            <button
                                onClick={() => setSelectedBooking(null)}
                                className="flex-1 px-6 py-3 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors shadow-sm"
                            >
                                Zatvori
                            </button>
                            <button
                                onClick={() => {
                                    setShowDeleteConfirm(selectedBooking.id);
                                    setSelectedBooking(null);
                                }}
                                className="px-6 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors flex items-center gap-2 shadow-lg"
                            >
                                <Trash2 size={18} />
                                Obriši
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[60]" onClick={() => setShowDeleteConfirm(null)}>
                    <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-md w-full p-8 border border-transparent dark:border-gray-800" onClick={(e) => e.stopPropagation()}>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                                <XCircle className="text-red-600 dark:text-red-400" size={40} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">Obriši Rezervaciju?</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-8 font-medium">
                                Da li ste sigurni da želite da obrišete ovu rezervaciju? Ova akcija se ne može poništiti.
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setShowDeleteConfirm(null)}
                                    className="flex-1 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors shadow-sm"
                                >
                                    Otkaži
                                </button>
                                <button
                                    onClick={() => deleteBooking(showDeleteConfirm)}
                                    className="flex-1 px-6 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20"
                                >
                                    Obriši
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
