import React from 'react';
import { FiType, FiHash, FiMail, FiCalendar, FiAlignLeft, FiList, FiCheckSquare, FiCircle } from 'react-icons/fi';

export const fieldTypes = [
  {
    type: 'text',
    label: 'Text Input',
    icon: FiType,
    defaultProps: {
      label: 'Text Field',
      placeholder: 'Enter text...',
      is_required: false,
    }
  },
  {
    type: 'number',
    label: 'Number',
    icon: FiHash,
    defaultProps: {
      label: 'Number Field',
      placeholder: 'Enter number...',
      is_required: false,
    }
  },
  {
    type: 'email',
    label: 'Email',
    icon: FiMail,
    defaultProps: {
      label: 'Email Field',
      placeholder: 'Enter email...',
      is_required: false,
    }
  },
  {
    type: 'date',
    label: 'Date',
    icon: FiCalendar,
    defaultProps: {
      label: 'Date Field',
      placeholder: '',
      is_required: false,
    }
  },
  {
    type: 'textarea',
    label: 'Text Area',
    icon: FiAlignLeft,
    defaultProps: {
      label: 'Text Area',
      placeholder: 'Enter long text...',
      is_required: false,
    }
  },
  {
    type: 'dropdown',
    label: 'Dropdown',
    icon: FiList,
    defaultProps: {
      label: 'Dropdown Field',
      placeholder: 'Select option...',
      is_required: false,
      options: ['Option 1', 'Option 2', 'Option 3']
    }
  },
  {
    type: 'checkbox',
    label: 'Checkbox',
    icon: FiCheckSquare,
    defaultProps: {
      label: 'Checkbox Field',
      is_required: false,
      options: ['Option 1', 'Option 2', 'Option 3']
    }
  },
  {
    type: 'radio',
    label: 'Radio Button',
    icon: FiCircle,
    defaultProps: {
      label: 'Radio Field',
      is_required: false,
      options: ['Option 1', 'Option 2', 'Option 3']
    }
  }
];

export const FieldTypeButton = ({ field, onClick }) => {
  const Icon = field.icon;
  
  return (
    <button
      onClick={() => onClick(field)}
      className="flex flex-col items-center justify-center p-4 bg-white border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-blue-50 transition-all group"
    >
      <Icon className="text-gray-600 group-hover:text-primary mb-2" size={24} />
      <span className="text-xs font-medium text-gray-700 group-hover:text-primary text-center">
        {field.label}
      </span>
    </button>
  );
};