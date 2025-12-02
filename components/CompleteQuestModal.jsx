'use client'

import { useState, useRef } from 'react'
import { Upload, X, Loader2, CheckCircle } from 'lucide-react'
import { uploadQuestProof, completeQuest } from '@/lib/api'

export default function CompleteQuestModal({ quest, isOpen, onClose, onComplete }) {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const fileInputRef = useRef(null)

  if (!isOpen) return null

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
        setError('File size must be less than 5MB')
        return
      }
      setFile(selectedFile)
      setPreview(URL.createObjectURL(selectedFile))
      setError(null)
    }
  }

  const handleSubmit = async () => {
    if (!file) {
      setError('Please upload a proof of completion')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // 1. Upload proof
      const { data: uploadData, error: uploadError } = await uploadQuestProof(quest.id, file)
      if (uploadError) throw new Error(uploadError)

      // 2. Complete quest
      const { error: completeError } = await completeQuest(quest.id, uploadData.path)
      if (completeError) throw new Error(completeError)

      onComplete()
      onClose()
    } catch (err) {
      console.error(err)
      setError(err.message || 'Failed to submit proof')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-xl shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 sticky top-0 bg-slate-900 z-10">
          <h3 className="text-lg font-semibold text-white">Complete Quest</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div>
            <h4 className="text-slate-300 font-medium mb-1">{quest.title}</h4>
            <p className="text-sm text-slate-500">Upload a photo or document to prove you completed this quest.</p>
          </div>

          {/* Upload Area */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className={`
              relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
              ${preview ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'}
            `}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*,.pdf"
              className="hidden"
            />

            {preview ? (
              <div className="relative h-48 w-full">
                <img src={preview} alt="Proof preview" className="w-full h-full object-contain rounded" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity">
                  <span className="text-white font-medium">Click to change</span>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="mx-auto w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                  <Upload size={24} />
                </div>
                <div className="text-sm text-slate-400">
                  <span className="text-emerald-400 font-medium">Click to upload</span> or drag and drop
                </div>
                <p className="text-xs text-slate-500">PNG, JPG, PDF up to 5MB</p>
              </div>
            )}
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading || !file}
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle size={16} />
                  Submit Proof
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
