import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToId } from '../lib/scroll'

/** Click handler for `#section` links: smooth-scroll on the home page, otherwise go home first. */
export function useHashNav() {
  const location = useLocation()
  const navigate = useNavigate()
  return (e, hash) => {
    const id = hash.replace(/^\/?#/, '')
    if (location.pathname === '/') {
      e?.preventDefault()
      scrollToId(id)
    } else {
      e?.preventDefault()
      navigate(`/#${id}`)
    }
  }
}

export default useHashNav
