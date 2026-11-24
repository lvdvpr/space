import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getCsrfToken } from '../utils/csrf'
import './Signup.css'

const regionSelectionMessage = '지역명을 입력한 뒤 목록에서 선택해 주세요.'

function getFieldError(input) {
  const { name, value, minLength, maxLength, validity } = input
  if (name === 'userId' && (!value.trim() || value.length < minLength || value.length > maxLength)) {
    return '아이디는 5자 이상 20자 이하로 입력해주세요.'
  }
  if (name === 'password') {
    if (value.length < minLength || value.length > maxLength) { 
      return '비밀번호는 8자 이상 100자 이하로 입력해주세요.'
    }
    if (validity.patternMismatch) {
      return '비밀번호에는 영문, 숫자, 특수문자가 각각 1개 이상 필요합니다.'
    }
  }
  if (name === 'passwordConfirm' && value && value !== input.form.elements.password.value) {
    return '비밀번호가 일치하지 않습니다.'
  }
  return input.validationMessage
}

function FieldMessage({ error, hint }) {
  if (!error && !hint) return null
  return <p className={error ? 'signup_helper signup_error' : 'signup_helper'}>{error || hint}</p>
}

function EyeIcon({ visible }) {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
      {!visible && <path d="m4 4 16 16" />}
    </svg>
  )
}

