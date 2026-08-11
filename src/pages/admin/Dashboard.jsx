import {useState} from "react";

const mockUsers = [
    {id: "u1", name: "James Otieno", email: "james@seacred.com", role: "seafarer"},
    {id: "u2", name: "Grace Wanjiru", email: "grace@seacred.com", role: "seafarer"},
    {id: "u3", name: "Test Verifier", email:"testverifier@seacred.com", role: "verifier"},
];

const mockDocuments = [
    {id: "d1", owner: "James Otieno", docType: "STCW Certificate", status: "pending" },
    {id: "d2", owner: "James Otieno", docType: "Seaman's Book", status: "verified"},
    {id: "d3", owner: "Grace Wanjiru", docType: "Medical certificate", status: "pending"},
    {id: "d4", owner:" Grace Wanjiru", docType: "STCW Certificate", status:"expired"},
];
const statusStyles ={
    pending: "bg-yelloe-100 text-yellow-800 border-yellow-400",
    verified: "bg-green-100 text-green-800 border-green-400",
    expired: "bg-red-100 text-red-800 border-red-400",
};
function AdminDashboard() {
    const [tab, setTab] = useState("users");

    const totalUsers = mockUsers.length;
    const totalDocuments = mockDocuments.length;
    const pendingCount = mockDocuments.filter((d) => d.status === "pending").length;

    return (
        <div className="min-h-screen bg-slate-900 text-white p-6">
            <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

            <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold">{totalUsers}</p>
                    <p className="text-sm text-slate-400">Total Users</p>
                </div>
                <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold">{totalDocuments}</p>
                    <p className="text-sm text-slate-400">Total Documents</p>
                </div>
                <div className="bg-slate-800 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold text-yellow-400">{pendingCount}</p>
                    <p className="text-sm text-slate-400">Pending Review</p>
                </div>
            </div>

            <div className="flex gap-2 mb-6">
                <button 
                onClick={() => setTab("users")}
                className={`px-4 py-2 rounded ${tab=== "users" ? "bg-blue-600" : "bg-slate-800"}`}>
                    Users
                </button>
                <button 
                onClick={() => setTab("documents")}
                className={`px-4 py-2 rounded ${tab === "documents" ? "bg-blue-600":"bg-slate-800"}`}>
                    Documents
                </button>
            </div>

            {tab === "users" && (
                <div className="bg-slate-800 rounded-lg overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-700 text-slate-300 text-sm">
                            <tr>
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Role</th>
                            </tr>
                        </thead>
                        <tbody> 
                            {mockUsers.map((u) => (
                                <tr key={u.id} className="border-t border-slate-700">
                                    <td className="p-3">{u.name}</td>
                                    <td className="p-3 text-slate-400" >{u.email}</td>
                                    <td className="p-3">
                                        <span 
                                        className={`px-2 py-1 rounded text-xs border ${
                                            u.role === "verifier"
                                            ? "bg-purple-100 text-purple-800 border-purple-400"
                                            : "bg-blue-100 text-blue-800 border-blue-400"
                                        }`}
                                        >
                                            {u.role}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    </div>
            )}
            {tab === "documents"&& (
                <div className="bg-slate-800 rounded-lg overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-700 text-slate-300 text-sm">
                            <tr>
                                <th className="p-3">Owner</th>
                                <th className="p-3">Documents</th>
                                <th className="p-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockDocuments.map((d) => (
                                <tr 
                                key={d.id}
                                className={`border-t border-slate-700 ${
                                    d.status === "pending" ? "border-l-4 border-l-yellow-400" : ""
                                }`}
                                >
                                    <td className="p-3">{d.owner}</td>
                                    <td className="p-3">{d.docType}</td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded text-xs border ${statusStyles[d.status]}`}>
                                            {d.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    </div>
            )}
        </div>
    )
}
export default AdminDashboard;