"use client";

import { useState } from "react";
import { BackgroundCheckForm } from "@/components/BackgroundCheckForm";
import { BackgroundCheckResults } from "@/components/BackgroundCheckResults";
import { BackgroundCheckResult } from "@/lib/types";

export default function Home() {
  const [result, setResult] = useState<BackgroundCheckResult | null>(null);

  const handleResult = (backgroundResult: BackgroundCheckResult | null) => {
    setResult(backgroundResult);
  };

  const handleNewCheck = () => {
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        {!result ? (
          <BackgroundCheckForm onResult={handleResult} />
        ) : (
          <div>
            <BackgroundCheckResults result={result} />
            <div className="text-center mt-6">
              <button
                onClick={handleNewCheck}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Start New Background Check
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}