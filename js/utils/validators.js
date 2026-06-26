export const validators = {
  required(value) {
    return value && value.trim().length > 0 ? '' : 'Este campo es obligatorio';
  },

  email(value) {
    if (!value) return '';
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(value) ? '' : 'Email inválido';
  },

  password(value) {
    if (!value) return '';
    if (value.length < 6) return 'Mínimo 6 caracteres';
    if (value.length > 128) return 'Máximo 128 caracteres';
    return '';
  },

  username(value) {
    if (!value) return '';
    const re = /^[a-zA-Z0-9_]{3,20}$/;
    return re.test(value) ? '' : '3-20 caracteres, solo letras, números y _';
  },

  price(value) {
    if (!value) return '';
    const num = parseFloat(value);
    return !isNaN(num) && num > 0 ? '' : 'Precio inválido';
  },

  url(value) {
    if (!value) return '';
    try {
      new URL(value);
      return '';
    } catch {
      return 'URL inválida';
    }
  }
};

export function validateForm(formData, rules) {
  const errors = {};
  for (const [field, value] of Object.entries(formData)) {
    if (rules[field]) {
      for (const rule of rules[field]) {
        const error = rule(value);
        if (error) {
          errors[field] = error;
          break;
        }
      }
    }
  }
  return Object.keys(errors).length > 0 ? errors : null;
}
