export interface GSTINVerificationResult {
  success: boolean;
  data?: {
    gstin: string;
    legalName?: string;
    tradeName?: string;
    address?: string;
    state?: string;
    registrationDate?: string;
    businessType?: string;
    status?: string;
  };
  error?: string;
}

const GSTIN_API_KEY = '36f4bd3bacb3ef3063feb3b78352b884';
const GSTIN_API_BASE_URL = 'http://sheet.gstincheck.co.in/check';

export async function verifyGSTIN(gstinNumber: string): Promise<GSTINVerificationResult> {
  try {
    // Clean the GSTIN number (remove spaces and convert to uppercase)
    const cleanGSTIN = gstinNumber.replace(/\s/g, '').toUpperCase();
    
    // Validate GSTIN format before making API call
    const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    if (!gstinRegex.test(cleanGSTIN)) {
      return {
        success: false,
        error: 'Invalid GSTIN format. Please enter a valid 15-character GSTIN.'
      };
    }

    const response = await fetch(`${GSTIN_API_BASE_URL}/${GSTIN_API_KEY}/${cleanGSTIN}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Check if the API returned valid data
    if (data && data.gstin) {
      return {
        success: true,
        data: {
          gstin: data.gstin,
          legalName: data.legal_name || data.legalName,
          tradeName: data.trade_name || data.tradeName,
          address: data.address,
          state: data.state,
          registrationDate: data.registration_date || data.registrationDate,
          businessType: data.business_type || data.businessType,
          status: data.status,
        }
      };
    } else {
      return {
        success: false,
        error: 'GSTIN not found or invalid. Please verify the number and try again.'
      };
    }
  } catch (error) {
    console.error('GSTIN verification error:', error);
    return {
      success: false,
      error: 'Unable to verify GSTIN at the moment. Please try again later.'
    };
  }
}

// Helper function to format GSTIN for display
export function formatGSTIN(gstin: string): string {
  const cleanGSTIN = gstin.replace(/\s/g, '').toUpperCase();
  if (cleanGSTIN.length === 15) {
    return `${cleanGSTIN.slice(0, 2)}-${cleanGSTIN.slice(2, 7)}-${cleanGSTIN.slice(7, 11)}-${cleanGSTIN.slice(11, 13)}-${cleanGSTIN.slice(13)}`;
  }
  return cleanGSTIN;
} 