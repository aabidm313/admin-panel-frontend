import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import { FiFileText, FiImage, FiBell, FiArrowRight } from 'react-icons/fi';
import { formAPI, mediaAPI } from '../services/api';
import useNotificationStore from '../store/notificationStore';

const Dashboard = () => {
  const [stats, setStats] = useState({
    forms: 0,
    files: 0,
  });
  const [recentForms, setRecentForms] = useState([]);
  const [recentFiles, setRecentFiles] = useState([]);
  const { unreadCount } = useNotificationStore();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch forms
      const formsResponse = await formAPI.getAll();
      const forms = formsResponse.data.data;
      setStats(prev => ({ ...prev, forms: forms.length }));
      setRecentForms(forms.slice(0, 5));

      // Fetch files
      const filesResponse = await mediaAPI.getAll();
      const files = filesResponse.data.data;
      setStats(prev => ({ ...prev, files: files.length }));
      setRecentFiles(files.slice(0, 6));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const StatCard = ({ icon: Icon, title, value, color, link }) => (
    <Link
      to={link}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
        </div>
        <div className={`p-4 rounded-full ${color.replace('text', 'bg').replace('600', '100')}`}>
          <Icon className={color} size={32} />
        </div>
      </div>
    </Link>
  );

  return (
    <Layout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-primary to-purple-600 rounded-lg shadow-xl p-8 text-white">
          <h1 className="text-4xl font-bold mb-2">Welcome to Admin Panel! 👋</h1>
          <p className="text-blue-100 text-lg">
            Manage your forms, files, and notifications all in one place
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            icon={FiFileText}
            title="Total Forms"
            value={stats.forms}
            color="text-primary"
            link="/forms"
          />
          <StatCard
            icon={FiImage}
            title="Total Files"
            value={stats.files}
            color="text-green-600"
            link="/media"
          />
          <StatCard
            icon={FiBell}
            title="Unread Notifications"
            value={unreadCount}
            color="text-orange-600"
            link="/notifications"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to="/forms"
              className="flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <FiFileText className="text-primary" size={24} />
                <span className="font-medium text-gray-900">Create New Form</span>
              </div>
              <FiArrowRight className="text-primary group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/media"
              className="flex items-center justify-between p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <FiImage className="text-green-600" size={24} />
                <span className="font-medium text-gray-900">Upload Files</span>
              </div>
              <FiArrowRight className="text-green-600 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/notifications"
              className="flex items-center justify-between p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <FiBell className="text-orange-600" size={24} />
                <span className="font-medium text-gray-900">View Notifications</span>
              </div>
              <FiArrowRight className="text-orange-600 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Forms */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">Recent Forms</h2>
              <Link to="/forms" className="text-primary hover:text-blue-600 text-sm font-medium">
                View All
              </Link>
            </div>
            {recentForms.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No forms created yet</p>
            ) : (
              <div className="space-y-3">
                {recentForms.map((form) => (
                  <div
                    key={form.id}
                    className="p-3 border border-gray-200 rounded-lg hover:border-primary transition-colors"
                  >
                    <h3 className="font-medium text-gray-900">{form.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {form.fields.length} fields • {form.is_active ? 'Active' : 'Inactive'}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Files */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">Recent Files</h2>
              <Link to="/media" className="text-primary hover:text-blue-600 text-sm font-medium">
                View All
              </Link>
            </div>
            {recentFiles.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No files uploaded yet</p>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {recentFiles.map((file) => (
                  <div
                    key={file.id}
                    className="aspect-square rounded-lg overflow-hidden border-2 border-gray-200 hover:border-primary transition-colors"
                  >
                    {file.file_type === 'image' ? (
                      <img
                        src={file.thumbnail_url || file.file_url}
                        alt={file.original_name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                        <FiFileText className="text-gray-400" size={32} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;