import React from 'react';
import { FiTrash2, FiDownload, FiFile, FiFileText } from 'react-icons/fi';

const FileCard = ({ file, onDelete }) => {
  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getFileIcon = () => {
    switch (file.file_type) {
      case 'pdf':
        return <FiFileText className="text-red-500" size={40} />;
      case 'document':
        return <FiFile className="text-blue-500" size={40} />;
      case 'spreadsheet':
        return <FiFile className="text-green-500" size={40} />;
      default:
        return <FiFile className="text-gray-500" size={40} />;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
      {/* File Preview */}
      <div className="relative aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
        {file.file_type === 'image' ? (
          <img
            src={file.thumbnail_url || file.file_url}
            alt={file.original_name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full">
            {getFileIcon()}
          </div>
        )}
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
            <a
              href={file.file_url}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors"
              title="Download"
            >
              <FiDownload className="text-primary" size={20} />
            </a>
            <button
              onClick={() => onDelete(file.id)}
              className="p-3 bg-white rounded-full hover:bg-red-50 transition-colors"
              title="Delete"
            >
              <FiTrash2 className="text-error" size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* File Info */}
      <div className="p-4">
        <h3 className="font-medium text-gray-900 truncate" title={file.original_name}>
          {file.original_name}
        </h3>
        <div className="mt-2 flex justify-between items-center text-xs text-gray-500">
          <span>{formatFileSize(file.file_size)}</span>
          <span className="capitalize">{file.file_type}</span>
        </div>
        <p className="mt-1 text-xs text-gray-400">
          {formatDate(file.created_at)}
        </p>
      </div>
    </div>
  );
};

export default FileCard;