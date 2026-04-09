"use client";
import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";

export default function AdminPanel() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newName, setNewName] = useState("");
    const [newType, setNewType] = useState("Student");
    const [isAdding, setIsAdding] = useState(false);

    const API_URL = "http://localhost:5000/api";

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            const res = await fetch(`${API_URL}/admin/verifications`);
            const data = await res.json();
            setRecords(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`${API_URL}/admin/verifications`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: newName, type: newType, status: 'Verified' })
            });
            if (res.ok) {
                setNewName("");
                setIsAdding(false);
                fetchRecords();
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await fetch(`${API_URL}/admin/verifications/${id}`, { method: 'DELETE' });
            fetchRecords();
        } catch (err) {
            console.error(err);
        }
    };

    const toggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'Verified' ? 'Pending' : 'Verified';
        try {
            await fetch(`${API_URL}/admin/verifications/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            fetchRecords();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <main className="pt-28 pb-12 px-8 min-h-screen w-full bg-black text-white">
            <Navbar />
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h1 className="font-orbitron text-4xl font-bold glow-text mb-2">ADMIN COMMAND CENTER</h1>
                        <p className="text-gray-400 tracking-wider text-sm uppercase">Manual Entity Verification & Node Management</p>
                    </div>
                    <button 
                        onClick={() => setIsAdding(!isAdding)}
                        className="glass-button px-6 py-3 bg-[#b6e5ed] text-black font-bold hover:shadow-[0_0_20px_#b6e5ed]"
                    >
                        {isAdding ? "CANCEL" : "ADD NEW ENTITY"}
                    </button>
                </div>

                {isAdding && (
                    <div className="glass-panel p-8 mb-10 border-[#b6e5ed]/30">
                        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Entity Name</label>
                                <input 
                                    type="text" 
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    className="w-full glass-input p-4 text-sm"
                                    placeholder="Full Name"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Designation</label>
                                <select 
                                    value={newType}
                                    onChange={(e) => setNewType(e.target.value)}
                                    className="w-full glass-input p-4 text-sm bg-black"
                                >
                                    <option value="Student">Student</option>
                                    <option value="Employee">Employee</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>
                            <button type="submit" className="glass-button py-4 bg-gradient-to-r from-[#b6e5ed] to-[#9ebaff] text-black font-bold">
                                INITIALIZE RECORD
                            </button>
                        </form>
                    </div>
                )}

                <div className="glass-panel overflow-hidden border-white/5">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 border-b border-white/10">
                            <tr>
                                <th className="p-6 font-orbitron text-xs tracking-widest text-gray-400">ID</th>
                                <th className="p-6 font-orbitron text-xs tracking-widest text-gray-400">ENTITY NAME</th>
                                <th className="p-6 font-orbitron text-xs tracking-widest text-gray-400">TYPE</th>
                                <th className="p-6 font-orbitron text-xs tracking-widest text-gray-400">STATUS</th>
                                <th className="p-6 font-orbitron text-xs tracking-widest text-gray-400">INITIATED</th>
                                <th className="p-6 font-orbitron text-xs tracking-widest text-gray-400 text-right">ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr><td colSpan="6" className="p-10 text-center text-gray-500 animate-pulse">Scanning database...</td></tr>
                            ) : records.length === 0 ? (
                                <tr><td colSpan="6" className="p-10 text-center text-gray-500">No entities found in secure storage.</td></tr>
                            ) : records.map((record) => (
                                <tr key={record.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="p-6 text-xs font-mono text-gray-500 max-w-[100px] truncate">{record.id}</td>
                                    <td className="p-6 font-bold text-gray-200">{record.name}</td>
                                    <td className="p-6 text-sm">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest ${
                                            record.type === 'Student' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                                            'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                                        }`}>
                                            {record.type.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <button 
                                            onClick={() => toggleStatus(record.id, record.status)}
                                            className={`flex items-center gap-2 group cursor-pointer`}
                                        >
                                            <div className={`w-2 h-2 rounded-full ${record.status === 'Verified' ? 'bg-green-400 shadow-[0_0_8px_#4ade80]' : 'bg-yellow-400 shadow-[0_0_8px_#facc15]'}`}></div>
                                            <span className={`text-xs font-bold tracking-widest group-hover:underline ${record.status === 'Verified' ? 'text-green-400' : 'text-yellow-400'}`}>
                                                {record.status.toUpperCase()}
                                            </span>
                                        </button>
                                    </td>
                                    <td className="p-6 text-xs text-gray-400 font-mono">{record.date}</td>
                                    <td className="p-6 text-right">
                                        <button 
                                            onClick={() => handleDelete(record.id)}
                                            className="text-red-500 hover:text-red-400 text-xs font-bold tracking-widest"
                                        >
                                            DELETE
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
}
