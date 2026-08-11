import {useState} from "react";

function Dashboard() {
    const [documents, setDocuments] = useState([
        {
            id: 1,
            docType: "STCW Basic Safety",
            certNumber: "STCW-2024-00456",
            issueDate: "2024-03-15",
            expiryDate: "2029-03-15",
            status: "verified",

        },
        {
            id: 2,
            docType: "Medical Certificate",
            certNumber: "MED-2025-01123",
            issueDate: "2025-06-01",
            expiryDate: "2027-06-01",
            status: "pending",
        },
        {
            id:3,
            docType: "Seaman's Book",
            certNumber: "SB-KE-778432",
            issueDate: "2022-01-10",
            expiryDate: "2025-01-10",
            status: "expired",
        },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form, setForm] = useState({
        docType:"",
        certNumber:"",
        issueDate:"",
        expiryDate:"",
        file: null,
    });

    const statusStyles = {
        verified: "bg-green-100 text-green-700 border-green-300",
        pending: "bg-yellow-100 text-yellow-700 border-yellow-300",
        expired: "bg-red-100 text-red-700 border-red-700",
    };

    const handleChange = (e) => {
        const {name, value, files} = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: files ? files[0] :value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.docType|| !form.certNumber || !form.issueDate || !form.expiryDate) {
            alert("Please fill in all fields.");
            return;
        }
        const newDoc ={
            id: Date.now(),
            docType: form.docType,
            certNumber: form.certNumber,
            issueDate: form.issueDate,
            expiryDate: form.expiryDate,
            status: "pending"
        };

        //TODO: replace with Firestore write + Storage upload once billing is set up
        setDocuments((prev) => [...prev, newDoc]);

        setForm({docType:"", certNumber: "", issueDate: "", expiryDate:"", file:null});
        setIsModalOpen(false);
    };
    return (
        <div className="MIN-H-SCREEN BG-SLATE-100 P-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">My Documents</h1>
                    <p className="text-slate-600 mt-1">Manage your seafarer credentials</p>
                </div>
                <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                    +Upload Document
                </button>
            </div>

            <div className="space-y-4">
                {documents.map((doc) =>(
                    <div 
                    key={doc.id}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-800">{doc.docType}</h2>
                            <p className="text-sm text-slate-500 mt-1">Cert #: {doc.certNumber}</p>
                            <p className="text-sm text-slate-500">
                                Issued: {doc.issueDate} &nbsp;|&nbsp; Expires: {doc.expiryDate}
                            </p>
                            </div>
                            <span
                            className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusStyles[doc.status]}`}>
                                {doc.status.toUpperCase()}
                            </span>
                            </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-slate-800">Upload Document</h2>
                            <button 
                            onClick={()=> setIsModalOpen(false)}
                            className="text-slate-400 hover:text-slate-600 text-2xl leading-none">
                                &times;
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Document Type
                                </label>
                                <input 
                                type="text"
                                name="docType"
                                value={form.docType}
                                onChange={handleChange}
                                placeholder="e.g. STCW Basic Safety"
                                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>

                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div> 
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Issue Date
                                    </label>
                                    <input 
                                    type="date"
                                    name="issueDate"
                                    value={form.issueDate}
                                    onChange={handleChange}
                                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>

                                </div>
                            
                            <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Expiry Date
                            </label>
                            <input 
                            type="date"
                            name="expiryDate"
                            value={form.expiryDate}
                            onChange={handleChange}
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outine-none focus:ring-2 focus:ring-blue-500"/>
                            </div>
                            </div> 

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Upload File
                                </label>
                                <input 
                                type="file"
                                name="file"
                                onChange={handleChange}
                                className="w-full text-sm text-slate-600"/>
                                <p className="text-xs text-slate-400 mt-1">
                                    File storage will be enabled once Firebase billing is set up.
                                </p>
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                                <button 
                                type="button"
                                onClick={()=> setIsModalOpen(false)}
                                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800">
                                    Cancel
                                </button>
                                <button 
                                type="submit"
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                    </div>
            )}
        </div>
    );

}

export default Dashboard;

    