import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { LogOut, LayoutDashboard, MessageSquare, Mail, Eye, Archive, Trash2, Search, X, Clock, CheckCircle, XCircle, Sun, Moon, Cake } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface ContactSubmission {
    id: string;
    name: string;
    email: string;
    phone: string;
    child_age: string | null;
    message: string | null;
    created_at: string;
    status: 'new' | 'read' | 'archived';
}

type FilterStatus = 'all' | 'new' | 'read' | 'archived';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [messages, setMessages] = useState<ContactSubmission[]>([]);
    const [filteredMessages, setFilteredMessages] = useState<ContactSubmission[]>([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedMessage, setSelectedMessage] = useState<ContactSubmission | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
    const { theme, toggleTheme } = useTheme();

    // Statistics
    const stats = {
        total: messages.length,
        new: messages.filter(m => m.status === 'new').length,
        read: messages.filter(m => m.status === 'read').length,
        archived: messages.filter(m => m.status === 'archived').length,
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        fetchMessages();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [messages, filterStatus, searchQuery]);

    const fetchMessages = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('contact_submissions')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setMessages(data || []);
        } catch (error) {
            console.error('Error fetching messages:', error);
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let filtered = [...messages];

        // Filter by status
        if (filterStatus !== 'all') {
            filtered = filtered.filter(m => m.status === filterStatus);
        }

        // Search filter
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(m =>
                m.name.toLowerCase().includes(query) ||
                m.email.toLowerCase().includes(query) ||
                m.phone.includes(query)
            );
        }

        setFilteredMessages(filtered);
    };

    const updateMessageStatus = async (id: string, status: 'new' | 'read' | 'archived') => {
        try {
            const { error } = await supabase
                .from('contact_submissions')
                .update({ status })
                .eq('id', id);

            if (error) throw error;

            setMessages(messages.map(m => m.id === id ? { ...m, status } : m));
            if (selectedMessage?.id === id) {
                setSelectedMessage({ ...selectedMessage, status });
            }
        } catch (error) {
            console.error('Error updating message:', error);
        }
    };

    const deleteMessage = async (id: string) => {
        try {
            const { error } = await supabase
                .from('contact_submissions')
                .delete()
                .eq('id', id);

            if (error) throw error;

            setMessages(messages.filter(m => m.id !== id));
            if (selectedMessage?.id === id) {
                setSelectedMessage(null);
            }
            setShowDeleteConfirm(null);
        } catch (error) {
            console.error('Error deleting message:', error);
        }
    };

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/admin/login');
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('sr-RS', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }).format(date);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'new': return 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300';
            case 'read': return 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300';
            case 'archived': return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300';
            default: return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'new': return 'Novo';
            case 'read': return 'Pročitano';
            case 'archived': return 'Arhivirano';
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
                        onClick={() => scrollToSection('statistics')}
                        className="w-full flex items-center space-x-3 px-4 py-3 bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 rounded-xl font-bold hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors"
                    >
                        <LayoutDashboard size={20} />
                        <span>Pregled</span>
                    </button>
                    <button
                        onClick={() => navigate('/admin/dashboard')}
                        className="w-full flex items-center space-x-3 px-4 py-3 bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 rounded-xl font-bold hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors"
                    >
                        <MessageSquare size={20} />
                        <span>Poruke</span>
                        {stats.new > 0 && (
                            <span className="ml-auto bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                {stats.new}
                            </span>
                        )}
                    </button>
                    <button
                        onClick={() => navigate('/admin/birthdays')}
                        className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl font-medium transition-colors"
                    >
                        <Cake size={20} />
                        <span>Rođendani</span>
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
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 uppercase tracking-tight">Kontrolna Tabla</h1>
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
                <div id="statistics" className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <Mail className="text-gray-400" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-gray-800 dark:text-white">{stats.total}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Ukupno Poruka</p>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-blue-100 dark:border-blue-900/30 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <Clock className="text-blue-500" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.new}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Nove Poruke</p>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-green-100 dark:border-green-900/30 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <CheckCircle className="text-green-500" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.read}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Pročitane</p>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <Archive className="text-gray-400" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-gray-600 dark:text-gray-300">{stats.archived}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Arhivirane</p>
                    </div>
                </div>

                {/* Filters and Search */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 mb-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        {/* Search */}
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Pretraži po imenu, email-u ili telefonu..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-pink-400 focus:outline-none transition-all font-medium"
                            />
                        </div>

                        {/* Status Filter */}
                        <div className="flex gap-2">
                            <button
                                onClick={() => setFilterStatus('all')}
                                className={`px-4 py-3 rounded-xl font-bold transition-all ${filterStatus === 'all'
                                    ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white shadow-md'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    }`}
                            >
                                Sve ({stats.total})
                            </button>
                            <button
                                onClick={() => setFilterStatus('new')}
                                className={`px-4 py-3 rounded-xl font-bold transition-all ${filterStatus === 'new'
                                    ? 'bg-blue-500 text-white shadow-md'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    }`}
                            >
                                Nove ({stats.new})
                            </button>
                            <button
                                onClick={() => setFilterStatus('read')}
                                className={`px-4 py-3 rounded-xl font-bold transition-all ${filterStatus === 'read'
                                    ? 'bg-green-500 text-white shadow-md'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    }`}
                            >
                                Pročitane ({stats.read})
                            </button>
                            <button
                                onClick={() => setFilterStatus('archived')}
                                className={`px-4 py-3 rounded-xl font-bold transition-all ${filterStatus === 'archived'
                                    ? 'bg-gray-500 text-white shadow-md'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    }`}
                            >
                                Arhivirane ({stats.archived})
                            </button>
                        </div>
                    </div>
                </div>

                {/* Messages List */}
                <div id="messages" className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <div className="w-12 h-12 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
                        </div>
                    ) : filteredMessages.length === 0 ? (
                        <div className="text-center py-20">
                            <MessageSquare className="mx-auto text-gray-300 mb-4" size={64} />
                            <p className="text-xl font-semibold text-gray-600 mb-2">Nema poruka</p>
                            <p className="text-gray-400">
                                {searchQuery ? 'Pokušajte sa drugom pretragom' : 'Nove poruke će se pojaviti ovde'}
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Ime</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Email</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Telefon</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider hidden xl:table-cell">Datum</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-right text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Akcije</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                                    {filteredMessages.map((message) => (
                                        <tr key={message.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-gray-900 dark:text-gray-100">{message.name}</div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400 md:hidden">{message.email}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-600 dark:text-gray-400 hidden md:table-cell">{message.email}</td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-600 dark:text-gray-400 hidden lg:table-cell">{message.phone}</td>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-600 dark:text-gray-400 hidden xl:table-cell">{formatDate(message.created_at)}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${getStatusColor(message.status)}`}>
                                                    {getStatusLabel(message.status)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedMessage(message);
                                                            if (message.status === 'new') {
                                                                updateMessageStatus(message.id, 'read');
                                                            }
                                                        }}
                                                        className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                                                        title="Pogledaj"
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => updateMessageStatus(message.id, message.status === 'archived' ? 'read' : 'archived')}
                                                        className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                                                        title={message.status === 'archived' ? 'Vrati iz arhive' : 'Arhiviraj'}
                                                    >
                                                        <Archive size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => setShowDeleteConfirm(message.id)}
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

            {/* Message Detail Modal */}
            {selectedMessage && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-all" onClick={() => setSelectedMessage(null)}>
                    <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto border border-transparent dark:border-gray-800" onClick={(e) => e.stopPropagation()}>
                        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between rounded-t-3xl z-10">
                            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 italic">Detalji Poruke</h3>
                            <button
                                onClick={() => setSelectedMessage(null)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            <div>
                                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Ime</label>
                                <p className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-1">{selectedMessage.name}</p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Email</label>
                                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-1">{selectedMessage.email}</p>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Telefon</label>
                                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-1">{selectedMessage.phone}</p>
                                </div>
                            </div>

                            {selectedMessage.child_age && (
                                <div>
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Uzrast Deteta</label>
                                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-1">{selectedMessage.child_age} godina</p>
                                </div>
                            )}

                            {selectedMessage.message && (
                                <div>
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Poruka</label>
                                    <p className="text-gray-900 dark:text-gray-100 mt-1 whitespace-pre-wrap font-medium bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-800">{selectedMessage.message}</p>
                                </div>
                            )}

                            <div>
                                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Datum</label>
                                <p className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-1">{formatDate(selectedMessage.created_at)}</p>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-3 block">Status</label>
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={() => updateMessageStatus(selectedMessage.id, 'new')}
                                        className={`px-4 py-2 rounded-xl font-bold transition-all shadow-sm ${selectedMessage.status === 'new'
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                            }`}
                                    >
                                        Novo
                                    </button>
                                    <button
                                        onClick={() => updateMessageStatus(selectedMessage.id, 'read')}
                                        className={`px-4 py-2 rounded-xl font-bold transition-all shadow-sm ${selectedMessage.status === 'read'
                                            ? 'bg-green-500 text-white'
                                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                            }`}
                                    >
                                        Pročitano
                                    </button>
                                    <button
                                        onClick={() => updateMessageStatus(selectedMessage.id, 'archived')}
                                        className={`px-4 py-2 rounded-xl font-bold transition-all shadow-sm ${selectedMessage.status === 'archived'
                                            ? 'bg-gray-500 text-white'
                                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                            }`}
                                    >
                                        Arhivirano
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-800/50 px-6 py-4 border-t border-gray-200 dark:border-gray-800 rounded-b-3xl flex gap-3 z-10">
                            <button
                                onClick={() => setSelectedMessage(null)}
                                className="flex-1 px-6 py-3 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors shadow-sm"
                            >
                                Zatvori
                            </button>
                            <button
                                onClick={() => {
                                    setShowDeleteConfirm(selectedMessage.id);
                                    setSelectedMessage(null);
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
                            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">Obriši Poruku?</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-8 font-medium">
                                Da li ste sigurni da želite da obrišete ovu poruku? Ova akcija se ne može poništiti.
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setShowDeleteConfirm(null)}
                                    className="flex-1 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors shadow-sm"
                                >
                                    Otkaži
                                </button>
                                <button
                                    onClick={() => deleteMessage(showDeleteConfirm)}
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
