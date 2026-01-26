'use client';

import { useState, useEffect } from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';

export default function VendorVerifyPage() {
  const [status, setStatus] = useState<'PENDING' | 'VERIFIED' | 'REJECTED' | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    businessType: '',
    gstNumber: '',
    address: '',
    documents: [] as File[],
  });

  useEffect(() => {
    loadStatus();
  }, []);

  const loadStatus = async () => {
    try {
      const response = await fetch('/api/vendor/verify');
      const data = await response.json();
      if (response.ok) {
        setStatus(data.status);
      }
    } catch (error) {
      console.error('Error loading vendor status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // In production, upload documents to cloud storage
      const documents = formData.documents.map((file) => ({
        name: file.name,
        type: file.type,
        // In production, upload and get URL
        url: URL.createObjectURL(file),
      }));

      const response = await fetch('/api/vendor/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          documents,
          businessDetails: {
            name: formData.businessName,
            type: formData.businessType,
            gstNumber: formData.gstNumber,
            address: formData.address,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit verification');
      }

      setStatus('PENDING');
      alert('Verification request submitted successfully!');
    } catch (error: any) {
      alert(error.message || 'Failed to submit verification');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <Container className="py-12">
        <div className="text-center">Loading...</div>
      </Container>
    );
  }

  if (status === 'VERIFIED') {
    return (
      <Container className="py-12">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold text-primary-600 mb-4">
            Vendor Verified!
          </h1>
          <p className="text-foreground/70">
            Your vendor account has been verified. You can now access all vendor features.
          </p>
        </div>
      </Container>
    );
  }

  if (status === 'PENDING') {
    return (
      <Container className="py-12">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-4">⏳</div>
          <h1 className="text-3xl font-bold text-primary-600 mb-4">
            Verification Pending
          </h1>
          <p className="text-foreground/70">
            Your vendor verification request is under review. We'll notify you once it's processed.
          </p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-primary-600 mb-8">
          Become a Verified Vendor
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Business Name</label>
            <input
              type="text"
              value={formData.businessName}
              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
              required
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Business Type</label>
            <select
              value={formData.businessType}
              onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
              required
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="">Select business type</option>
              <option value="wholesaler">Wholesaler</option>
              <option value="retailer">Retailer</option>
              <option value="farmer">Farmer</option>
              <option value="trader">Trader</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">GST Number (Optional)</label>
            <input
              type="text"
              value={formData.gstNumber}
              onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Business Address</label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
              rows={4}
              className="w-full px-4 py-3 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Verification Documents</label>
            <input
              type="file"
              multiple
              onChange={(e) =>
                setFormData({
                  ...formData,
                  documents: Array.from(e.target.files || []),
                })
              }
              accept=".pdf,.jpg,.jpeg,.png"
              className="w-full px-4 py-3 border rounded-lg"
            />
            <p className="text-sm text-foreground/60 mt-2">
              Upload business license, ID proof, or other verification documents
            </p>
          </div>

          <Button type="submit" isLoading={isSubmitting} className="w-full">
            Submit for Verification
          </Button>
        </form>
      </div>
    </Container>
  );
}
