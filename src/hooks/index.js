import { useState, useEffect, useCallback, useRef } from 'react'

// Generic fetch hook with loading/error states
export function useFetch(fetchFn) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const cancelRef = useRef(false)
  const fnRef = useRef(fetchFn)
  fnRef.current = fetchFn

  useEffect(() => {
    cancelRef.current = false
    setLoading(true)
    setError(null)
    fnRef.current()
      .then(result => { if (!cancelRef.current) setData(result) })
      .catch(e => { if (!cancelRef.current) setError(e.message) })
      .finally(() => { if (!cancelRef.current) setLoading(false) })
    return () => { cancelRef.current = true }
  }, [fetchFn])

  return { data, loading, error }
}

// Debounced search hook
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

// Form hook with validation
export function useForm(initialValues, validators = {}) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const set = useCallback((name, value) => {
    setValues(v => ({ ...v, [name]: value }))
    if (touched[name] && validators[name]) {
      const err = validators[name](value)
      setErrors(e => ({ ...e, [name]: err }))
    }
  }, [touched, validators])

  const blur = useCallback((name) => {
    setTouched(t => ({ ...t, [name]: true }))
    if (validators[name]) {
      const err = validators[name](values[name])
      setErrors(e => ({ ...e, [name]: err }))
    }
  }, [values, validators])

  const validate = useCallback(() => {
    const errs = {}
    Object.keys(validators).forEach(k => {
      const err = validators[k](values[k])
      if (err) errs[k] = err
    })
    setErrors(errs)
    setTouched(Object.keys(validators).reduce((a, k) => ({ ...a, [k]: true }), {}))
    return Object.keys(errs).length === 0
  }, [values, validators])

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }, [initialValues])

  return { values, errors, touched, set, blur, validate, reset }
}

// Modal hook
export function useModal() {
  const [open, setOpen] = useState(false)
  const show = useCallback(() => setOpen(true), [])
  const hide = useCallback(() => setOpen(false), [])
  const toggle = useCallback(() => setOpen(o => !o), [])
  
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return { open, show, hide, toggle }
}

// Intersection observer for lazy reveal
export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Already visible on mount - show immediately
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setInView(true)
      return
    }
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect() }
    }, { threshold: 0.05, ...options })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

// Pagination hook
export function usePagination(totalPages) {
  const [page, setPage] = useState(1)
  const next = useCallback(() => setPage(p => Math.min(p + 1, totalPages)), [totalPages])
  const prev = useCallback(() => setPage(p => Math.max(p - 1, 1)), [])
  const goTo = useCallback((p) => setPage(Math.max(1, Math.min(p, totalPages))), [totalPages])
  const reset = useCallback(() => setPage(1), [])
  return { page, next, prev, goTo, reset }
}
