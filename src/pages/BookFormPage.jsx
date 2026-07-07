import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { PageHeading } from '../components/PageHeading'
import { TextField, TextareaField, SelectField } from '../components/FormField'
import { Button } from '../components/Button'
import { NotFoundState } from '../components/NotFoundState'
import { GENRES, CONDITIONS, AVAILABILITIES } from '../utils/validators'
import { coverUrl, coverFilenames } from '../utils/assets'
import './BookFormPage.css'

const EMPTY_FIELDS = {
  title: '',
  author: '',
  genre: '',
  condition: '',
  availability: 'Available',
  description: '',
  location: '',
  cover: '',
  coverPreview: '',
}

export function BookFormPage({ mode }) {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const { getBookById, addBook, updateBook, currentUser } = useApp()
  const { addToast } = useToast()

  const existingBook = mode === 'edit' ? getBookById(bookId) : null

  const [fields, setFields] = useState(() =>
    existingBook
      ? {
          title: existingBook.title,
          author: existingBook.author,
          genre: existingBook.genre,
          condition: existingBook.condition,
          availability: existingBook.availability,
          description: existingBook.description,
          location: existingBook.location,
          cover: existingBook.cover || '',
          coverPreview: existingBook.coverPreview || '',
        }
      : { ...EMPTY_FIELDS, location: currentUser.neighborhood }
  )
  const [errors, setErrors] = useState({})

  if (mode === 'edit' && !existingBook) return <NotFoundState />
  if (mode === 'edit' && existingBook.ownerId !== currentUser.id) {
    return <Navigate to={`/books/${bookId}`} replace />
  }

  function updateField(name, value) {
    setFields((prev) => ({ ...prev, [name]: value }))
  }

  function selectSuppliedCover(filename) {
    setFields((prev) => ({ ...prev, cover: filename, coverPreview: '' }))
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setFields((prev) => ({ ...prev, coverPreview: reader.result, cover: '' }))
    }
    reader.readAsDataURL(file)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const result = mode === 'edit' ? updateBook(bookId, fields) : addBook(fields)
    if (!result.ok) {
      setErrors(result.errors)
      return
    }
    setErrors({})
    if (mode === 'edit') {
      addToast('Book details updated.', 'success')
      navigate(`/books/${bookId}`)
    } else {
      addToast('Book added to your collection.', 'success')
      navigate(`/books/${result.book.id}`)
    }
  }

  const activeCoverPreview = fields.coverPreview || coverUrl(fields.cover)

  return (
    <div className="container book-form-page">
      <PageHeading title={mode === 'edit' ? 'Edit book listing' : 'Add a book'} />

      {Object.keys(errors).length > 0 && (
        <p className="form-error-summary">Review the highlighted fields and try again.</p>
      )}

      <form onSubmit={handleSubmit} noValidate className="book-form">
        <div className="book-form__fields">
          <TextField
            label="Title"
            required
            value={fields.title}
            onChange={(event) => updateField('title', event.target.value)}
            error={errors.title}
          />
          <TextField
            label="Author"
            required
            value={fields.author}
            onChange={(event) => updateField('author', event.target.value)}
            error={errors.author}
          />
          <div className="book-form__row">
            <SelectField
              label="Genre"
              required
              value={fields.genre}
              onChange={(event) => updateField('genre', event.target.value)}
              error={errors.genre}
            >
              <option value="">Choose a genre</option>
              {GENRES.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </SelectField>
            <SelectField
              label="Condition"
              required
              value={fields.condition}
              onChange={(event) => updateField('condition', event.target.value)}
              error={errors.condition}
            >
              <option value="">Choose condition</option>
              {CONDITIONS.map((condition) => (
                <option key={condition} value={condition}>
                  {condition}
                </option>
              ))}
            </SelectField>
          </div>
          <div className="book-form__row">
            <SelectField
              label="Availability"
              required
              value={fields.availability}
              onChange={(event) => updateField('availability', event.target.value)}
              error={errors.availability}
            >
              {AVAILABILITIES.map((availability) => (
                <option key={availability} value={availability}>
                  {availability}
                </option>
              ))}
            </SelectField>
            <TextField
              label="Exchange location"
              required
              hint="Neighborhood or area for meeting to exchange."
              value={fields.location}
              onChange={(event) => updateField('location', event.target.value)}
              error={errors.location}
            />
          </div>
          <TextareaField
            label="Description"
            required
            hint="20 to 500 characters."
            value={fields.description}
            onChange={(event) => updateField('description', event.target.value)}
            error={errors.description}
          />
        </div>

        <div className="book-form__cover">
          <p className="field__label">Cover {errors.cover && <span className="field__error">— {errors.cover}</span>}</p>
          <div className="book-form__cover-preview">
            {activeCoverPreview ? (
              <img src={activeCoverPreview} alt="Selected cover preview" />
            ) : (
              <span>No cover selected</span>
            )}
          </div>

          <p className="book-form__cover-label">Choose a supplied cover</p>
          <div className="book-form__cover-grid">
            {coverFilenames.map((filename) => {
              const coverLabel = filename
                .replace(/^cover_\d+_/, '')
                .replace(/\.\w+$/, '')
                .split('_')
                .join(' ')
              return (
              <button
                type="button"
                key={filename}
                className={`book-form__cover-option${fields.cover === filename ? ' book-form__cover-option--selected' : ''}`}
                onClick={() => selectSuppliedCover(filename)}
                aria-pressed={fields.cover === filename}
                aria-label={`Use cover: ${coverLabel}`}
              >
                <img src={coverUrl(filename)} alt="" />
              </button>
              )
            })}
          </div>

          <label className="book-form__cover-label" htmlFor="cover-upload">
            Or upload your own preview
          </label>
          <input id="cover-upload" type="file" accept="image/*" onChange={handleFileChange} />
        </div>

        <div className="book-form__actions">
          <Button type="submit" variant="primary">
            {mode === 'edit' ? 'Save changes' : 'Add book'}
          </Button>
        </div>
      </form>
    </div>
  )
}
