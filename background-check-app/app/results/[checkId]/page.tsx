'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface BackgroundCheckResult {
  checkId: string;
  status: string;
  submittedDate: string;
  completedDate: string;
  applicant: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    address: string;
  };
  creditReport: {
    creditScore: number;
    status: string;
    accounts: number;
    totalDebt: number;
    paymentHistory: string;
    delinquencies: number;
    bankruptcies: number;
    reportDate: string;
  };
  criminalHistory: {
    status: string;
    records: Array<{
      type: string;
      description: string;
      date: string;
      jurisdiction: string;
      disposition: string;
    }>;
    searchedJurisdictions: string[];
    reportDate: string;
  };
  employmentVerification: {
    status: string;
    previousEmployers: Array<{
      company: string;
      position: string;
      startDate: string;
      endDate: string;
      verified: boolean;
    }>;
    reportDate: string;
  };
  educationVerification: {
    status: string;
    degrees: Array<{
      institution: string;
      degree: string;
      major: string;
      graduationDate: string;
      verified: boolean;
    }>;
    reportDate: string;
  };
}

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const checkId = params.checkId as string;
  const [result, setResult] = useState<BackgroundCheckResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchResults() {
      try {
        const response = await fetch(`/api/background-check?checkId=${checkId}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch results');
        }
        
        const data = await response.json();
        setResult(data);
      } catch (err) {
        setError('Unable to load background check results');
      } finally {
        setLoading(false);
      }
    }
    
    fetchResults();
  }, [checkId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md">
          <div className="text-red-600 text-center mb-4">
            <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-2xl font-bold mb-2">Error</h2>
            <p>{error}</p>
          </div>
          <Link href="/" className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg text-center transition-colors">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'clear':
      case 'verified':
      case 'good':
      case 'excellent':
        return 'text-green-600 bg-green-100';
      case 'fair':
        return 'text-yellow-600 bg-yellow-100';
      case 'poor':
      case 'records found':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-4xl font-bold text-gray-900">Background Check Results</h1>
              <button
                onClick={() => window.print()}
                className="bg-white hover:bg-gray-50 text-gray-700 font-semibold py-2 px-4 rounded-lg border border-gray-300 transition-colors"
              >
                Print Report
              </button>
            </div>
            <p className="text-gray-600">Check ID: {result.checkId}</p>
          </div>

          {/* Status Card */}
          <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  {result.applicant.firstName} {result.applicant.lastName}
                </h2>
                <p className="text-gray-600">{result.applicant.email}</p>
                <p className="text-gray-600">{result.applicant.phone}</p>
              </div>
              <div className="text-right">
                <span className={`inline-block px-4 py-2 rounded-full font-semibold ${getStatusColor(result.status)}`}>
                  {result.status}
                </span>
                <p className="text-sm text-gray-500 mt-2">
                  Completed: {new Date(result.completedDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* Credit Report */}
          <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Credit Report
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Credit Score</p>
                <p className="text-3xl font-bold text-gray-900">{result.creditReport.creditScore}</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-2 ${getStatusColor(result.creditReport.status)}`}>
                  {result.creditReport.status}
                </span>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Total Accounts</p>
                <p className="text-3xl font-bold text-gray-900">{result.creditReport.accounts}</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Total Debt</p>
                <p className="text-3xl font-bold text-gray-900">
                  ${result.creditReport.totalDebt.toLocaleString()}
                </p>
              </div>
            </div>
            <div className="mt-4 grid md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">Payment History</p>
                <p className="font-semibold text-gray-800">{result.creditReport.paymentHistory}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Delinquencies</p>
                <p className="font-semibold text-gray-800">{result.creditReport.delinquencies}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Bankruptcies</p>
                <p className="font-semibold text-gray-800">{result.creditReport.bankruptcies}</p>
              </div>
            </div>
          </div>

          {/* Criminal History */}
          <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <svg className="w-6 h-6 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Criminal History Check
            </h3>
            <div className="mb-4">
              <span className={`inline-block px-4 py-2 rounded-full font-semibold ${getStatusColor(result.criminalHistory.status)}`}>
                {result.criminalHistory.status}
              </span>
            </div>
            
            {result.criminalHistory.records.length > 0 ? (
              <div className="space-y-4">
                {result.criminalHistory.records.map((record, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-800">{record.type}</h4>
                      <span className="text-sm text-gray-500">{new Date(record.date).toLocaleDateString()}</span>
                    </div>
                    <p className="text-gray-700 mb-2">{record.description}</p>
                    <div className="text-sm text-gray-600">
                      <p><strong>Jurisdiction:</strong> {record.jurisdiction}</p>
                      <p><strong>Disposition:</strong> {record.disposition}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800">No criminal records found</p>
              </div>
            )}
            
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">Searched Jurisdictions:</p>
              <div className="flex flex-wrap gap-2">
                {result.criminalHistory.searchedJurisdictions.map((jurisdiction, index) => (
                  <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {jurisdiction}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Employment Verification */}
          <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <svg className="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Employment Verification
            </h3>
            <div className="mb-4">
              <span className={`inline-block px-4 py-2 rounded-full font-semibold ${getStatusColor(result.employmentVerification.status)}`}>
                {result.employmentVerification.status}
              </span>
            </div>
            <div className="space-y-4">
              {result.employmentVerification.previousEmployers.map((employer, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-800">{employer.company}</h4>
                      <p className="text-gray-600">{employer.position}</p>
                    </div>
                    {employer.verified && (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    {new Date(employer.startDate).toLocaleDateString()} - {new Date(employer.endDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education Verification */}
          <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <svg className="w-6 h-6 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Education Verification
            </h3>
            <div className="mb-4">
              <span className={`inline-block px-4 py-2 rounded-full font-semibold ${getStatusColor(result.educationVerification.status)}`}>
                {result.educationVerification.status}
              </span>
            </div>
            <div className="space-y-4">
              {result.educationVerification.degrees.map((degree, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-800">{degree.institution}</h4>
                      <p className="text-gray-600">{degree.degree} in {degree.major}</p>
                    </div>
                    {degree.verified && (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    Graduated: {new Date(degree.graduationDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <Link 
              href="/dashboard" 
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg text-center transition-colors"
            >
              View All Checks
            </Link>
            <Link 
              href="/new-check" 
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg text-center transition-colors"
            >
              New Background Check
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
