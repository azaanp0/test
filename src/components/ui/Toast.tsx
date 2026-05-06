'use client'
import toast from 'react-hot-toast'

export const showToast = {
  success: (msg: string) => toast.success(msg, {
    style: { background: '#111111', color: '#FAFAF8', border: '1px solid rgba(201,168,76,0.3)', borderRadius: '0' },
    iconTheme: { primary: '#C9A84C', secondary: '#0A0A0A' },
  }),
  error: (msg: string) => toast.error(msg, {
    style: { background: '#111111', color: '#FAFAF8', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0' },
    iconTheme: { primary: '#EF4444', secondary: '#0A0A0A' },
  }),
  info: (msg: string) => toast(msg, {
    style: { background: '#111111', color: '#FAFAF8', border: '1px solid rgba(201,168,76,0.2)', borderRadius: '0' },
  }),
  loading: (msg: string) => toast.loading(msg, {
    style: { background: '#111111', color: '#FAFAF8', border: '1px solid rgba(201,168,76,0.2)', borderRadius: '0' },
  }),
}

export default showToast
