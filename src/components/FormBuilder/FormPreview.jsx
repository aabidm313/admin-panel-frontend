import React from 'react';

const FormPreview = ({ fields, formName }) => {
  const renderField = (field, index) => {
    const baseClasses = "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent";

    switch (field.type) {
      case 'text':
      case 'email':
      case 'number':
        return (
          <input
            key={index}
            type={field.type}
            placeholder={field.placeholder}
            required={field.is_required}
            className={baseClasses}
            disabled
          />
        );

      case 'date':
        return (
          <input
            key={index}
            type="date"
            required={field.is_required}
            className={baseClasses}
            disabled
          />
        );

      case 'textarea':
        return (
          <textarea
            key={index}
            placeholder={field.placeholder}
            required={field.is_required}
            rows={4}
            className={baseClasses}
            disabled
          />
        );

      case 'dropdown':
        return (
          <select
            key={index}
            required={field.is_required}
            className={baseClasses}
            disabled
          >
            <option value="">{field.placeholder || 'Select an option'}</option>
            {field.options?.map((option, optIndex) => (
              <option key={optIndex} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <div key={index} className="space-y-2">
            {field.options?.map((option, optIndex) => (
              <label key={optIndex} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                  disabled
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        );

      case 'radio':
        return (
          <div key={index} className="space-y-2">
            {field.options?.map((option, optIndex) => (
              <label key={optIndex} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name={`radio-${index}`}
                  className="w-4 h-4 text-primary border-gray-300 focus:ring-primary"
                  disabled
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg border-2 border-gray-200 p-6 sticky top-24">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Form Preview</h3>
      
      {fields.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>Add fields to see preview</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="mb-6 pb-4 border-b">
            <h2 className="text-2xl font-bold text-gray-900">
              {formName || 'Form Title'}
            </h2>
          </div>

          {fields.map((field, index) => (
            <div key={field.id} className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                {field.label}
                {field.is_required && (
                  <span className="text-error ml-1">*</span>
                )}
              </label>
              {renderField(field, index)}
            </div>
          ))}

          <button
            disabled
            className="w-full mt-6 px-4 py-3 bg-primary text-white rounded-lg font-medium opacity-50 cursor-not-allowed"
          >
            Submit
          </button>
        </div>
      )}
    </div>
  );
};

export default FormPreview;