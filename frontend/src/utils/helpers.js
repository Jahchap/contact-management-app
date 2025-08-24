import { toast } from 'react-toastify';

export const baseToast = (
  config = {
    options: {},
    message: '',
    icon: '',
    type: '',
  }) => {

  const { message, type, icon, options } = config
  const opt = {
    className: 'p-0 w-[400px] border border-[#26325b]',
    hideProgressBar: true,
    icon: ({ theme, type }) => icon,
    theme: 'dark',
    style: { backgroundColor: '#0c1327' },
    ...options
  }
  return type ? toast[type](message, opt) : toast(message, opt)
}

export function getBaseUrl() {
  return import.meta.env.VITE_API_BASE || 'http://localhost:3000';
}

export function getPlaceholderImage(params = '') {
  return `https://placehold.co/${params || '400'}`
}

export function getImageUrl(imageSrc = '', params = '') {
  const baseUrl = getBaseUrl();
  return imageSrc ? `${baseUrl}${ imageSrc[0] === '/' ? imageSrc: '/' + imageSrc}` : getPlaceholderImage(params);
}