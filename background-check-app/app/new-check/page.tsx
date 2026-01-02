'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const consentSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  ssn: z.string().regex(/^\d{3}-?\d{2}-?\d{4}$/, 'Invalid SSN format (XXX-XX-XXXX)'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().regex(/^\d{5}(-\d{4})?$/, 'Invalid ZIP code'),
  driversLicense: z.string().optional(),
  dlState: z.string().optional(),
  
  // Consent checkboxes
  fcraConsent: z.boolean().refine(val => val === true, 'You must provide FCRA consent'),
  backgroundCheckConsent: z.boolean().refine(val => val === true, 'You must consent to background check'),
  creditCheckConsent: z.boolean().refine(val => val === true, 'You must consent to credit check'),
  criminalCheckConsent: z.boolean().refine(val => val === true, 'You must consent to criminal history check'),
  
  signature: z.string().min(2, 'Electronic signature is required'),
  signatureDate: z.string().min(1, 'Signature date is required'),
});

type ConsentFormData = z.infer<typeof consentSchema>;

export default function NewCheckPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ConsentFormData>({
    resolver: zodResolver(consentSchema),
    defaultValues: {
      signatureDate: new Date().toISOString().split('T')[0],
    },
  });

  const onSubmit = async (data: ConsentFormData) => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/background-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      const result = await response.json();
      
      if (response.ok) {
        router.push(`/results/${result.checkId}`);
      } else {
        alert('Error submitting background check: ' + result.error);
      }
    } catch (error) {
      alert('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">New Background Check</h1>
            <p className="text-gray-600">Complete the form below to initiate a background screening</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-xl p-8">
            {/* FCRA Disclosure */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-semibold text-blue-900 mb-3">
                FCRA Disclosure & Authorization
              </h2>
              <div className="text-sm text-blue-800 space-y-2">
                <p>
                  <strong>DISCLOSURE REGARDING BACKGROUND INVESTIGATION</strong>
                </p>
                <p>
                  In connection with your application for employment, the Company may obtain a consumer report 
                  and/or investigative consumer report about you from a consumer reporting agency. These reports 
                  may contain information about your character, general reputation, personal characteristics, and 
                  mode of living. The information may be obtained through personal interviews with your neighbors, 
                  friends, associates, or others who may have knowledge about you.
                </p>
                <p>
                  The reports may include, but are not limited to: credit history, criminal history, motor vehicle 
                  records, employment verification, education verification, professional licenses, and other 
                  background information as permitted by law.
                </p>
              </div>
            </div>

            {/* Personal Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    {...register('firstName')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.firstName && (
                    <p className="text-red-600 text-sm mt-1">{errors.firstName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    {...register('lastName')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.lastName && (
                    <p className="text-red-600 text-sm mt-1">{errors.lastName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register('email')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    {...register('phone')}
                    placeholder="(555) 123-4567"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.phone && (
                    <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    {...register('dateOfBirth')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.dateOfBirth && (
                    <p className="text-red-600 text-sm mt-1">{errors.dateOfBirth.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Social Security Number *
                  </label>
                  <input
                    type="text"
                    {...register('ssn')}
                    placeholder="XXX-XX-XXXX"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.ssn && (
                    <p className="text-red-600 text-sm mt-1">{errors.ssn.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Address Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Address Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    {...register('address')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.address && (
                    <p className="text-red-600 text-sm mt-1">{errors.address.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    {...register('city')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.city && (
                    <p className="text-red-600 text-sm mt-1">{errors.city.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State *
                  </label>
                  <input
                    type="text"
                    {...register('state')}
                    placeholder="CA"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.state && (
                    <p className="text-red-600 text-sm mt-1">{errors.state.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    {...register('zipCode')}
                    placeholder="12345"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.zipCode && (
                    <p className="text-red-600 text-sm mt-1">{errors.zipCode.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Driver's License (Optional) */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Driver&apos;s License (Optional)</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    License Number
                  </label>
                  <input
                    type="text"
                    {...register('driversLicense')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    License State
                  </label>
                  <input
                    type="text"
                    {...register('dlState')}
                    placeholder="CA"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Consent Checkboxes */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Authorization & Consent</h3>
              <div className="space-y-3">
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    {...register('fcraConsent')}
                    className="mt-1 mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="text-sm text-gray-700">
                    I acknowledge that I have received and read the FCRA disclosure regarding the background 
                    investigation and understand my rights under the Fair Credit Reporting Act. *
                  </span>
                </label>
                {errors.fcraConsent && (
                  <p className="text-red-600 text-sm ml-7">{errors.fcraConsent.message}</p>
                )}

                <label className="flex items-start">
                  <input
                    type="checkbox"
                    {...register('backgroundCheckConsent')}
                    className="mt-1 mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="text-sm text-gray-700">
                    I authorize the Company to obtain consumer reports and/or investigative consumer reports 
                    about me for employment purposes. *
                  </span>
                </label>
                {errors.backgroundCheckConsent && (
                  <p className="text-red-600 text-sm ml-7">{errors.backgroundCheckConsent.message}</p>
                )}

                <label className="flex items-start">
                  <input
                    type="checkbox"
                    {...register('creditCheckConsent')}
                    className="mt-1 mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="text-sm text-gray-700">
                    I consent to a credit report check to verify my financial history and creditworthiness. *
                  </span>
                </label>
                {errors.creditCheckConsent && (
                  <p className="text-red-600 text-sm ml-7">{errors.creditCheckConsent.message}</p>
                )}

                <label className="flex items-start">
                  <input
                    type="checkbox"
                    {...register('criminalCheckConsent')}
                    className="mt-1 mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="text-sm text-gray-700">
                    I consent to a criminal history background check at the national, state, and county levels. *
                  </span>
                </label>
                {errors.criminalCheckConsent && (
                  <p className="text-red-600 text-sm ml-7">{errors.criminalCheckConsent.message}</p>
                )}
              </div>
            </div>

            {/* Electronic Signature */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Electronic Signature</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name (Type to Sign) *
                  </label>
                  <input
                    type="text"
                    {...register('signature')}
                    placeholder="John Doe"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-serif text-lg"
                  />
                  {errors.signature && (
                    <p className="text-red-600 text-sm mt-1">{errors.signature.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date *
                  </label>
                  <input
                    type="date"
                    {...register('signatureDate')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.signatureDate && (
                    <p className="text-red-600 text-sm mt-1">{errors.signatureDate.message}</p>
                  )}
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                By typing your name above, you are providing an electronic signature that has the same legal 
                effect as a handwritten signature.
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => router.push('/')}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Background Check Request'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