function Signup() {
  const [fieldErrors, setFieldErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false)
  const [regionName, setRegionName] = useState('')
  const [regionId, setRegionId] = useState('')
  const [regions, setRegions] = useState([])
  const [isRegionOpen, setIsRegionOpen] = useState(false)
  const [regionError, setRegionError] = useState('')
  const [activeRegionIndex, setActiveRegionIndex] = useState(-1)
  const regionInputRef = useRef(null)
  const regionListRef = useRef(null)
  const isRegionListVisible = isRegionOpen && regions.length > 0
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    regionInputRef.current.setCustomValidity(regionId === '' ? regionSelectionMessage : '')
  }, [regionId])

  useEffect(() => {
    const keyword = regionName.trim()

    // 빈입력이거나 이미 항목을 선택한 경우 검색하지 않음
    if (!keyword || regionId !== '') {
      return
    }
    const controller = new AbortController()
    let ignore = false

    async function searchRegions() {
      try {
        const response = await fetch(`/api/regions?keyword=${encodeURIComponent(keyword)}`, {signal: controller.signal})

        if (!response.ok) {
          throw new Error('지역 검색 실패')
        }
        const data = await response.json()
        
        if(!ignore) {
          setRegions(data)
        }
      } catch (error) {
        if (!ignore && error.name !== 'AbortError') {
          setRegions([])
          setRegionError('지역을 불러오지 못했습니다.')
        }            
      }
    }
    searchRegions()

    return () => {
      ignore = true
      controller.abort()
    }
  }, [regionName, regionId])

  useEffect(() => {
    if (isRegionListVisible && activeRegionIndex >= 0) {
      regionListRef.current?.children[activeRegionIndex]?.scrollIntoView({ block: 'nearest' })
    }
  }, [activeRegionIndex, isRegionListVisible])

  function handleRegionChange(event) {
    setRegionName(event.target.value)
    setRegionId('')
    setRegions([])
    setRegionError('')
    setActiveRegionIndex(-1)
    setIsRegionOpen(true)
  }

  function handleRegionSelect(region) {
    setRegionName(region.fullName)
    setRegionId(region.regionId)
    setRegions([])
    setRegionError('')
    setActiveRegionIndex(-1)
    setIsRegionOpen(false)
  }

  function finishRegionInput() {
    setIsRegionOpen(false)
    setActiveRegionIndex(-1)
    if (regionId === '' && regionName !== '') {
      setRegionName('')
      setRegions([])
      setRegionError(regionSelectionMessage)
    }
  }

  function handleRegionKeyDown(event) {
    if (event.nativeEvent.isComposing) return

    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && regions.length > 0) {
      event.preventDefault()
      setIsRegionOpen(true)
      setActiveRegionIndex((index) => {
        if (event.key === 'ArrowDown') return (index + 1) % regions.length
        return index <= 0 ? regions.length - 1 : index - 1
      })
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (isRegionListVisible && activeRegionIndex >= 0) {
        handleRegionSelect(regions[activeRegionIndex])
      } else {
        finishRegionInput()
      }
    } else if (event.key === 'Escape') {
      setIsRegionOpen(false)
      setActiveRegionIndex(-1)
    }
  }

  function handleRegionToggle() {
    const nextOpen = !isRegionOpen
    regionInputRef.current?.focus()
    setActiveRegionIndex(-1)
    setIsRegionOpen(nextOpen)
  }

  function handleFieldChange(event) {
    const input = event.target
    if (fieldErrors[input.name]) {
      const message = getFieldError(input)
      setFieldErrors((errors) => ({ ...errors, [input.name]: message }))
    }
    if (input.name === 'password' && fieldErrors.passwordConfirm) {
      const message = getFieldError(input.form.elements.passwordConfirm)
      setFieldErrors((errors) => ({ ...errors, passwordConfirm: message }))
    }
  }

  function handleFieldBlur(event) {
    const input = event.target
    if (fieldErrors[input.name]) return
    const message = getFieldError(input)
    if (message) setFieldErrors((errors) => ({ ...errors, [input.name]: message }))
  }

  function validateSignupForm(form) {
  const errors = {}
  const names = ['userId', 'nickname', 'email', 'password', 'passwordConfirm']

  for (const name of names) {
    const input = form.elements[name]
    const message = getFieldError(input)

    if (message) {
      errors[name] = message
    }
  }

  setFieldErrors(errors)

  if (regionId === '') {
    setRegionError(regionSelectionMessage)
    return false
  }

  return Object.keys(errors).length === 0
}

  async function handleSubmit(event) {
    event.preventDefault()
    
    if (isSubmitting) return
    const form = event.currentTarget
    setSubmitError('')

    if (!validateSignupForm(form)) return

    const request = {
      userId: form.elements.userId.value,
      nickname: form.elements.nickname.value,
      email: form.elements.email.value || null,
      password: form.elements.password.value,
      regionId: regionId,
    }

    setIsSubmitting(true)

    try {
      const token = await getCsrfToken()

      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-XSRF-TOKEN' : token,
        },
        body: JSON.stringify(request),
      })

      if (response.status === 201) {
        window.location.href = '/login'
        return
      }

      if (response.status === 409) {
        setFieldErrors({ userId: '이미 사용 중인 아이디입니다.'})
        return
      }

      if (response.status === 400) {
        const data = await response.json()

        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors)
          setRegionError(data.fieldErrors.regionId || '')
          return
        }
      }

      setSubmitError('회원가입에 실패했습니다. 다시 시도해주세요.')
    } catch {
      setSubmitError('회원가입 요청을 처리하지 못했습니다.다시 시도해 주세요.')
    } finally {
      setIsSubmitting(false)
    }

  }

  return (
    <main className="signup_page">
      <section className="signup_container">
        <div className="signup_heading">
          <p>SPACE에 오신 것을 환영합니다</p>
          <h1>회원가입</h1>
        </div>

        <form className="signup_form" onChange={handleFieldChange} onSubmit={handleSubmit}>
          <div className="signup_form_group">
            <div className="signup_input_box">
              <input id="userId" name="userId" type="text" minLength={5} maxLength={20} onBlur={handleFieldBlur} placeholder="아이디 (필수)" required />
            </div>
            <FieldMessage error={fieldErrors.userId} hint="5자 이상 20자 이하로 입력해 주세요." />
          </div>

          <div className="signup_form_group">
            <div className="signup_input_box">
              <input id="nickname" name="nickname" type="text" maxLength="40" onBlur={handleFieldBlur} placeholder="닉네임 (필수)" required />
            </div>
            <FieldMessage error={fieldErrors.nickname} />
          </div>

          <div className="signup_form_group signup_form_group__full">
            <div className="signup_input_box">
              <input id="email" name="email" type="email" maxLength="200" onBlur={handleFieldBlur} placeholder="이메일 (선택)" />
            </div>
            <FieldMessage error={fieldErrors.email} />
          </div>

          <div className="signup_form_group signup_form_group__full">

            <div className={`region_autocomplete${isRegionListVisible ? ' region_autocomplete__open' : ''}`}>
              <div className="signup_input_box region_combobox">
                <input id="regionName" ref={regionInputRef} type="text" value={regionName} onChange={handleRegionChange} onKeyDown={handleRegionKeyDown} onFocus={() => setIsRegionOpen(true)} onBlur={finishRegionInput} placeholder="지역명 검색 (필수)" autoComplete="off" required />
                <input type="hidden" name="regionId" value={regionId} />
                <button className="region_toggle" type="button" tabIndex={-1} onMouseDown={(event) => event.preventDefault()} onClick={handleRegionToggle}>
                  <svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>
                </button>
              </div>
              {isRegionListVisible && (
                <ul ref={regionListRef} className="region_dropdown" onMouseDown={(event) => event.preventDefault()}>
                  {regions.map((region, index) => (
                    <li key={region.regionId} className={`region_option${activeRegionIndex === index ? ' region_option__active' : ''}`} onMouseEnter={() => setActiveRegionIndex(index)} onClick={() => handleRegionSelect(region)}>
                      {region.fullName}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <FieldMessage error={regionError} hint={regionSelectionMessage} />
          </div>

          <div className="signup_form_group">
            <div className="signup_input_box">
              <input id="password" name="password" type={showPassword ? 'text' : 'password'} minLength={8} maxLength={100} pattern="(?=.*[A-Za-z])(?=.*[0-9])(?=.*[\p{P}\p{S}]).*" onBlur={handleFieldBlur} placeholder="비밀번호 (필수)" required />
              <button className="password_toggle" type="button"
                onClick={() => setShowPassword((visible) => !visible)}><EyeIcon visible={showPassword} />
              </button>
            </div>
            <FieldMessage error={fieldErrors.password} hint="최소 8자 / 영문, 숫자, 특수문자 3가지 조합" />
          </div>

          <div className="signup_form_group">
            <div className="signup_input_box">
              <input id="passwordConfirm" name="passwordConfirm" type={showPasswordConfirm ? 'text' : 'password'} onBlur={handleFieldBlur} placeholder="비밀번호 확인 (필수)" required />
              <button className="password_toggle" type="button"
                onClick={() => setShowPasswordConfirm((visible) => !visible)}><EyeIcon visible={showPasswordConfirm} />
              </button>
            </div>
            <FieldMessage error={fieldErrors.passwordConfirm} />
          </div>

          {submitError && (
            <p className="signup_helper signup_error signup_form_group__full">
              {submitError}
            </p>
          )}
          
          <button className="signup_submit" type="submit" disabled={isSubmitting}>회원가입</button>
        </form>

        <p className="signup_login_link">
          이미 SPACE 회원이신가요? <Link to="/login">로그인</Link>
        </p>
      </section>
    </main>
  )
}

export default Signup
