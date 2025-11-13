import React, { useState } from 'react';
import Layout from '../components/Layout/Layout';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { fieldTypes, FieldTypeButton } from '../components/FormBuilder/FieldTypes';
import FormField from '../components/FormBuilder/FormField';
import FormPreview from '../components/FormBuilder/FormPreview';
import { formAPI } from '../services/api';
import toast from 'react-hot-toast';
import { FiSave, FiPlus } from 'react-icons/fi';

const FormBuilder = () => {
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const addField = (fieldType) => {
    const newField = {
      id: `field-${Date.now()}`,
      ...fieldType.defaultProps,
      type: fieldType.type,
      order: fields.length,
    };
    setFields([...fields, newField]);
    toast.success(`${fieldType.label} added`);
  };

  const updateField = (index, updatedField) => {
    const newFields = [...fields];
    newFields[index] = updatedField;
    setFields(newFields);
    toast.success('Field updated');
  };

  const deleteField = (index) => {
    const newFields = fields.filter((_, i) => i !== index);
    setFields(newFields);
    toast.success('Field deleted');
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      setFields((items) => {
        const oldIndex = items.findIndex(item => item.id === active.id);
        const newIndex = items.findIndex(item => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleSaveForm = async () => {
    if (!formName.trim()) {
      toast.error('Please enter a form name');
      return;
    }

    if (fields.length === 0) {
      toast.error('Please add at least one field');
      return;
    }

    setLoading(true);

    try {
      // Prepare fields data
      const fieldsData = fields.map((field, index) => ({
        label: field.label,
        type: field.type,
        placeholder: field.placeholder || null,
        is_required: field.is_required || false,
        options: field.options || null,
        order: index,
      }));

      const formData = {
        name: formName,
        description: formDescription,
        is_active: true,
        fields: fieldsData,
      };

      await formAPI.create(formData);
      toast.success('Form created successfully!');
      
      // Reset form
      setFormName('');
      setFormDescription('');
      setFields([]);
    } catch (error) {
      console.error('Error saving form:', error);
      toast.error(error.response?.data?.error || 'Failed to save form');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Form Builder</h1>
            <p className="text-gray-600 mt-1">Create custom forms with drag and drop</p>
          </div>
          <button
            onClick={handleSaveForm}
            disabled={loading || fields.length === 0}
            className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium shadow-lg"
          >
            <FiSave size={20} />
            <span>{loading ? 'Saving...' : 'Save Form'}</span>
          </button>
        </div>

        {/* Form Details */}
        <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Form Name *
            </label>
            <input
              type="text"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="Enter form name..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description (Optional)
            </label>
            <textarea
              value={formDescription}
              onChange={(e) => setFormDescription(e.target.value)}
              placeholder="Enter form description..."
              rows={2}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Field Types */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <FiPlus className="mr-2" />
            Add Field
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {fieldTypes.map((fieldType) => (
              <FieldTypeButton
                key={fieldType.type}
                field={fieldType}
                onClick={addField}
              />
            ))}
          </div>
        </div>

        {/* Form Builder Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Fields List */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Form Fields ({fields.length})
            </h3>
            
            {fields.length === 0 ? (
              <div className="text-center py-12 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
                <p>No fields added yet</p>
                <p className="text-sm mt-2">Click on a field type above to add</p>
              </div>
            ) : (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={fields.map(f => f.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-3">
                    {fields.map((field, index) => (
                      <FormField
                        key={field.id}
                        field={field}
                        index={index}
                        onUpdate={updateField}
                        onDelete={deleteField}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}
          </div>

          {/* Right: Preview */}
          <div>
            <FormPreview fields={fields} formName={formName} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FormBuilder;