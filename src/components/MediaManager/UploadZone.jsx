import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { FiUploadCloud } from 'react-icons/fi';

const UploadZone = ({ onUpload, uploading }) => {
  const onDrop = useCallback((acceptedFiles) => {
    acceptedFiles.forEach(file => {
      onUpload(file);
    });
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    },
    maxSize: 10485760, // 10MB
    disabled: uploading,
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-12 text-center transition-all cursor-pointer ${
        isDragActive
          ? 'border-primary bg-blue-50'
          : 'border-gray-300 hover:border-primary hover:bg-gray-50'
      } ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <input {...getInputProps()} />
      
      <FiUploadCloud 
        className={`mx-auto mb-4 ${isDragActive ? 'text-primary' : 'text-gray-400'}`} 
        size={48} 
      />
      
      {uploading ? (
        <div>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Uploading...</p>
        </div>
      ) : isDragActive ? (
        <p className="text-primary font-medium text-lg">Drop files here...</p>
      ) : (
        <div>
          <p className="text-gray-700 font-medium text-lg mb-2">
            Drag & drop files here
          </p>
          <p className="text-gray-500 text-sm mb-4">
            or click to browse
          </p>
          <p className="text-xs text-gray-400">
            Supports: Images (JPG, PNG, GIF), PDF, DOC, DOCX, XLS, XLSX
            <br />
            Max file size: 10MB
          </p>
        </div>
      )}
    </div>
  );
};

export default UploadZone;