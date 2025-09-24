// import axios from "axios";
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//     Search,
//     FileText,
//     Calendar,
//     Grid,
//     AlertCircle,
//     Loader2,
//     Edit2,
//     Trash2,
// } from "lucide-react";
// import { BACKEND_URL } from "../config";

// export default function History() {
//     const [forms, setForms] = useState([]);
//     const [page, setPage] = useState(1);
//     const [totalPages, setTotalPages] = useState(1);
//     const [isLoading, setIsLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [searchTerm, setSearchTerm] = useState("");
//     const [filteredForms, setFilteredForms] = useState([]);
//     const [successMessage, setSuccessMessage] = useState(null);
//     const navigate = useNavigate();

//     useEffect(() => {
//         setIsLoading(true);
//         setError(null);
//         axios
//             .get(`${BACKEND_URL}/forms?page=${page}`)
//             .then((res) => {
//                 setForms(res.data.forms);
//                 setFilteredForms(res.data.forms);
//                 setTotalPages(res.data.totalPages);
//                 setIsLoading(false);
//             })
//             .catch((err) => {
//                 setError("Failed to load forms. Please try again.");
//                 setIsLoading(false);
//             });
//     }, [page]);

//     useEffect(() => {
//         if (searchTerm === "") {
//             setFilteredForms(forms);
//         } else {
//             const filtered = forms.filter(
//                 (form) =>
//                     form.name?.toLowerCase().includes(searchTerm?.toLowerCase()) ||
//                     form.weave?.toLowerCase().includes(searchTerm?.toLowerCase()) ||
//                     form.dobbyPatternNo?.toString()?.includes(searchTerm) ||
//                     form.areticalNo?.toString()?.toLowerCase().includes(searchTerm?.toLowerCase())
//             );
//             setFilteredForms(filtered);
//         }
//     }, [searchTerm, forms]);

//     const handleNavigate = (id) => {
//         navigate(`/form-details/${id}`);
//     };

//     const handleEdit = (id) => {
//         navigate(`/?id=${id}`);
//     };

//     const handleDelete = async (id, name) => {
//         if (window.confirm(`Are you sure you want to delete form "${name}"? This action cannot be undone.`)) {
//             try {
//                 setIsLoading(true);
//                 await axios.delete(`${BACKEND_URL}/forms/${id}`);
//                 setForms(forms.filter((form) => form._id !== id));
//                 setFilteredForms(filteredForms.filter((form) => form._id !== id));
//                 setSuccessMessage("Form deleted successfully!");
//                 setTimeout(() => setSuccessMessage(null), 3000);
//             } catch (err) {
//                 setError("Failed to delete form. Please try again.");
//             } finally {
//                 setIsLoading(false);
//             }
//         }
//     };

//     const formatDate = (dateString) => {
//         const options = { year: "numeric", month: "short", day: "numeric" };
//         return new Date(dateString).toLocaleDateString(undefined, options);
//     };

//     const changePage = (newPage) => {
//         window.scrollTo(0, 0);
//         setPage(newPage);
//     };

