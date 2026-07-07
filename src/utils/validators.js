export const GENRES = ['Fiction', 'Mystery', 'Science', 'History', 'Biography', 'Children']
export const CONDITIONS = ['Like New', 'Very Good', 'Good', 'Fair']
export const AVAILABILITIES = ['Available', 'Reserved', 'Exchanged']

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/

export function validateRegistration({ name, email, password, confirmPassword, neighborhood }, existingUsers) {
  const errors = {}

  if (!name || name.trim().length < 2 || name.trim().length > 60) {
    errors.name = 'Full name must be 2 to 60 characters.'
  }
  if (!email || !EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address.'
  } else if (existingUsers.some((user) => user.email.toLowerCase() === email.trim().toLowerCase())) {
    errors.email = 'This email is already registered.'
  }
  if (!password || !PASSWORD_PATTERN.test(password)) {
    errors.password = 'Password needs 8+ characters with uppercase, lowercase, and a number.'
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.'
  }
  if (!neighborhood || neighborhood.trim().length < 2 || neighborhood.trim().length > 50) {
    errors.neighborhood = 'Neighborhood must be 2 to 50 characters.'
  }

  return errors
}

export function validateLogin({ email, password }) {
  const errors = {}
  if (!email || !email.trim()) errors.email = 'Email is required.'
  if (!password) errors.password = 'Password is required.'
  return errors
}

export function validateProfile({ name, neighborhood, bio, email }, { emailEditable, existingUsers, currentUserId } = {}) {
  const errors = {}
  if (!name || name.trim().length < 2 || name.trim().length > 60) {
    errors.name = 'Full name must be 2 to 60 characters.'
  }
  if (!neighborhood || neighborhood.trim().length < 2 || neighborhood.trim().length > 50) {
    errors.neighborhood = 'Neighborhood must be 2 to 50 characters.'
  }
  if (bio && bio.length > 220) {
    errors.bio = 'Bio may contain up to 220 characters.'
  }
  if (emailEditable) {
    if (!email || !EMAIL_PATTERN.test(email.trim())) {
      errors.email = 'Enter a valid email address.'
    } else if (
      existingUsers.some((user) => user.id !== currentUserId && user.email.toLowerCase() === email.trim().toLowerCase())
    ) {
      errors.email = 'This email is already registered.'
    }
  }
  return errors
}

export function validateBookForm({ title, author, genre, condition, availability, description, location, cover, coverPreview }) {
  const errors = {}
  if (!title || title.trim().length < 1 || title.trim().length > 100) {
    errors.title = 'Title must be 1 to 100 characters.'
  }
  if (!author || author.trim().length < 1 || author.trim().length > 80) {
    errors.author = 'Author must be 1 to 80 characters.'
  }
  if (!genre || !GENRES.includes(genre)) {
    errors.genre = 'Choose a genre.'
  }
  if (!condition || !CONDITIONS.includes(condition)) {
    errors.condition = 'Choose a condition.'
  }
  if (!availability || !AVAILABILITIES.includes(availability)) {
    errors.availability = 'Choose availability.'
  }
  if (!description || description.trim().length < 20 || description.trim().length > 500) {
    errors.description = 'Description must be 20 to 500 characters.'
  }
  if (!location || location.trim().length < 2 || location.trim().length > 50) {
    errors.location = 'Exchange location must be 2 to 50 characters.'
  }
  if (!cover && !coverPreview) {
    errors.cover = 'Choose a cover image.'
  }
  return errors
}

export function validateRequestForm({ message }) {
  const errors = {}
  if (message && message.length > 240) {
    errors.message = 'Message may contain up to 240 characters.'
  }
  return errors
}
