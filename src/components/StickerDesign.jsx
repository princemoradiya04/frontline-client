import { calculateGrayGSM, calculateFinishGSM, calculateComposition } from "../config";
import { useEffect, useState } from "react";

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

export default function StickerDesign({ data }) {
  const [isPrinting, setIsPrinting] = useState(false);

  // Handle print cleanup
  useEffect(() => {
    const handleAfterPrint = () => {
      setIsPrinting(false);
      // Remove iframe after printing to ensure fresh state
      const iframe = document.getElementById('printFrame');
      if (iframe) {
        iframe.remove();
      }
    };

    window.addEventListener('afterprint', handleAfterPrint);

    return () => {
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, []);

  const formData = {
    artNo: data?.areticalNo,
    nylonPercentage: '15',
    viscosePercentage: '85',
    gsmRaw: '120',
    gsmFinish: '135',
    weave: data?.warpDetails?.[0]?.weave,
    date_field: formatDate(data?.createdAt),
    processor: data?.dyingMillName,
    warpDetails: data?.warpDetails,
    weftDetails: data?.weftDetails,
    width: Number(data?.weftDetails?.[0]?.reedSpace) - 1
  };

  const printBarcode = () => {
    setIsPrinting(true);

    // Preload images
    const logoImage = new Image();
    logoImage.src = '/logo.png';
    const barcodeImage = data?.barcode ? new Image() : null;
    if (barcodeImage) {
      barcodeImage.src = data.barcode;
    }

    // Create a new iframe for each print
    const iframe = document.createElement('iframe');
    iframe.style.position = 'absolute';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.style.left = '-9999px';
    iframe.name = 'printFrame';
    iframe.id = 'printFrame';
    document.body.appendChild(iframe);

    const printContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Print Sticker</title>
  <style>
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&display=swap');
    @page {
      size: 9cm 5.2cm;
      margin: 0;
    }
    @media print {
      html, body {
        width: 9cm;
        height: 5.2cm;
        margin: 0;
        padding: 0;
        overflow: hidden;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .sticker {
        width: 9cm;
        height: 5cm;
        margin: 0;
        padding: 0.2cm;
        overflow: hidden;
      }
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      width: 9cm;
      height: 5cm;
      margin: 0;
      padding: 5px;
      font-family: Arial, sans-serif;
      font-size: 8px;
      line-height: 1.1;
      overflow: hidden;
      background-color: white;
    }
    .sticker {
      width: 9cm;
      height: 5cm;
      padding: 0.2cm;
      overflow: hidden;
      border: 1px solid black;
    }
      .font-frontline {
  font-family: 'Cinzel', serif;
  letter-spacing: 0.5px;
  font-weight: 500;
  text-transform: capitalize;
  font-size: 16px;
  color: #2c1e4a; /* adjust based on the logo's deep purple */
}
    .header {
      text-align: center;
      margin-bottom: 0.1cm;
      height: 0.5cm;
      display: flex;
      justify-content: end;
    }
    .header img {
      height: 1cm;
      width: 2.2cm;
      margin-top: -10px;
      margin-right: 0px;
      object-fit: cover;
    }
    .content-box {
      font-size: 11px;
      border-radius: 2px;
      padding: 0.15cm;
      height: 3.4cm;
      display: flex;
      flex-direction: column;
      margin-top: -10px;
      font-weight: 100;
    }
    .info-grid {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .row {
      display: flex;
      align-items: baseline;
    }
    .label {
      width: 1.2cm;
      font-weight: bold;
    }
    .value {
      flex: 1;
      padding-left: 0.05cm;
      min-height: 0.1cm;
    }
    .uppercase {
      text-transform: uppercase;
    }
    .composition-row {
      display: flex;
      flex-direction: row;
    }
    .composition-label {
      width: 1.2cm;
      font-weight: bold;
      margin-bottom: 0.05cm;
    }
    .composition-values {
      display: flex;
      flex: 1;
    }
    .composition-column {
      min-width: 2cm;
      margin-right: 10px;
    }
    .composition-item {
      font-size: 11px;
      line-height: 1.2;
    }
    .weight-section {
      display: flex;
      gap: 0.2cm;
    }
    .weight-item {
      display: flex;
      align-items: center;
      gap: 0.05cm;
    }
    .weight-value {
      min-width: 0.4cm;
      text-align: center;
    }
    .width-section {
      display: flex;
      align-items: center;
      gap: 0.05cm;
    }
    /* New styles for the bottom grid layout */
    .bottom-grid {
      display: flex;
      align-items: end;
      gap: 30px;
      padding-top: 4px;
    }
    .fields-container {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .barcode-container img {
      max-height: 1.8cm;
      max-width: 3.5cm;
      object-fit: contain;
    }
    .barcode-placeholder {
      color: #1e3a8a;
      font-size: 7px;
    }
  </style>
</head>
<body>
  <div class="sticker">
    <div class="header">
    <div class="font-frontline">Frontline</div>
    </div>
    <div class="content-box">
      <div class="info-grid">
        <div class="row">
          <div class="label">Art No:</div>
          <div class="value uppercase">${formData.artNo || ''}</div>
        </div>
        
        <div class="composition-row">
          <div class="composition-label">Comp:</div>
          <div class="composition-values">
            <div class="composition-column">
              ${formData?.warpDetails?.slice(0, 3).map((warpItem, index) => {
      const weftItem = formData?.weftDetails?.[index] || {};
      const warpPercentage = calculateComposition(
        warpItem?.totalEnds,
        warpItem?.warpDenear,
        warpItem?.shortage,
        weftItem?.weftDenear,
        weftItem?.shortage,
        weftItem?.pik,
        weftItem?.reedSpace,
        false
      );
      return `<div class="composition-item"><span class="comptitle">Warp${index + 1}:</span> ${warpPercentage || ''}% ${warpItem?.warpYarn || ''}</div>`;
    }).join('')}
            </div>
            <div class="composition-column">
              ${formData?.weftDetails?.slice(0, 3).map((weftItem, index) => {
      const warpItem = formData?.warpDetails?.[index] || {};
      const weftPercentage = calculateComposition(
        warpItem?.totalEnds,
        warpItem?.warpDenear,
        warpItem?.shortage,
        weftItem?.weftDenear,
        weftItem?.shortage,
        weftItem?.pik,
        weftItem?.reedSpace,
        true
      );
      return `<div class="composition-item">Weft${index + 1}: ${weftPercentage || ''}% ${weftItem?.weftYarn || ''}</div>`;
    }).join('')}
            </div>
          </div>
        </div>

        <div class="row">
          <div class="label">Weight:</div>
          <div class="weight-section">
            <div class="weight-item">
              <span>Gray</span>
              <span class="weight-value">${calculateGrayGSM(formData) || ''}</span>
              <span>GSM</span>
            </div>
            <div class="weight-item">
              <span>Finish</span>
              <span class="weight-value">${calculateFinishGSM(formData) || ''}</span>
              <span>GSM</span>
            </div>
            <div>(+- 5% )</div>
          </div>
        </div>
      </div>
      
      <!-- New bottom grid layout -->
      <div class="bottom-grid">
        <div class="fields-container">
          <div class="row">
            <div class="label">Width:</div>
            <div class="width-section">
              <span>Gray</span>
              <span class="weight-value">${formData.width || ''}</span>
              <span>inch</span>
            </div>
          </div>
          
          <div class="row">
            <div class="label">Const:</div>
            <div class="value">${(formData?.warpDetails?.[0]?.reed || '') + '/' +
      (formData?.weftDetails?.reduce((sum, item) => sum + Number(item?.pik || 0), 0) || '')}</div>
          </div>
          
          <div class="row">
            <div class="label">Weave:</div>
            <div class="value">${formData.weave || ''}</div>
          </div>
          
          <div class="row">
            <div class="label">Date:</div>
            <div class="value">${formData.date_field || ''}</div>
          </div>
          
          <div class="row">
            <div class="label">Proc:</div>
            <div class="value">${formData.processor || ''}</div>
          </div>
        </div>
        
        <div class="barcode-container">
          ${data?.barcode
        ? `<img src="${data.barcode}" alt="QR Code" />`
        : `<p class="barcode-placeholder">Barcode</p>`}
        </div>
      </div>
    </div>
  </div>
  <script>
    // Wait for images to load and content to render
    const images = document.getElementsByTagName('img');
    let loadedImages = 0;
    const totalImages = images.length;
    
    const doPrint = () => {
      window.focus();
      window.print();
      window.parent.dispatchEvent(new Event('afterprint'));
    };
    
    if (totalImages === 0) {
      setTimeout(doPrint, 500);
    } else {
      for (let img of images) {
        if (img.complete) {
          loadedImages++;
          if (loadedImages === totalImages) {
            setTimeout(doPrint, 500);
          }
        } else {
          img.onload = () => {
            loadedImages++;
            if (loadedImages === totalImages) {
              setTimeout(doPrint, 500);
            }
          };
          img.onerror = () => {
            loadedImages++;
            if (loadedImages === totalImages) {
              setTimeout(doPrint, 500);
            }
          };
        }
      }
    }
  </script>
</body>
</html>
`;

    // Write content to iframe
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(printContent);
    iframeDoc.close();
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-6">
      <h1 className="text-xl md:text-2xl font-bold flex justify-center mb-4 md:mb-8 text-center text-blue-900">
        <div className="max-h-[150px] w-auto overflow-hidden flex items-center justify-center">
          <img src="/logo.png" className="h-[150px] w-auto object-contain" alt="Logo" />
        </div>
      </h1>

      <div className="space-y-6 mt-[-50px] md:mt-0 font-thin">
        <div className="border border-blue-900 p-3 md:p-4 rounded-md">
          <div className="space-y-3 md:space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center">
              <div className="font-medium mb-1 sm:mb-0 sm:w-32">ART NO:</div>
              <div className="border-b border-blue-900 px-3 py-1 w-full">
                <span className="block w-full text-sm md:text-base uppercase">{formData.artNo}</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row">
              <div className="font-medium mb-1 sm:mb-0 sm:w-32">Composition:</div>
              <div className="flex flex-wrap gap-1 sm:gap-10 w-full">
                <div>
                  {formData?.warpDetails?.map((warpItem, index) => {
                    const weftItem = formData?.weftDetails?.[index];

                    const warpPercentage = calculateComposition(
                      warpItem?.totalEnds,
                      warpItem?.warpDenear,
                      warpItem?.shortage,
                      weftItem?.weftDenear,
                      weftItem?.shortage,
                      weftItem?.pik,
                      weftItem?.reedSpace,
                      false
                    );

                    return (
                      <div key={index}>
                        Warp {index + 1}: {warpPercentage}% {warpItem?.warpYarn}
                      </div>
                    );
                  })}
                </div>
                <div>
                  {formData?.weftDetails?.map((weftItem, index) => {
                    const warpItem = formData?.warpDetails?.[index];

                    const weftPercentage = calculateComposition(
                      warpItem?.totalEnds,
                      warpItem?.warpDenear,
                      warpItem?.shortage,
                      weftItem?.weftDenear,
                      weftItem?.shortage,
                      weftItem?.pik,
                      weftItem?.reedSpace,
                      true
                    );

                    return (
                      <div key={index}>
                        Weft {index + 1}: {weftPercentage}% {weftItem?.weftYarn}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <div className="font-medium mb-1 sm:mb-0 sm:w-32">Construction:</div>
              <div className="border-b border-gray-400 p-1 w-full">
                <span className="block text-sm md:text-base">
                  {formData?.warpDetails?.[0]?.reed}/
                  {formData?.weftDetails?.reduce((sum, item) => sum + Number(item?.pik || 0), 0)}
                </span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <div className="font-medium mb-1 sm:mb-0 sm:w-32">Weight:</div>
              <div className="flex flex-wrap gap-3 w-full">
                <div className="flex items-center gap-x-3">
                  <div>
                    <span className="mr-1 text-sm md:text-base">Gray</span>
                    <span className="text-sm md:text-base border-b border-gray-400 px-1">{calculateGrayGSM(formData)}</span>
                    <span className="ml-1 text-sm md:text-base">GSM</span>
                  </div>
                  <div>
                    <span className="mr-1 text-sm md:text-base">Finish</span>
                    <span className="text-sm md:text-base border-b border-gray-400 px-1">{calculateFinishGSM(formData)}</span>
                    <span className="ml-1 text-sm md:text-base">GSM</span>
                  </div>
                  <div>
                    (+- 5% )
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <div className="font-medium mb-1 sm:mb-0 sm:w-32">Width:</div>
              <div className="flex items-center w-full">
                <span className="text-sm md:text-base">Gray</span>
                <span className="text-sm md:text-base border-b border-gray-400 px-1">{formData.width}</span>
                <span className="ml-1 text-sm md:text-base">inch</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <div className="font-medium mb-1 sm:mb-0 sm:w-32">Weave:</div>
              <div className="border-b border-gray-400 p-1 w-full">
                <span className="block text-sm md:text-base">{formData.weave}</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <div className="font-medium mb-1 sm:mb-0 sm:w-32">Date:</div>
              <div className="border-b border-gray-400 p-1 w-full">
                <span className="block text-sm md:text-base">{formData.date_field}</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <div className="font-medium mb-1 sm:mb-0 sm:w-32">Processor:</div>
              <div className="border-b border-gray-400 p-1 w-full">
                <span className="block text-sm md:text-base">{formData.processor}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 md:mt-6 mb-2 relative">
            <div className="border border-blue-900 mx-auto w-full sm:w-3/4 h-auto flex items-center justify-center p-2">
              {data?.barcode ? (
                <img
                  src={data.barcode}
                  alt="QR Code"
                  className="max-h-24 md:max-h-32"
                />
              ) : (
                <p className="text-blue-900 text-sm md:text-base">Barcode</p>
              )}
            </div>
            <button
              onClick={printBarcode}
              className="print-button mt-3 bg-black text-white px-4 py-2 rounded mx-auto block"
              disabled={isPrinting}
            >
              {isPrinting ? 'Printing...' : 'Print'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}