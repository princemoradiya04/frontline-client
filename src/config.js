export const BACKEND_URL = "https://apifrontline.vercel.app/api/v1"
// export const BACKEND_URL = "http://localhost:8080/api/v1";

export const calculateWarpWeight = (formData) => {
  try {
    if (!formData) {
      throw new Error("Missing required formData properties");
    }

    const warpWeight = formData.warpDetails.reduce((sum, item) => {
      const totalend = Number(item.totalEnds);
      const denear = Number(item.warpDenear);
      const shortage = Number(item.shortage);

      const itemWarpWeight = Number((totalend * denear * shortage) / 9000000);
      return sum + itemWarpWeight;
    }, 0);

    return Number(warpWeight.toFixed(2));
  } catch (error) {
    console.error("Error calculating Gray GSM:", error.message);
    return null;
  }
};

export const calculateWeftWeight = (formData) => {
  try {
    if (!formData) {
      throw new Error("Missing required formData properties");
    }
    const weftWeight = formData.weftDetails.reduce((sum, item) => {
      const denear = Number(item.weftDenear);
      const pik = Number(item.pik);
      const reedSpace = Number(item.reedSpace);
      const shortage = Number(item.shortage);

      const itemWeftWeight = (denear * pik * reedSpace * shortage) / 9000000;
      return sum + itemWeftWeight;
    }, 0);

    return Number(weftWeight.toFixed(2));
  } catch (error) {
    console.error("Error calculating Gray GSM:", error.message);
    return null;
  }
};

export const calculateGrayGSM = (formData) => {
  try {
    if (
      !formData ||
      !formData.warpDetails ||
      !formData.weftDetails ||
      !formData.width
    ) {
      throw new Error("Missing required formData properties");
    }

    const warpWeight = formData.warpDetails.reduce((sum, item) => {
      const totalend = Number(item.totalEnds);
      const denear = Number(item.warpDenear);
      const shortage = Number(item.shortage);

      const itemWarpWeight = Number((totalend * denear * shortage) / 9000000);
      return sum + itemWarpWeight;
    }, 0);

    const weftWeight = formData.weftDetails.reduce((sum, item) => {
      const denear = Number(item.weftDenear);
      const pik = Number(item.pik);
      const reedSpace = Number(item.reedSpace);
      const shortage = Number(item.shortage);

      const itemWeftWeight = (denear * pik * reedSpace * shortage) / 9000000;
      return sum + itemWeftWeight;
    }, 0);

    const grayWeight = (warpWeight + weftWeight) * 0.94;

    const width = Number(formData.width);
    if (isNaN(width) || width <= 0) {
      throw new Error("Invalid width: Must be a positive number");
    }

    const num1 = (grayWeight * 1000) / 100;
    const num2 = width / 39.37;

    const devide = num1 / num2
    const grayGSM = devide;

    return Number(grayGSM.toFixed(2));
  } catch (error) {
    console.error("Error calculating Gray GSM:", error.message);
    return null;
  }
};

export const calculateFinishGSM = (formData) => {
  try {
    const grayGSM = calculateGrayGSM(formData);

    if (grayGSM === null) {
      throw new Error("Failed to calculate Gray GSM");
    }

    const finishGSM = grayGSM * 1.22;

    return Number(finishGSM.toFixed(2));
  } catch (error) {
    console.error("Error calculating Finish GSM:", error.message);
    return null;
  }
};

export const calculateComposition = (
  warpTotalend,
  warpDenear,
  warpShortage,
  weftDenear,
  weftShortage,
  weftpik,
  weftreedSpace,
  type
) => {
  try {
    warpTotalend = Number(warpTotalend);
    warpDenear = Number(warpDenear);
    weftDenear = Number(weftDenear);
    warpShortage = Number(warpShortage);
    weftShortage = Number(weftShortage);
    weftpik = Number(weftpik);
    weftreedSpace = Number(weftreedSpace);

    const itemWarpWeight = (warpTotalend * warpDenear * warpShortage) / 9000000;

    const itemWeftWeight =
      (weftDenear * weftpik * weftreedSpace * weftShortage) / 9000000;

    const totalWeight = itemWarpWeight + itemWeftWeight;

    const weftPercentage = (itemWeftWeight / totalWeight) * 100;
    const warpPercentage = (itemWarpWeight / totalWeight) * 100;

    if (type) {
      return weftPercentage.toFixed(2);
    } else {
      return warpPercentage.toFixed(2);
    }
  } catch (error) {
    console.error("Error calculating composition:", error.message);
    return null;
  }
};

export const calculateWarpCost = (formData, rate) => {
  try {
    if (!formData || !formData.warpDetails || !rate) {
      throw new Error("Missing required formData properties or rate");
    }

    const warpWeight = formData.warpDetails.reduce((sum, item) => {
      const totalend = Number(item.totalEnds);
      const denear = Number(item.warpDenear);
      const shortage = Number(item.shortage);

      const itemWarpWeight = Number((totalend * denear * shortage) / 9000000);
      return sum + itemWarpWeight;
    }, 0);

    const warpCost = (warpWeight * rate) / 100;
    return Number(warpCost.toFixed(2));
  } catch (error) {
    console.error("Error calculating Warp Cost:", error.message);
    return null;
  }
};

export const calculateWeftCost = (formData, rate) => {
  try {
    if (!formData || !formData.weftDetails || !rate) {
      throw new Error("Missing required formData properties or rate");
    }

    const weftWeight = formData.weftDetails.reduce((sum, item) => {
      const denear = Number(item.weftDenear);
      const pik = Number(item.pik);
      const reedSpace = Number(item.reedSpace);
      const shortage = Number(item.shortage);

      const itemWeftWeight = (denear * pik * reedSpace * shortage) / 9000000;
      return sum + itemWeftWeight;
    }, 0);

    const weftCost = (weftWeight * rate) / 100;
    return Number(weftCost.toFixed(2));
  } catch (error) {
    console.error("Error calculating Weft Cost:", error.message);
    return null;
  }
};
