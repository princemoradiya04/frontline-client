import { FaWpforms } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";

const navigation = [
    {
        name: "Form",
        icon: <FaWpforms size={20} />,
        href: "/",
    },
    {
        name: "History",
        icon: <FaHistory size={20} />,
        href: "/history",
    },
];

export const BottomBar = () => {
    const { pathname, search } = useLocation();
    const navigate = useNavigate();

    // Check if the query parameter 'qr' is true
    const isQRTrue = new URLSearchParams(search).get("qr") === "true";

    // Don't render the BottomBar if ?qr=true is in the URL
    if (isQRTrue) {
        return null;
    }

    return (
        <div className={`fixed print:hidden bottom-0 pb-[10px] h-[90px] bg-[#FAF8FF] w-full border-t border-gray-100 z-50`}>
            <div className="flex justify-between items-center h-full lg:max-w-[500px] mx-auto">
                {navigation.map((navigator, index) => (
                    <div className={`w-full`} key={index}>
                        <div
                            onClick={() => navigate(navigator.href)}
                            key={index}
                            className={`select-none transition-all group flex flex-col cursor-pointer justify-center items-center`}
                        >
                            <div
                                className={`${
                                    pathname === navigator.href
                                        ? "bg-[#ABC0FF] w-[65px]"
                                        : "w-0"
                                } flex justify-center items-center px-[20px] py-1 rounded-[20px] transition-all`}
                            >
                                <button>{navigator.icon}</button>
                            </div>
                            <div
                                className={`${
                                    pathname === navigator.href ? "os" : "osv"
                                } font-semibold text-sm mt-1 whitespace-nowrap`}
                            >
                                {navigator.name}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
