import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { STORAGE_KEYS, readJSON, writeJSON } from '../utils/storage'
import { ensureSeeded, resetDemoData as resetSeedData } from '../utils/seed'
import { createSessionToken, decodeSessionToken, isTokenExpired } from '../utils/jwt'
import { generateId } from '../utils/id'
import { today } from '../utils/dates'
import { validateRegistration, validateProfile, validateBookForm } from '../utils/validators'
import { useToast } from './ToastContext'

const AppContext = createContext(null)

const ACTIVE_REQUEST_STATUSES = ['Pending', 'Accepted']
const CLOSED_REQUEST_STATUSES = ['Rejected', 'Cancelled', 'Completed']

function loadInitialState() {
  ensureSeeded()
  return {
    users: readJSON(STORAGE_KEYS.users, []),
    books: readJSON(STORAGE_KEYS.books, []),
    requests: readJSON(STORAGE_KEYS.requests, []),
    activity: readJSON(STORAGE_KEYS.activity, []),
  }
}

export function AppProvider({ children }) {
  const { addToast } = useToast()
  const [{ users, books, requests, activity }, setData] = useState(loadInitialState)
  const [sessionUserId, setSessionUserId] = useState(null)
  const [authReady, setAuthReady] = useState(false)

  const restoreSession = useCallback(() => {
    const token = readJSON(STORAGE_KEYS.token, null)
    if (!token) {
      setSessionUserId(null)
      return
    }
    const payload = decodeSessionToken(token)
    if (!payload || isTokenExpired(payload)) {
      localStorage.removeItem(STORAGE_KEYS.token)
      setSessionUserId((prev) => {
        if (prev) window.setTimeout(() => addToast('Your session has expired. Please sign in again.', 'error'), 0)
        return null
      })
      return
    }
    setSessionUserId(payload.sub)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    restoreSession()
    setAuthReady(true)
    const interval = window.setInterval(restoreSession, 15000)
    return () => window.clearInterval(interval)
  }, [restoreSession])

  useEffect(() => {
    writeJSON(STORAGE_KEYS.users, users)
  }, [users])
  useEffect(() => {
    writeJSON(STORAGE_KEYS.books, books)
  }, [books])
  useEffect(() => {
    writeJSON(STORAGE_KEYS.requests, requests)
  }, [requests])
  useEffect(() => {
    writeJSON(STORAGE_KEYS.activity, activity)
  }, [activity])

  const currentUser = useMemo(
    () => users.find((user) => user.id === sessionUserId) || null,
    [users, sessionUserId]
  )

  const startSession = useCallback((user) => {
    const token = createSessionToken(user)
    writeJSON(STORAGE_KEYS.token, token)
    setSessionUserId(user.id)
  }, [])

  const login = useCallback(
    ({ email, password }) => {
      const match = users.find((user) => user.email.toLowerCase() === (email || '').trim().toLowerCase())
      if (!match || match.password !== password) {
        return { ok: false, error: 'Email or password is incorrect.' }
      }
      startSession(match)
      return { ok: true }
    },
    [users, startSession]
  )

  const register = useCallback(
    (fields) => {
      const errors = validateRegistration(fields, users)
      if (Object.keys(errors).length > 0) return { ok: false, errors }

      const newUser = {
        id: generateId('u'),
        name: fields.name.trim(),
        email: fields.email.trim(),
        password: fields.password,
        neighborhood: fields.neighborhood.trim(),
        bio: '',
        avatar: null,
        isLocal: true,
      }
      setData((prev) => ({ ...prev, users: [...prev.users, newUser] }))
      startSession(newUser)
      return { ok: true }
    },
    [users, startSession]
  )

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.token)
    setSessionUserId(null)
  }, [])

  const updateProfile = useCallback(
    (fields) => {
      if (!currentUser) return { ok: false, errors: {} }
      const emailEditable = Boolean(currentUser.isLocal)
      const errors = validateProfile(fields, { emailEditable, existingUsers: users, currentUserId: currentUser.id })
      if (Object.keys(errors).length > 0) return { ok: false, errors }

      setData((prev) => ({
        ...prev,
        users: prev.users.map((user) =>
          user.id === currentUser.id
            ? {
                ...user,
                name: fields.name.trim(),
                neighborhood: fields.neighborhood.trim(),
                bio: fields.bio || '',
                email: emailEditable ? fields.email.trim() : user.email,
              }
            : user
        ),
      }))
      return { ok: true }
    },
    [currentUser, users]
  )

  const resetDemoData = useCallback(() => {
    resetSeedData()
    setData(loadInitialState())
    setSessionUserId(null)
  }, [])

  const addBook = useCallback(
    (fields) => {
      if (!currentUser) return { ok: false, errors: {} }
      const errors = validateBookForm(fields)
      if (Object.keys(errors).length > 0) return { ok: false, errors }

      const newBook = {
        id: generateId('b'),
        title: fields.title.trim(),
        author: fields.author.trim(),
        genre: fields.genre,
        condition: fields.condition,
        availability: fields.availability,
        description: fields.description.trim(),
        location: fields.location.trim(),
        ownerId: currentUser.id,
        cover: fields.cover,
        coverPreview: fields.coverPreview || null,
        addedOn: today(),
      }
      const newActivity = {
        id: generateId('a'),
        type: 'listing',
        userId: currentUser.id,
        bookId: newBook.id,
        text: `${currentUser.name.split(' ')[0]} added ${newBook.title}`,
        occurredOn: new Date().toISOString(),
      }
      setData((prev) => ({ ...prev, books: [...prev.books, newBook], activity: [newActivity, ...prev.activity] }))
      return { ok: true, book: newBook }
    },
    [currentUser]
  )

  const updateBook = useCallback(
    (bookId, fields) => {
      const existing = books.find((book) => book.id === bookId)
      if (!existing || !currentUser || existing.ownerId !== currentUser.id) {
        return { ok: false, errors: {} }
      }
      const errors = validateBookForm(fields)
      if (Object.keys(errors).length > 0) return { ok: false, errors }

      setData((prev) => ({
        ...prev,
        books: prev.books.map((book) =>
          book.id === bookId
            ? {
                ...book,
                title: fields.title.trim(),
                author: fields.author.trim(),
                genre: fields.genre,
                condition: fields.condition,
                availability: fields.availability,
                description: fields.description.trim(),
                location: fields.location.trim(),
                cover: fields.cover,
                coverPreview: fields.coverPreview || null,
              }
            : book
        ),
      }))
      return { ok: true }
    },
    [books, currentUser]
  )

  const removeBook = useCallback(
    (bookId) => {
      setData((prev) => ({ ...prev, books: prev.books.filter((book) => book.id !== bookId) }))
    },
    []
  )

  const getRequestEligibility = useCallback(
    (book) => {
      if (!currentUser) return { eligible: false, reason: 'Sign in to request an exchange.' }
      if (!book) return { eligible: false, reason: 'This book is no longer available.' }
      if (book.ownerId === currentUser.id) return { eligible: false, reason: 'You cannot request your own listing.' }
      if (book.availability !== 'Available') return { eligible: false, reason: `This book is currently ${book.availability.toLowerCase()}.` }
      const hasActiveRequest = requests.some(
        (request) =>
          request.bookId === book.id &&
          request.requesterId === currentUser.id &&
          ACTIVE_REQUEST_STATUSES.includes(request.status)
      )
      if (hasActiveRequest) return { eligible: false, reason: 'You already have an active request for this book.' }
      return { eligible: true, reason: '' }
    },
    [currentUser, requests]
  )

  const createRequest = useCallback(
    (bookId, message) => {
      const book = books.find((item) => item.id === bookId)
      const eligibility = getRequestEligibility(book)
      if (!eligibility.eligible) return { ok: false, error: eligibility.reason }

      const newRequest = {
        id: generateId('r'),
        bookId: book.id,
        requesterId: currentUser.id,
        ownerId: book.ownerId,
        status: 'Pending',
        createdOn: today(),
        updatedOn: today(),
        message: (message || '').trim(),
      }
      setData((prev) => ({ ...prev, requests: [...prev.requests, newRequest] }))
      return { ok: true }
    },
    [books, currentUser, getRequestEligibility]
  )

  const transitionRequest = useCallback(
    (requestId, { allowedFrom, nextStatus, role, bookAvailability, buildActivity }) => {
      const request = requests.find((item) => item.id === requestId)
      if (!request || !currentUser) return { ok: false }
      const requiredUserId = role === 'owner' ? request.ownerId : request.requesterId
      if (requiredUserId !== currentUser.id) return { ok: false }
      if (!allowedFrom.includes(request.status)) return { ok: false }

      setData((prev) => {
        const book = prev.books.find((item) => item.id === request.bookId) || null
        const activityEntry = buildActivity ? buildActivity({ request, book, users: prev.users }) : null
        return {
          ...prev,
          requests: prev.requests.map((item) =>
            item.id === requestId ? { ...item, status: nextStatus, updatedOn: today() } : item
          ),
          books: bookAvailability
            ? prev.books.map((b) => (b.id === request.bookId ? { ...b, availability: bookAvailability } : b))
            : prev.books,
          activity: activityEntry ? [activityEntry, ...prev.activity] : prev.activity,
        }
      })
      return { ok: true }
    },
    [requests, currentUser]
  )

  const acceptRequest = useCallback(
    (requestId) =>
      transitionRequest(requestId, {
        allowedFrom: ['Pending'],
        nextStatus: 'Accepted',
        role: 'owner',
        bookAvailability: 'Reserved',
        buildActivity: ({ request, users }) => {
          const requester = users.find((user) => user.id === request.requesterId)
          if (!requester) return null
          return {
            id: generateId('a'),
            type: 'exchange',
            userId: requester.id,
            bookId: request.bookId,
            text: `${requester.name.split(' ')[0]} received an accepted exchange request`,
            occurredOn: new Date().toISOString(),
          }
        },
      }),
    [transitionRequest]
  )
  const rejectRequest = useCallback(
    (requestId) => transitionRequest(requestId, { allowedFrom: ['Pending'], nextStatus: 'Rejected', role: 'owner' }),
    [transitionRequest]
  )
  const cancelRequest = useCallback(
    (requestId) => transitionRequest(requestId, { allowedFrom: ['Pending'], nextStatus: 'Cancelled', role: 'requester' }),
    [transitionRequest]
  )
  const completeRequest = useCallback(
    (requestId) =>
      transitionRequest(requestId, {
        allowedFrom: ['Accepted'],
        nextStatus: 'Completed',
        role: 'owner',
        bookAvailability: 'Exchanged',
        buildActivity: ({ request, book, users }) => {
          const owner = users.find((user) => user.id === request.ownerId)
          if (!owner || !book) return null
          return {
            id: generateId('a'),
            type: 'exchange',
            userId: owner.id,
            bookId: request.bookId,
            text: `${owner.name.split(' ')[0]} completed an exchange for ${book.title}`,
            occurredOn: new Date().toISOString(),
          }
        },
      }),
    [transitionRequest]
  )

  const getUserById = useCallback((userId) => users.find((user) => user.id === userId) || null, [users])
  const getBookById = useCallback((bookId) => books.find((book) => book.id === bookId) || null, [books])

  const dashboardSummary = useMemo(() => {
    if (!currentUser) return { myBooks: 0, sentRequests: 0, receivedRequests: 0, completedExchanges: 0 }
    const myBooks = books.filter((book) => book.ownerId === currentUser.id).length
    const sentRequests = requests.filter(
      (request) => request.requesterId === currentUser.id && ACTIVE_REQUEST_STATUSES.includes(request.status)
    ).length
    const receivedRequests = requests.filter(
      (request) => request.ownerId === currentUser.id && ACTIVE_REQUEST_STATUSES.includes(request.status)
    ).length
    const completedExchanges = requests.filter(
      (request) =>
        (request.requesterId === currentUser.id || request.ownerId === currentUser.id) && request.status === 'Completed'
    ).length
    return { myBooks, sentRequests, receivedRequests, completedExchanges }
  }, [books, requests, currentUser])

  const value = {
    authReady,
    currentUser,
    users,
    books,
    requests,
    activity,
    login,
    register,
    logout,
    updateProfile,
    resetDemoData,
    addBook,
    updateBook,
    removeBook,
    createRequest,
    acceptRequest,
    rejectRequest,
    cancelRequest,
    completeRequest,
    getRequestEligibility,
    getUserById,
    getBookById,
    dashboardSummary,
    activeRequestStatuses: ACTIVE_REQUEST_STATUSES,
    closedRequestStatuses: CLOSED_REQUEST_STATUSES,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}
