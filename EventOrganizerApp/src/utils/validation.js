export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    return 'Email is required';
  }
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  return null;
};

export const validatePassword = (password) => {
  if (!password) {
    return 'Password is required';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters long';
  }
  return null;
};

export const validateEventTitle = (title) => {
  if (!title || title.trim() === '') {
    return 'Event title is required';
  }
  if (title.length < 3) {
    return 'Event title must be at least 3 characters long';
  }
  return null;
};

export const validateEventDescription = (description) => {
  if (!description || description.trim() === '') {
    return 'Event description is required';
  }
  if (description.length < 10) {
    return 'Event description must be at least 10 characters long';
  }
  return null;
};

export const validateEventDate = (date) => {
  if (!date) {
    return 'Event date is required';
  }
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (selectedDate < today) {
    return 'Event date cannot be in the past';
  }
  return null;
};

export const validateEventTime = (time) => {
  if (!time) {
    return 'Event time is required';
  }
  return null;
};

export const validateEventLocation = (location) => {
  if (!location || location.trim() === '') {
    return 'Event location is required';
  }
  return null;
};

export const validateEventPrice = (price) => {
  if (price === undefined || price === null || price === '') {
    return 'Event price is required';
  }
  const numPrice = parseFloat(price);
  if (isNaN(numPrice) || numPrice < 0) {
    return 'Event price must be a valid positive number';
  }
  return null;
}; 