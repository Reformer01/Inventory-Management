import { forwardRef, InputHTMLAttributes } from 'react';
import { FieldError } from 'react-hook-form';

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: FieldError;
  tooltip?: string;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, tooltip, type = 'text', className = '', ...props }, ref) => {
    return (
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {tooltip && (
            <span className="ml-1 text-gray-500 hover:text-gray-700 cursor-help" title={tooltip}>
              ⓘ
            </span>
          )}
        </label>
        <input
          ref={ref}
          type={type}
          className={`
            w-full px-3 py-2 border rounded-md shadow-sm
            ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 
                     'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}
            focus:outline-none focus:ring-1
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-600">{error.message}</p>
        )}
      </div>
    );
  }
);

FormField.displayName = 'FormField';

interface FormTextAreaProps {
  label: string;
  error?: FieldError;
  tooltip?: string;
  rows?: number;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  ref?: React.Ref<HTMLTextAreaElement>;
  name?: string;
  className?: string;
}

export const FormTextArea = forwardRef<HTMLTextAreaElement, FormTextAreaProps>(
  ({ label, error, tooltip, className = '', ...props }, ref) => {
    return (
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {tooltip && (
            <span className="ml-1 text-gray-500 hover:text-gray-700 cursor-help" title={tooltip}>
              ⓘ
            </span>
          )}
        </label>
        <textarea
          ref={ref}
          className={`
            w-full px-3 py-2 border rounded-md shadow-sm
            ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 
                     'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}
            focus:outline-none focus:ring-1
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-600">{error.message}</p>
        )}
      </div>
    );
  }
);

FormTextArea.displayName = 'FormTextArea';

interface FormSelectProps extends InputHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: FieldError;
  options: Array<{ value: string; label: string }>;
}

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ label, error, options, className = '', ...props }, ref) => {
    return (
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
        <select
          ref={ref}
          className={`
            w-full px-3 py-2 border rounded-md shadow-sm
            ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 
                     'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}
            focus:outline-none focus:ring-1
            ${className}
          `}
          {...props}
        >
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <p className="mt-1 text-sm text-red-600">{error.message}</p>
        )}
      </div>
    );
  }
);

FormSelect.displayName = 'FormSelect';