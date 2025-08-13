"use client";

import { useState } from 'react';
import { GSTINVerificationInput } from '@/components/common/gstin-verification-input';
import { GSTINVerificationResult } from '@/lib/utils/gstin-verification';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TestGSTINPage() {
  const [gstinValue, setGstinValue] = useState('');
  const [verificationResult, setVerificationResult] = useState<GSTINVerificationResult | null>(null);

  const handleVerification = (result: GSTINVerificationResult) => {
    setVerificationResult(result);
    console.log('GSTIN Verification Result:', result);
  };

  return (
    <div className="container mx-auto py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>GSTIN Verification Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">GSTIN Number</label>
            <GSTINVerificationInput
              value={gstinValue}
              onChange={setGstinValue}
              onVerificationResult={handleVerification}
            />
          </div>
          
          <div className="mt-4">
            <h3 className="text-lg font-semibold mb-2">Debug Info:</h3>
            <div className="bg-gray-100 p-4 rounded">
              <p><strong>Current Value:</strong> {gstinValue}</p>
              <p><strong>Verification Status:</strong> {verificationResult ? (verificationResult.success ? 'Success' : 'Failed') : 'Not verified'}</p>
              {verificationResult && (
                <pre className="mt-2 text-sm overflow-auto">
                  {JSON.stringify(verificationResult, null, 2)}
                </pre>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 