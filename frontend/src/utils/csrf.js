  export async function getCsrfToken() {
    const response = await fetch('/api/csrf')

    if (!response.ok) {
      throw new Error('CSRF 토큰을 요청하지 못했습니다.')
    }

    const cookies = document.cookie.split('; ')
    const prefix = 'XSRF-TOKEN='

    for (const cookie of cookies) {
      if (cookie.startsWith(prefix)) {
        return cookie.slice(prefix.length)
      }
    }

    throw new Error('CSRF 토큰 쿠키를 찾지 못했습니다.')
  }