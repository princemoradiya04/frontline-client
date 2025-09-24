import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { BACKEND_URL, calculateWarpCost, calculateWeftCost, calculateWarpWeight, calculateWeftWeight } from "../config";
import { Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";

const FullDetails = () => {
  const { formId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [warpCost, setWarpCost] = useState();
  const [weftCost, setWeftCost] = useState();

  const handlePrint = () => {
    const printButton = document.querySelector('.print-button');
    if (printButton) {
      printButton.style.display = 'none';
    }

    window.print();

    if (printButton) {
      printButton.style.display = 'flex';
    }
  };

  useEffect(() => {
    if (data?.weftRate) {
      const num = calculateWeftCost(data, data.weftRate);
      setWeftCost(num);
    }
    if (data?.warpRate) {
      const num = calculateWarpCost(data, data.warpRate);
      setWarpCost(num);
    }
  }, [data]);

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/forms/${formId}`)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load data");
        setLoading(false);
      });
  }, [formId]);

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader2 className="animate-spin h-8 w-8 text-blue-900" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex justify-center items-center">
        <div className="bg-red-50 p-4 text-red-700">
          <h3 className="font-medium">Error</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="h-screen flex justify-center items-center">
        <div className="bg-yellow-50 p-4 text-yellow-700">
          <h3 className="font-medium">No Data Found</h3>
          <p>The requested form details could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="lg:max-w-4xl mx-auto lg:p-6 bg-gray-50 print:bg-white print:shadow-none">
      <style>
        {`
          @media print {
            @page {
              margin: 0;
            }
            body {
              margin: 0;
              padding: 0;
            }
            .mx-auto {
              margin: 0 !important;
            }
            .lg\\:p-6, .p-4, .lg\\:p-6, .print\\:p-4 {
              padding: 0.5cm !important;
            }
            .mb-4, .mb-6 {
              margin-bottom: 0.2cm !important;
            }
            .gap-4, .gap-6, .gap-x-6, .gap-y-4 {
              gap: 0.2cm !important;
            }
            .border, .border-2, .border-gray-200, .border-indigo-50 {
              border-width: 1px !important;
            }
            .bg-gray-50, .bg-gray-100, .bg-white {
              background-color: white !important;
            }
            .shadow-sm, .print\\:shadow-none {
              box-shadow: none !important;
            }
            .py-2 {
              padding-top: 0.1cm !important;
              padding-bottom: 0.1cm !important;
            }
            input {
              border: none !important;
              padding: 0 !important;
              background: transparent !important;
            }
            .print\\:hidden {
              display: none !important;
            }
          }
        `}
      </style>
      <div className="bg-white overflow-hidden shadow-sm print:shadow-none">
        <div className="bg-blue-900 text-white p-3 lg:p-6 print:p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-center flex-grow">
            Frontline Group
          </h1>
          <button
            onClick={handlePrint}
            className="print-button bg-black text-white px-4 py-1 flex items-center space-x-1 print:hidden"
          >
            <span>Print</span>
          </button>
        </div>

        <div className="p-4 lg:p-6">
          {/* Header Information */}
          <div className="grid sm:grid-cols-2 gap-6 mb-4 p-4 border-2 border-indigo-50">
            <div>
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-1">ARETICAL NO</h3>
              <p className="text-lg font-medium">{data.areticalNo || "—"}</p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-1">DATE</h3>
              <p className="text-lg font-medium">
                {data.date ? new Date(data.date).toLocaleDateString() : "—"}
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-sm font-bold text-gray-500 uppercase mb-1">NAME</h3>
              <p className="text-lg font-medium">{data.name || "—"}</p>
            </div>
          </div>

          <div className="mb-4">
            <h2 className="text-xl font-bold mb-6 text-center bg-indigo-100 py-2">
              Fabrics Construction
            </h2>

            {/* Warp Details */}
            {data.warpDetails && data.warpDetails.map((warp, index) => (
              <div key={`warp-${index}`} className="bg-white p-4 border border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-blue-900 border-b pb-2">
                    Warp Details {data.warpDetails.length > 1 ? `#${index + 1}` : ""}
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">WARP YARN</h4>
                    <p>{warp.warpYarn || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">WARP YARN COMPANY</h4>
                    <p>{warp.warpYarnCompany || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">DENEAR</h4>
                    <p>{warp.warpDenear || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">REED</h4>
                    <p>{warp.reed || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">TOTAL ENDS (TAR)</h4>
                    <p>{warp.totalEnds || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">WEAVE</h4>
                    <p>{warp.weave || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">BEAM PANNO</h4>
                    <p>{warp.beamPanno || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">WARP YARN RATIO</h4>
                    <p>{warp.warpYarnRatio || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">SHORTAGE</h4>
                    <p>{warp.shortage || "—"}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-100 mb-4">
              <div className="flex flex-col items-start min-w-[150px]">
                <h4 className="text-sm font-bold text-gray-700 mb-1">Warp Weight</h4>
                <p className="text-base text-gray-900">{calculateWarpWeight(data)}</p>
              </div>
              <div className="flex flex-col items-center min-w-[150px]">
                <h4 className="text-sm font-bold text-gray-700 mb-1 w-full text-start">Rate</h4>
                <input
                  type="number"
                  placeholder="123"
                  className="w-full px-3 py-2 border border-gray-300"
                  value={data?.warpRate || ""}
                  onChange={(e) => {
                    const newWarpRate = e.target.value;
                    setData((prevData) => ({
                      ...prevData,
                      warpRate: newWarpRate,
                    }));
                    const num = calculateWarpCost(data, newWarpRate);
                    setWarpCost(num);
                    clearTimeout(window.warpRateDebounce);
                    window.warpRateDebounce = setTimeout(() => {
                      axios
                        .put(`${BACKEND_URL}/edit/${data._id}`, { warpRate: newWarpRate })
                        .then((res) => toast.success("Rate added successfully"))
                        .catch(() => { });
                    }, 700);
                  }}
                />
              </div>
              <div className="flex flex-col items-end min-w-[150px]">
                <h4 className="text-sm font-bold text-gray-700 mb-1">Warp Cost</h4>
                <p className="text-base text-gray-900">{warpCost ? warpCost : "-"}</p>
              </div>
            </div>
            {/* Weft Details */}
            {data.weftDetails && data.weftDetails.map((weft, index) => (
              <div key={`weft-${index}`} className="bg-white p-4 border border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-blue-900 border-b pb-2">
                    Weft Details {data.weftDetails.length > 1 ? `#${index + 1}` : ""}
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">WEFT YARN</h4>
                    <p>{weft.weftYarn || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">WEFT YARN COMPANY</h4>
                    <p>{weft.weftYarnCompany || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">PIK</h4>
                    <p>{weft.pik || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">DENEAR</h4>
                    <p>{weft.weftDenear || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">REED SPACE</h4>
                    <p>{weft.reedSpace || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">WEFT PATTERN</h4>
                    <p>{weft.weftPattern || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">DOBBY PATTERN NO</h4>
                    <p>{weft.dobbyPatternNo || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">WEFT YARN RATIO</h4>
                    <p>{weft.weftYarnRatio || "—"}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-500 mb-1">SHORTAGE</h4>
                    <p>{weft.shortage || "—"}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-100 mb-4">
              <div className="flex flex-col items-start min-w-[150px]">
                <h4 className="text-sm font-bold text-gray-700 mb-1">Weft Weight</h4>
                <p className="text-base text-gray-900">{calculateWeftWeight(data)}</p>
              </div>
              <div className="flex flex-col items-center min-w-[150px]">
                <h4 className="text-sm font-bold text-gray-700 mb-1 w-full text-start">Rate</h4>
                <input
                  type="number"
                  placeholder="123"
                  className="w-full px-3 py-2 border border-gray-300"
                  value={data?.weftRate || ""}
                  onChange={(e) => {
                    const newWeftRate = e.target.value;
                    setData((prevData) => ({
                      ...prevData,
                      weftRate: newWeftRate,
                    }));
                    const num = calculateWeftCost(data, newWeftRate);
                    setWeftCost(num);
                    clearTimeout(window.weftRateDebounce);
                    window.weftRateDebounce = setTimeout(() => {
                      axios
                        .put(`${BACKEND_URL}/edit/${data._id}`, { weftRate: newWeftRate })
                        .then((res) => toast.success("Rate added successfully"))
                        .catch(() => { });
                    }, 700);
                  }}
                />
              </div>
              <div className="flex flex-col items-end min-w-[150px]">
                <h4 className="text-sm font-bold text-gray-700 mb-1">Weft Cost</h4>
                <p className="text-base text-gray-900">{weftCost ? weftCost : "-"}</p>
              </div>
            </div>
          </div>

          {/* Mill Details */}
          <div className="mb-4 bg-white">
            <h2 className="text-xl font-bold mb-6 text-center bg-indigo-100 py-2">
              Mill Details
            </h2>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              <div>
                <h4 className="text-sm font-bold text-gray-500 mb-1">DYING MILL NAME</h4>
                <p>{data.dyingMillName || "—"}</p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-500 mb-1">FABRICS SHORTAGE</h4>
                <p>{data.fabricsShortage || "—"}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-between bg-gray-200 text-black p-4">
          <h1 className="font-semibold">Total Cost</h1>
          <div>{warpCost && weftCost ? (Number(warpCost) + Number(weftCost)).toFixed(2) : "-"}</div>
        </div>
      </div>
    </div>
  );
};

export default FullDetails;