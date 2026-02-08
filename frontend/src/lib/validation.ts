interface ValidationError {
  field: string;
  message: string;
}

interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

/**
 * Validates a resource object based on business rules
 */
export const validateResource = (resource: {
  title?: string;
  description?: string;
  status?: string;
}): ValidationResult => {
  const errors: ValidationError[] = [];

  // Validate title
  if (!resource.title || resource.title.trim().length === 0) {
    errors.push({
      field: 'title',
      message: 'Title is required'
    });
  } else if (resource.title.length > 255) {
    errors.push({
      field: 'title',
      message: 'Title must be 255 characters or less'
    });
  }

  // Validate description length
  if (resource.description && resource.description.length > 1000) {
    errors.push({
      field: 'description',
      message: 'Description must be 1000 characters or less'
    });
  }

  // Validate status
  const validStatuses = ['active', 'pending', 'completed', 'archived'];
  if (resource.status && !validStatuses.includes(resource.status)) {
    errors.push({
      field: 'status',
      message: `Status must be one of: ${validStatuses.join(', ')}`
    });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates a user login credentials
 */
export const validateLogin = (credentials: {
  email?: string;
  password?: string;
}): ValidationResult => {
  const errors: ValidationError[] = [];

  // Validate email
  if (!credentials.email || credentials.email.trim().length === 0) {
    errors.push({
      field: 'email',
      message: 'Email is required'
    });
  } else if (!isValidEmail(credentials.email)) {
    errors.push({
      field: 'email',
      message: 'Please enter a valid email address'
    });
  }

  // Validate password
  if (!credentials.password || credentials.password.length === 0) {
    errors.push({
      field: 'password',
      message: 'Password is required'
    });
  } else if (credentials.password.length < 6) {
    errors.push({
      field: 'password',
      message: 'Password must be at least 6 characters long'
    });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates a user registration
 */
export const validateRegistration = (userData: {
  email?: string;
  password?: string;
  name?: string;
}): ValidationResult => {
  const errors: ValidationError[] = [];

  // Validate name
  if (!userData.name || userData.name.trim().length === 0) {
    errors.push({
      field: 'name',
      message: 'Name is required'
    });
  } else if (userData.name.length > 100) {
    errors.push({
      field: 'name',
      message: 'Name must be 100 characters or less'
    });
  }

  // Validate email
  if (!userData.email || userData.email.trim().length === 0) {
    errors.push({
      field: 'email',
      message: 'Email is required'
    });
  } else if (!isValidEmail(userData.email)) {
    errors.push({
      field: 'email',
      message: 'Please enter a valid email address'
    });
  }

  // Validate password
  if (!userData.password || userData.password.length === 0) {
    errors.push({
      field: 'password',
      message: 'Password is required'
    });
  } else if (userData.password.length < 8) {
    errors.push({
      field: 'password',
      message: 'Password must be at least 8 characters long'
    });
  } else if (!hasStrongPassword(userData.password)) {
    errors.push({
      field: 'password',
      message: 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validates if a string is a valid email format
 */
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates if a password is strong enough
 */
const hasStrongPassword = (password: string): boolean => {
  // At least one uppercase, one lowercase, one number, one special char
  const strongPasswordRegex = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;
  return strongPasswordRegex.test(password);
};

/**
 * Validates general form data
 */
export const validateField = (fieldName: string, value: any, rules: {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  customValidator?: (value: any) => string | null;
}): string | null => {
  // Required check
  if (rules.required && (!value || String(value).trim().length === 0)) {
    return `${fieldName} is required`;
  }

  // Length checks
  if (value && rules.minLength && String(value).length < rules.minLength) {
    return `${fieldName} must be at least ${rules.minLength} characters`;
  }

  if (value && rules.maxLength && String(value).length > rules.maxLength) {
    return `${fieldName} must be no more than ${rules.maxLength} characters`;
  }

  // Pattern check
  if (value && rules.pattern && !rules.pattern.test(String(value))) {
    return `${fieldName} format is invalid`;
  }

  // Custom validator
  if (rules.customValidator) {
    const customError = rules.customValidator(value);
    if (customError) {
      return customError;
    }
  }

  return null;
};