// // src/hooks/useFormValidation.ts

// src/hooks/useFormValidation.ts
import { useState } from "react";

type ValidationErrors<T> = Partial<Record<keyof T, string>>;

export const useFormValidation = <T extends Record<string, unknown>>(
  initialValues: T,
  validate: (values: T) => ValidationErrors<T>,
  onSubmit: (values: T) => void
) => {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<ValidationErrors<T>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSubmit(values);
    }
  };

  return {
    values,
    errors,
    handleChange,
    handleSubmit,
  };
};



// import { useState } from "react";

// type FormValues = {
//   [key: string]: string;
// };

// type FormErrors = {
//   [key: string]: string;
// };

// type Validator = (values: FormValues) => FormErrors;

// export const useFormValidation = (
//   initialValues: FormValues,
//   validate: Validator,
//   onSubmit: (values: FormValues) => void
// ) => {
//   const [values, setValues] = useState<FormValues>(initialValues);
//   const [errors, setErrors] = useState<FormErrors>({});

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     setValues(prev => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     const validationErrors = validate(values);
//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length === 0) {
//       onSubmit(values);
//     }
//   };

//   return {
//     values,
//     errors,
//     handleChange,
//     handleSubmit,
//     setValues,
//   };
// };