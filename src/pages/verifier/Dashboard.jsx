import {useState} from "react";

function VerifierDashboard() {
    const [documents, setDocuments] =useState([
      {
        id:1,
        seafarerName:"James Newton",
        docType:"STCW Basic Safety",
        certNumber:"STCW-2024-00456",
        issueDate:"2024-03-15",
        expiryDate:"2029-03-15",
        status:"pending",
      },
      {
        id:2,
        seafarerName:"Terry Jones",
        docType:"Medical Certificate",
        certNumber:"MED-2025-00123",
        issueDate:"2025-06-01",
        expiryDate:"2027-06-01",
        status:"pending",
      },
      {
        id:"3",
        seafarerName:"Peter Mwangi",
        docType:"Seaman's Book",
        certNumber:"SB-KE-778432",
        issueDate:"2022-01-10",
        expiryDate:"2025-01-10",
        status:"expired"
      },
    ]);

    const[filter, setFilter] =useState("all");

    const statusStyles = {
        verified:"bg-green-100 text-green-700 border-green-300",
        pending:"bg-yellow-100 text-yellow-700 border-yellow-300",
        expired:"bg-red-100 text-red-700 border-red-300",
    };

    const handleApprove = (id) => {
        setDocuments((prev) =>
            prev.map((doc) => (doc.id === id? {...doc, status:"verified"} : doc))
    );

    };
    const handleReject = (id) => {
      setDocuments((prev) =>
        prev.map((doc) => (doc.id === id ? {...doc, status: "expired"} : doc))
    );
    };

    const visibleDocs =
    filter === "all" ? documents :documents.filter((d) => d.status === filter);

    const pendingCount = documents.filter((d) => d.status === "pending").length;

    return(
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-slate-800">Verification Queue</h1>
                <p className="text-slate-600 mt-1">
                    {pendingCount} document{pendingCount !== 1 ? "s" : ""} awaiting review
                </p>
            </div>
            <div className="flex gap-2mb-4">
                {["all", "pending", "verified", "expired"].map((f) => (
                  <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition ${
                    filter === f 
                    ? "bg-blue-600 text-white border-blue-600"
                    :"bg-white text-slate-600 border-slate-300 hover:border-blue-400"
                  }`}  
                  >
                    {f.charAt(0).toUpperCase()  + f.slice(1)}
                  </button>
                ))}
            </div>


            <div className="space-y-3">
                {visibleDocs.map((doc) => (
                    <div 
                    key={doc.id}
                    className={`bg-white rounded-lg shadow-sm border-1-4 p-4 flex items-center justify-between ${
                        doc.status === "pending" ? "border-1-yellow-400" : "border-1-transparent"
                    }`}
                    >
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <h2 className="font-semibold text-slate-800">{doc.seafarerName}</h2>
                                <span 
                                className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${statusStyles[doc.status]}`}>
                                    {doc.status.toUpperCase()}
                                </span>
                            </div>
                            <p className="text-sm text-slate-500 mt-0.5">
                                {doc.docType} &nbsp;|&nbsp; Cert#:{doc.certNumber}
                          </p>
                          <p className="text-xs text-slate-400">
                            Issued: {doc.issueDate} &nbsp;|&nbsp; Expires: {doc.expiryDate}
                          </p>
                          </div>

                          {doc.status=== "pending" && (
                            <div className="flex gap-2 ml-4">
                                <button 
                                onClick={() => handleApprove(doc.id)}
                                className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-green-700 transition">
                                    Approve
                                </button>
                                <button 
                                onClick={() => handleReject(doc.id)}
                                className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-red-700 transition">
                                    Reject 
                                </button>
                                </div>
                          )}
                          </div>
                ))}
            </div>
        </div>
    );
}

export default VerifierDashboard;
