"use client";

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle, Search, Building, MapPin, Calendar, FileText } from 'lucide-react';
import { verifyGSTIN, formatGSTIN, GSTINVerificationResult } from '@/lib/utils/gstin-verification';

interface GSTINVerificationInputProps {
  value: string;
  onChange: (value: string) => void;
  onVerificationResult?: (result: GSTINVerificationResult) => void;
  error?: string;
  disabled?: boolean;
}

export function GSTINVerificationInput({
  value,
  onChange,
  onVerificationResult,
  error,
  disabled = false
}: GSTINVerificationInputProps) {
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<GSTINVerificationResult | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  // Auto-verify when GSTIN is complete (15 characters)
  useEffect(() => {
    const cleanValue = value.replace(/\s/g, '');
    if (cleanValue.length === 15 && !isVerifying && !verificationResult) {
      handleVerify();
    }
  }, [value]);

  const handleVerify = async () => {
    if (!value.trim()) return;

    setIsVerifying(true);
    setVerificationResult(null);

    try {
      const result = await verifyGSTIN(value);
      setVerificationResult(result);
      onVerificationResult?.(result);
    } catch (error) {
      console.error('Verification error:', error);
      const errorResult: GSTINVerificationResult = {
        success: false,
        error: 'Failed to verify GSTIN. Please try again.'
      };
      setVerificationResult(errorResult);
      onVerificationResult?.(errorResult);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Remove all non-alphanumeric characters (including hyphens and spaces)
    const cleanValue = e.target.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    onChange(cleanValue);
    // Reset verification result when input changes
    if (verificationResult) {
      setVerificationResult(null);
      onVerificationResult?.({ success: false });
    }
  };

  const formatDisplayValue = (val: string) => {
    if (val.length <= 2) return val;
    if (val.length <= 7) return `${val.slice(0, 2)}-${val.slice(2)}`;
    if (val.length <= 11) return `${val.slice(0, 2)}-${val.slice(2, 7)}-${val.slice(7)}`;
    if (val.length <= 13) return `${val.slice(0, 2)}-${val.slice(2, 7)}-${val.slice(7, 11)}-${val.slice(11)}`;
    return `${val.slice(0, 2)}-${val.slice(2, 7)}-${val.slice(7, 11)}-${val.slice(11, 13)}-${val.slice(13)}`;
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Input
            value={value}
            onChange={handleInputChange}
            placeholder="e.g., 29ABCDE1234F1Z5"
            maxLength={20} // Allow for formatting characters
            disabled={disabled}
            className={`pr-10 ${verificationResult?.success ? 'border-green-500' : verificationResult?.error ? 'border-red-500' : ''}`}
          />
          {isVerifying && (
            <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
          )}
          {verificationResult?.success && !isVerifying && (
            <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-green-500" />
          )}
          {verificationResult?.error && !isVerifying && (
            <XCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-red-500" />
          )}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleVerify}
          disabled={!value.trim() || isVerifying || disabled}
          className="shrink-0"
        >
          <Search className="h-4 w-4 mr-1" />
          Verify
        </Button>
      </div>

      {error && (
        <Alert variant="destructive" className="py-2">
          <XCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {verificationResult?.error && !error && (
        <Alert variant="destructive" className="py-2">
          <XCircle className="h-4 w-4" />
          <AlertDescription>{verificationResult.error}</AlertDescription>
        </Alert>
      )}

      {verificationResult?.success && verificationResult.data && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-green-800">GSTIN Verified</span>
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {verificationResult.data.status || 'Active'}
              </Badge>
            </div>

            <div className="space-y-2 text-sm">
              {verificationResult.data.legalName && (
                <div className="flex items-start gap-2">
                  <Building className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <span className="font-medium text-gray-700">Legal Name:</span>
                    <p className="text-gray-600">{verificationResult.data.legalName}</p>
                  </div>
                </div>
              )}

              {verificationResult.data.tradeName && (
                <div className="flex items-start gap-2">
                  <FileText className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <span className="font-medium text-gray-700">Trade Name:</span>
                    <p className="text-gray-600">{verificationResult.data.tradeName}</p>
                  </div>
                </div>
              )}

              {verificationResult.data.address && (
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <span className="font-medium text-gray-700">Address:</span>
                    <p className="text-gray-600">{verificationResult.data.address}</p>
                  </div>
                </div>
              )}

              {verificationResult.data.registrationDate && (
                <div className="flex items-start gap-2">
                  <Calendar className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <span className="font-medium text-gray-700">Registration Date:</span>
                    <p className="text-gray-600">{verificationResult.data.registrationDate}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
} 