'use client';

import { useState, useRef } from 'react';
import { Upload, X, Loader2, CheckCircle, FileText } from 'lucide-react';

const isDev = process.env.NODE_ENV === 'development';

export default function ResumeImport() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || file.type !== 'application/pdf') {
      setError('Please select a PDF file.');
      return;
    }
    setError(null);
    setSuccess(false);
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload-resume', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  if (!isDev) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors"
      >
        <FileText size={16} />
        Upload resume
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 text-gray-900">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Upload your resume (PDF)</h3>
              <button
                type="button"
                onClick={() => { setOpen(false); setError(null); }}
                className="p-1 text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Upload a PDF. It will replace the current resume file. Visitors can download it using the &quot;Download Resume&quot; button.
            </p>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFile}
              className="hidden"
              id="resume-upload"
            />
            <label
              htmlFor="resume-upload"
              className={`flex items-center justify-center gap-2 w-full py-3 px-4 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
                loading ? 'border-gray-200 bg-gray-50 cursor-wait' : 'border-blue-300 hover:bg-blue-50'
              }`}
            >
              {loading ? (
                <Loader2 size={20} className="animate-spin text-blue-600" />
              ) : (
                <Upload size={20} className="text-blue-600" />
              )}
              <span className="text-sm font-medium text-gray-700">
                {loading ? 'Uploading…' : 'Choose PDF'}
              </span>
            </label>
            {error && (
              <p className="mt-3 text-sm text-red-600">{error}</p>
            )}
            {success && (
              <p className="mt-3 text-sm text-green-600 flex items-center gap-2">
                <CheckCircle size={16} /> Resume uploaded. Anyone can download it from the Download Resume button.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
