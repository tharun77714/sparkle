# GSTIN Verification Feature

This document describes the GSTIN (Goods and Services Tax Identification Number) verification feature implemented in the business signup process.

## Overview

The GSTIN verification feature allows businesses to validate their GSTIN during the registration process using the free API from [gstincheck.co.in](https://gstincheck.co.in/).

## Features

- **Real-time Verification**: Automatically verifies GSTIN when 15 characters are entered
- **Format Validation**: Validates GSTIN format before making API calls
- **Business Details Display**: Shows verified business information including:
  - Legal Name
  - Trade Name
  - Address
  - Registration Date
  - Business Status
- **Auto-fill Business Name**: Automatically fills the business name field with verified legal name
- **Visual Feedback**: Green/red borders and icons to indicate verification status
- **Error Handling**: Comprehensive error handling for API failures and invalid inputs

## Implementation Details

### Files Created/Modified

1. **`src/lib/utils/gstin-verification.ts`** - Core verification logic
2. **`src/components/common/gstin-verification-input.tsx`** - Reusable verification component
3. **`src/app/auth/business/signup/page.tsx`** - Updated business signup form
4. **`src/app/test-gstin/page.tsx`** - Test page for verification functionality

### API Integration

- **API Endpoint**: `http://sheet.gstincheck.co.in/check/{api_key}/{gstin_number}`
- **API Key**: `36f4bd3bacb3ef3063feb3b78352b884` (Free tier)
- **Method**: GET
- **Response**: JSON with business details

### GSTIN Format Validation

The system validates GSTIN format using regex: `/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/`

Format breakdown:
- 2 digits (State code)
- 5 letters (PAN)
- 4 digits (Entity number)
- 1 letter (Entity type)
- 1 letter or digit (Check sum)
- 1 letter (Fixed 'Z')
- 1 letter or digit (Check sum)

## Usage

### In Business Signup Form

The GSTIN verification is automatically integrated into the business signup form. Users must:

1. Enter their 15-character GSTIN
2. Wait for automatic verification (or click "Verify" button)
3. Review the displayed business details
4. Complete the registration only after successful verification

### Component Usage

```tsx
import { GSTINVerificationInput } from '@/components/common/gstin-verification-input';

<GSTINVerificationInput
  value={gstinValue}
  onChange={setGstinValue}
  onVerificationResult={handleVerification}
  error={formErrors.gstNumber}
  disabled={isLoading}
/>
```

## API Response Structure

```typescript
interface GSTINVerificationResult {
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
```

## Error Handling

The system handles various error scenarios:

1. **Invalid Format**: Shows error for malformed GSTIN
2. **API Errors**: Handles network failures and API errors
3. **Not Found**: Shows error when GSTIN is not found in database
4. **Rate Limiting**: Handles API rate limiting gracefully

## Testing

Visit `/test-gstin` to test the verification functionality with debug information.

## Security Considerations

- API key is embedded in the client-side code (acceptable for free public API)
- No sensitive data is stored locally
- All API calls are made over HTTPS
- Input sanitization prevents injection attacks

## Future Enhancements

1. **Caching**: Implement caching for verified GSTINs
2. **Bulk Verification**: Support for verifying multiple GSTINs
3. **Offline Validation**: Basic format validation without API calls
4. **Enhanced UI**: More detailed business information display
5. **Export Functionality**: Export verification results

## Dependencies

- React Hook Form for form management
- Lucide React for icons
- Tailwind CSS for styling
- Next.js for the application framework

## Support

For API-related issues, contact: gstvalidator@gmail.com

For implementation questions, refer to the code comments and this documentation. 