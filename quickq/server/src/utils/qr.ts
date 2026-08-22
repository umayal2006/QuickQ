import QRCode from "qrcode";

// Encodes a deep link so scanning with any phone camera opens the browser
// straight into the customer ordering flow, pre-scoped to that counter.
export const buildCounterQrPayload = (counterCode: string): string => {
  const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
  return `${clientUrl}/order/${counterCode}`;
};

export const generateQrDataUrl = async (payload: string): Promise<string> => {
  return QRCode.toDataURL(payload, { margin: 1, width: 320 });
};
