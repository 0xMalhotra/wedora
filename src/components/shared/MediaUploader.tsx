"use client";

import { useState, useRef } from "react";
import { Upload, X, File, Image as ImageIcon, Loader2 } from "lucide-react";
import { MAX_FILE_SIZE, ACCEPTED_IMAGE_TYPES } from "@/lib/constants";

interface MediaUploaderProps {
  label: string;
  onUploadSuccess: (url: string) => void;
  accept?: string;
  maxSize?: number;
}

export default function MediaUploader({ 
  label, 
  onUploadSuccess, 
  accept = ACCEPTED_IMAGE_TYPES.join(","), 
  maxSize = MAX_FILE_SIZE 
}: MediaUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const validateFile = (file: File) => {
    if (file.size > maxSize) {
      setError(`File is too large. Max size is ${Math.round(maxSize / (1024 * 1024))}MB.`);
      return false;
    }
    
    // Basic type validation based on accept string (e.g. "image/jpeg,image/png")
    const acceptedTypes = accept.split(",").map(t => t.trim());
    const fileType = file.type;
    
    if (acceptedTypes.length > 0 && !acceptedTypes.includes(fileType) && accept !== "*") {
      // Very basic check, could be improved with wildcard handling
      setError(`Invalid file type. Accepted: ${acceptedTypes.map(t => t.split("/")[1]).join(", ")}`);
      return false;
    }
    
    setError(null);
    return true;
  };

  const processFile = async (selectedFile: File) => {
    if (!validateFile(selectedFile)) return;
    
    setFile(selectedFile);
    
    // Create preview for images
    if (selectedFile.type.startsWith("image/")) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
    }
    
    await uploadFile(selectedFile);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await processFile(e.target.files[0]);
    }
  };

  const uploadFile = async (fileToUpload: File) => {
    setIsUploading(true);
    
    const formData = new FormData();
    formData.append("file", fileToUpload);
    
    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      
      const data = await response.json();
      
      if (data.success && data.url) {
        onUploadSuccess(data.url);
      } else {
        setError(data.error || "Upload failed");
        setFile(null);
        setPreviewUrl(null);
      }
    } catch (err) {
      console.error("Upload error:", err);
      setError("An error occurred during upload");
      setFile(null);
      setPreviewUrl(null);
    } finally {
      setIsUploading(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setPreviewUrl(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="w-full">
      <label className="block text-xs font-semibold text-charcoal mb-1.5 tracking-wide uppercase">
        {label}
      </label>
      
      {file ? (
        <div className="border border-gold/20 rounded-xl p-4 bg-warm-white flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            {previewUrl ? (
              <div className="w-10 h-10 rounded bg-gray-100 flex-shrink-0 overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="w-10 h-10 rounded bg-gold/10 flex-shrink-0 flex items-center justify-center">
                <File className="w-5 h-5 text-gold" />
              </div>
            )}
            
            <div className="min-w-0">
              <p className="text-sm font-medium text-charcoal truncate">{file.name}</p>
              <p className="text-xs text-warm-gray">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {isUploading ? (
              <Loader2 className="w-5 h-5 text-gold animate-spin" />
            ) : (
              <button 
                onClick={clearFile}
                type="button"
                className="p-1.5 rounded-md hover:bg-red-50 text-warm-gray hover:text-red-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer
            ${isDragging ? "border-gold bg-gold/5" : "border-gold/20 bg-cream/30 hover:border-gold/40 hover:bg-cream/50"}
            ${error ? "border-red-300 bg-red-50" : ""}
          `}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileInput}
            accept={accept}
            className="hidden"
          />
          
          <Upload className={`w-6 h-6 mx-auto mb-2 ${error ? "text-red-400" : "text-gold/40"}`} />
          <p className="text-xs text-charcoal font-medium">Click to upload or drag and drop</p>
          <p className="text-[10px] text-warm-gray mt-1">
            {accept.split(",").map(t => t.split("/")[1]).join(", ").toUpperCase()} (max {(maxSize / 1024 / 1024).toFixed(0)}MB)
          </p>
        </div>
      )}
      
      {error && (
        <p className="text-xs text-red-500 mt-2">{error}</p>
      )}
    </div>
  );
}