//     return (
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//             <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
//                 <div>
//                     <h1 className="text-3xl font-bold text-gray-900">
//                         Form History
//                     </h1>
//                     <p className="text-gray-500 mt-1">
//                         Browse and search your previous forms
//                     </p>
//                 </div>
//                 <div className="relative mt-4 md:mt-0 w-full md:w-64">
//                     <input
//                         type="text"
//                         placeholder="Search forms..."
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                         className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
//                     />
//                     <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
//                 </div>
//             </div>
//             {successMessage && (
//                 <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded">
//                     <div className="flex items-center">
//                         <p className="text-green-700">{successMessage}</p>
//                     </div>
//                 </div>
//             )}
//             {error && (
//                 <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
//                     <div className="flex items-center">
//                         <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
//                         <p className="text-red-700">{error}</p>
//                     </div>
//                 </div>
//             )}
//             {isLoading ? (
//                 <div className="flex justify-center items-center h-64">
//                     <Loader2 className="w-8 h-8 animate-spin" />
//                 </div>
//             ) : (
//                 <>
//                     {filteredForms.length === 0 && !isLoading && (
//                         <div className="bg-gray-50 rounded-lg p-8 text-center">
//                             <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
//                             <h3 className="text-lg font-medium text-gray-900 mb-1">
//                                 No forms found
//                             </h3>
//                             <p className="text-gray-500">
//                                 {searchTerm
//                                     ? "Try adjusting your search term"
//                                     : "You haven't created any forms yet"}
//                             </p>
//                         </div>
//                     )}
//                     {filteredForms.length > 0 && (
//                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                             {filteredForms.map((form) => (
//                                 <div
//                                     key={form._id}
//                                     className="bg-white border border-gray-200 rounded-lg transition p-6"
//                                 >
//                                     <div className="flex justify-between items-start mb-4">
//                                         <h2 className="text-xl font-semibold text-gray-900 truncate">
//                                             {form.name}
//                                         </h2>
//                                         <span className="bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded">
//                                             #{form.areticalNo}
//                                         </span>
//                                     </div>
//                                     <div className="space-y-2">
//                                         <div className="flex items-center text-sm text-gray-600">
//                                             <Calendar className="w-4 h-4 mr-2" />
//                                             <span>{formatDate(form.date)}</span>
//                                         </div>
//                                         <div className="flex items-center text-sm text-gray-600">
//                                             <Grid className="w-4 h-4 mr-2" />
//                                             <span>Weave: {form.weave}</span>
//                                         </div>
//                                     </div>
//                                     <div className="mt-4 flex flex-wrap gap-4">
//                                         <button
//                                             className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
//                                             onClick={() => navigate(`/full-details/${form._id}`)}
//                                         >
//                                             See Form Details
//                                         </button>
//                                         <button
//                                             onClick={() => handleNavigate(form._id)}
//                                             className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition"
//                                         >
//                                             See Label
//                                         </button>
//                                         <button
//                                             onClick={() => handleEdit(form._id)}
//                                             className="px-4 py-2 bg-yellow-100 text-yellow-700 text-sm font-medium rounded-lg hover:bg-yellow-200 transition"
//                                         >
//                                             <Edit2 className="w-4 h-4 inline mr-1" />
//                                             Edit
//                                         </button>
//                                         <button
//                                             onClick={() => handleDelete(form._id, form.name)}
//                                             className="px-4 py-2 bg-red-100 text-red-700 text-sm font-medium rounded-lg hover:bg-red-200 transition"
//                                         >
//                                             <Trash2 className="w-4 h-4 inline mr-1" />
//                                             Delete
//                                         </button>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     )}
//                     {totalPages > 1 && (
//                         <div className="mt-8 flex justify-center items-center">
//                             <nav
//                                 className="flex items-center space-x-2"
//                                 aria-label="Pagination"
//                             >
//                                 <button
//                                     onClick={() => changePage(Math.max(1, page - 1))}
//                                     disabled={page === 1}
//                                     className="px-3 py-2 rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                                 >
//                                     Previous
//                                 </button>
//                                 <div className="hidden md:flex space-x-1">
//                                     {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//                                         const pageNum =
//                                             page <= 3
//                                                 ? i + 1
//                                                 : page >= totalPages - 2
//                                                     ? totalPages - 4 + i
//                                                     : page - 2 + i;
//                                         if (pageNum <= totalPages && pageNum > 0) {
//                                             return (
//                                                 <button
//                                                     key={pageNum}
//                                                     onClick={() => changePage(pageNum)}
//                                                     className={`px-4 py-2 rounded-md ${page === pageNum
//                                                         ? "bg-blue-600 text-white"
//                                                         : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
//                                                         }`}
//                                                 >
//                                                     {pageNum}
//                                                 </button>
//                                             );
//                                         }
//                                         return null;
//                                     })}
//                                 </div>
//                                 <span className="md:hidden text-sm text-gray-700">
//                                     Page {page} of {totalPages}
//                                 </span>
//                                 <button
//                                     onClick={() => changePage(Math.min(totalPages, page + 1))}
//                                     disabled={page === totalPages}
//                                     className="px-3 py-2 rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                                 >
//                                     Next
//                                 </button>
//                             </nav>
//                         </div>
//                     )}
//                 </>
//             )}
//         </div>
//     );
// }

