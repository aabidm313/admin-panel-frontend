import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout/Layout';
import UploadZone from '../components/MediaManager/UploadZone';
import FileCard from '../components/MediaManager/FileCard';
import { mediaAPI } from '../services/api';
import toast from 'react-hot-toast';
import { FiGrid, FiList, FiSearch } from 'react-icons/fi';

const MediaManager = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const response = await mediaAPI.getAll();
      setFiles(response.data.data);
    } catch (error) {
      console.error('Error fetching files:', error);
      toast.error('Failed to load files');
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (file) => {
    setUploading(true);
    try {
      const response = await mediaAPI.upload(file);
      setFiles([response.data.data, ...files]);
      toast.success('File uploaded successfully!');
    } catch (error) {
      console.error('Error uploading file:', error);
      toast.error(error.response?.data?.error || 'Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (fileId) => {
    if (!window.confirm('Are you sure you want to delete this file?')) {
      return;
    }

    try {
      await mediaAPI.delete(fileId);
      setFiles(files.filter(f => f.id !== fileId));
      toast.success('File deleted successfully');
    } catch (error) {
      console.error('Error deleting file:', error);
      toast.error('Failed to delete file');
    }
  };

  const filteredFiles = files.filter(file =>
    file.original_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedFiles = filteredFiles.reduce((acc, file) => {
    if (!acc[file.file_type]) {
      acc[file.file_type] = [];
    }
    acc[file.file_type].push(file);
    return acc;
  }, {});

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Media Manager</h1>
            <p className="text-gray-600 mt-1">
              Upload and manage your files
            </p>
          </div>
          
          {/* View toggle */}
          <div className="flex items-center space-x-2 bg-white rounded-lg shadow-sm p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${
                viewMode === 'grid'
                  ? 'bg-primary text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              } transition-colors`}
            >
              <FiGrid size={20} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${
                viewMode === 'list'
                  ? 'bg-primary text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              } transition-colors`}
            >
              <FiList size={20} />
            </button>
          </div>
        </div>

        {/* Upload Zone */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <UploadZone onUpload={handleUpload} uploading={uploading} />
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Files Display */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">
              {searchQuery ? 'No files found' : 'No files uploaded yet'}
            </p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 text-primary hover:text-blue-600 font-medium"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Stats */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">{filteredFiles.length}</p>
                  <p className="text-sm text-gray-600">Total Files</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-600">
                    {groupedFiles.image?.length || 0}
                  </p>
                  <p className="text-sm text-gray-600">Images</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-red-600">
                    {groupedFiles.pdf?.length || 0}
                  </p>
                  <p className="text-sm text-gray-600">PDFs</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">
                    {(groupedFiles.document?.length || 0) + (groupedFiles.spreadsheet?.length || 0)}
                  </p>
                  <p className="text-sm text-gray-600">Documents</p>
                </div>
              </div>
            </div>

            {/* Files Grid */}
            <div className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                : 'space-y-4'
            }>
              {filteredFiles.map((file) => (
                <FileCard
                  key={file.id}
                  file={file}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default MediaManager;