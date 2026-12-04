import { useLocation } from 'react-router-dom'

/**
 * True when the URL carries ?slots (e.g. #/?slots). Remembered for the tab,
 * so the labels stay on while you click around.
 */
export function useShowSlots() {
  const { search } = useLocation()
  const on = new URLSearchParams(search).has('slots')
  try {
    if (on) sessionStorage.setItem('ss-slots', '1')
    return on || sessionStorage.getItem('ss-slots') === '1'
  } catch {
    return on
  }
}