import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Search,
    FileText,
    Calendar,
    Grid,
    AlertCircle,
    Loader2,
    Edit2,
    Trash2,
    Download,
} from "lucide-react";
import { BACKEND_URL } from "../config";

export default function History() {
    const [forms, setForms] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredForms, setFilteredForms] = useState([]);
    const [successMessage, setSuccessMessage] = useState(null);
    const navigate = useNavigate();

    // ✅ Fetch forms for current page
    useEffect(() => {
        setIsLoading(true);
        setError(null);
        axios
            .get(`${BACKEND_URL}/forms?page=${page}`)
            .then((res) => {
                setForms(res.data.forms);
                setFilteredForms(res.data.forms);
                setTotalPages(res.data.totalPages);
                setIsLoading(false);
            })
            .catch(() => {
                setError("Failed to load forms. Please try again.");
                setIsLoading(false);
            });
    }, [page]);

    // ✅ Search filter
    useEffect(() => {
        if (searchTerm === "") {
            setFilteredForms(forms);
        } else {
            const filtered = forms.filter(
                (form) =>
                    form.name?.toLowerCase().includes(searchTerm?.toLowerCase()) ||
                    form.weave?.toLowerCase().includes(searchTerm?.toLowerCase()) ||
                    form.dobbyPatternNo?.toString()?.includes(searchTerm) ||
                    form.areticalNo?.toString()?.toLowerCase().includes(searchTerm?.toLowerCase())
            );
            setFilteredForms(filtered);
        }
    }, [searchTerm, forms]);

    const handleNavigate = (id) => {
        navigate(`/form-details/${id}`);
    };

    const handleEdit = (id) => {
        navigate(`/?id=${id}`);
    };

    const handleDelete = async (id, name) => {
        if (window.confirm(`Are you sure you want to delete form "${name}"? This action cannot be undone.`)) {
            try {
                setIsLoading(true);
                await axios.delete(`${BACKEND_URL}/forms/${id}`);
                setForms(forms.filter((form) => form._id !== id));
                setFilteredForms(filteredForms.filter((form) => form._id !== id));
                setSuccessMessage("Form deleted successfully!");
                setTimeout(() => setSuccessMessage(null), 3000);
            } catch {
                setError("Failed to delete form. Please try again.");
            } finally {
                setIsLoading(false);
            }
        }
    };

    const formatDate = (dateString) => {
        const options = { year: "numeric", month: "short", day: "numeric" };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const changePage = (newPage) => {
        window.scrollTo(0, 0);
        setPage(newPage);
    };

    // ✅ CSV Download (fetches all pages)
    const handleDownloadCSV = async () => {
        try {
            setIsLoading(true);

            // fetch ALL forms from backend (ignoring pagination)
            const res = await axios.get(`${BACKEND_URL}/forms?all=true`);
            const allForms = res.data.forms || [];

            if (allForms.length === 0) {
                alert("No forms available to export!");
                return;
            }

            const headers = ["Form Name", "Article No", "Date", "Weave", "Dobby Pattern No"];
            const rows = allForms.map((form) => [
                `"${form.name || ""}"`,
                `"${form.areticalNo || ""}"`,
                `"${formatDate(form.date) || ""}"`,
                `"${form.weave || ""}"`,
                `"${form.dobbyPatternNo || ""}"`,
            ]);

            const csvContent =
                headers.join(",") + "\n" + rows.map((row) => row.join(",")).join("\n");

            const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "form_history.csv");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (err) {
            console.error("CSV download failed:", err);
            alert("Failed to download CSV. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Form History
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Browse and search your previous forms
                    </p>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0">
                    {/* Search box */}
                    <div className="relative w-full md:w-64">
                        <input
                            type="text"
                            placeholder="Search forms..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        />
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    </div>

                    {/* ✅ Download CSV Button */}
                    <button
                        onClick={handleDownloadCSV}
                        className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                        <Download className="w-4 h-4 mr-2" />
                        Download CSV
                    </button>
                </div>
            </div>

            {successMessage && (
                <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded">
                    <div className="flex items-center">
                        <p className="text-green-700">{successMessage}</p>
                    </div>
                </div>
            )}

            {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
                    <div className="flex items-center">
                        <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                        <p className="text-red-700">{error}</p>
                    </div>
                </div>
            )}

            {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="w-8 h-8 animate-spin" />
                </div>
            ) : (
                <>
                    {filteredForms.length === 0 && !isLoading && (
                        <div className="bg-gray-50 rounded-lg p-8 text-center">
                            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-1">
                                No forms found
                            </h3>
                            <p className="text-gray-500">
                                {searchTerm
                                    ? "Try adjusting your search term"
                                    : "You haven't created any forms yet"}
                            </p>
                        </div>
                    )}

                    {filteredForms.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredForms.map((form) => (
                                <div
                                    key={form._id}
                                    className="bg-white border border-gray-200 rounded-lg transition p-6"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <h2 className="text-xl font-semibold text-gray-900 truncate">
                                            {form.name}
                                        </h2>
                                        <span className="bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded">
                                            #{form.areticalNo}
                                        </span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Calendar className="w-4 h-4 mr-2" />
                                            <span>{formatDate(form.date)}</span>
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Grid className="w-4 h-4 mr-2" />
                                            <span>Weave: {form.weave}</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex flex-wrap gap-4">
                                        <button
                                            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
                                            onClick={() => navigate(`/full-details/${form._id}`)}
                                        >
                                            See Form Details
                                        </button>
                                        <button
                                            onClick={() => handleNavigate(form._id)}
                                            className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition"
                                        >
                                            See Label
                                        </button>
                                        <button
                                            onClick={() => handleEdit(form._id)}
                                            className="px-4 py-2 bg-yellow-100 text-yellow-700 text-sm font-medium rounded-lg hover:bg-yellow-200 transition"
                                        >
                                            <Edit2 className="w-4 h-4 inline mr-1" />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(form._id, form.name)}
                                            className="px-4 py-2 bg-red-100 text-red-700 text-sm font-medium rounded-lg hover:bg-red-200 transition"
                                        >
                                            <Trash2 className="w-4 h-4 inline mr-1" />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {totalPages > 1 && (
                        <div className="mt-8 flex justify-center items-center">
                            <nav className="flex items-center space-x-2" aria-label="Pagination">
                                <button
                                    onClick={() => changePage(Math.max(1, page - 1))}
                                    disabled={page === 1}
                                    className="px-3 py-2 rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Previous
                                </button>
                                <div className="hidden md:flex space-x-1">
                                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                        const pageNum =
                                            page <= 3
                                                ? i + 1
                                                : page >= totalPages - 2
                                                    ? totalPages - 4 + i
                                                    : page - 2 + i;
                                        if (pageNum <= totalPages && pageNum > 0) {
                                            return (
                                                <button
                                                    key={pageNum}
                                                    onClick={() => changePage(pageNum)}
                                                    className={`px-4 py-2 rounded-md ${
                                                        page === pageNum
                                                            ? "bg-blue-600 text-white"
                                                            : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                                                    }`}
                                                >
                                                    {pageNum}
                                                </button>
                                            );
                                        }
                                        return null;
                                    })}
                                </div>
                                <span className="md:hidden text-sm text-gray-700">
                                    Page {page} of {totalPages}
                                </span>
                                <button
                                    onClick={() => changePage(Math.min(totalPages, page + 1))}
                                    disabled={page === totalPages}
                                    className="px-3 py-2 rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                </button>
                            </nav>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
