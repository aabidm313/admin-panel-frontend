import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FiMenu, FiEdit2, FiTrash2, FiSave, FiX } from 'react-icons/fi';

const FormField = ({ field, index, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedField, setEditedField] = useState(field);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleSave = () => {
    onUpdate(index, editedField);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedField(field);
    setIsEditing(false);
  };

  const handleOptionChange = (optIndex, value) => {
    const newOptions = [...(editedField.options || [])];
    newOptions[optIndex] = value;
    setEditedField({ ...editedField, options: newOptions });
  };

  const addOption = () => {
    const newOptions = [...(editedField.options || []), `Option ${(editedField.options?.length || 0) + 1}`];
    setEditedField({ ...editedField, options: newOptions });
  };

  const removeOption = (optIndex) => {
    const newOptions = editedField.options.filter((_, i) => i !== optIndex);
    setEditedField({ ...editedField, options: newOptions });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white border-2 border-gray-200 rounded-lg p-4 mb-3 hover:border-primary transition-colors"
    >
      <div className="flex items-start justify-between">
        {/* Drag Handle */}
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 hover:bg-gray-100 rounded"
        >
          <FiMenu className="text-gray-400" size={20} />
        </div>

        {/* Field Content */}
        <div className="flex-1 mx-4">
          {isEditing ? (
            <div className="space-y-3">
              {/* Label */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Label
                </label>
                <input
                  type="text"
                  value={editedField.label}
                  onChange={(e) => setEditedField({ ...editedField, label: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Placeholder */}
              {['text', 'number', 'email', 'textarea', 'dropdown'].includes(editedField.type) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Placeholder
                  </label>
                  <input
                    type="text"
                    value={editedField.placeholder || ''}
                    onChange={(e) => setEditedField({ ...editedField, placeholder: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              )}

              {/* Options for dropdown, checkbox, radio */}
              {['dropdown', 'checkbox', 'radio'].includes(editedField.type) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Options
                  </label>
                  <div className="space-y-2">
                    {(editedField.options || []).map((option, optIndex) => (
                      <div key={optIndex} className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={option}
                          onChange={(e) => handleOptionChange(optIndex, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                        <button
                          onClick={() => removeOption(optIndex)}
                          className="p-2 text-error hover:bg-red-50 rounded-lg"
                        >
                          <FiX size={18} />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={addOption}
                      className="text-sm text-primary hover:text-blue-600 font-medium"
                    >
                      + Add Option
                    </button>
                  </div>
                </div>
              )}

              {/* Required checkbox */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={editedField.is_required}
                  onChange={(e) => setEditedField({ ...editedField, is_required: e.target.checked })}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label className="ml-2 text-sm text-gray-700">
                  Required field
                </label>
              </div>

              {/* Save/Cancel buttons */}
              <div className="flex space-x-2 pt-2">
                <button
                  onClick={handleSave}
                  className="flex items-center space-x-1 px-3 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                >
                  <FiSave size={16} />
                  <span>Save</span>
                </button>
                <button
                  onClick={handleCancel}
                  className="flex items-center space-x-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                >
                  <FiX size={16} />
                  <span>Cancel</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="font-medium text-gray-900">{field.label}</h4>
                {field.is_required && (
                  <span className="text-error text-sm">*</span>
                )}
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Type: <span className="font-medium">{field.type}</span>
                {field.placeholder && ` • Placeholder: "${field.placeholder}"`}
              </p>
              {field.options && field.options.length > 0 && (
                <p className="text-xs text-gray-500 mt-1">
                  Options: {field.options.join(', ')}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        {!isEditing && (
          <div className="flex space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-primary hover:bg-blue-50 rounded-lg transition-colors"
            >
              <FiEdit2 size={18} />
            </button>
            <button
              onClick={() => onDelete(index)}
              className="p-2 text-error hover:bg-red-50 rounded-lg transition-colors"
            >
              <FiTrash2 size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FormField;