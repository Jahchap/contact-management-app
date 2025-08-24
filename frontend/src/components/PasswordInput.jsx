import { useState } from 'react'

export default function PasswordInput({value, setValue}){
  const [showPassword, setShowPassword] = useState(false)
  
  return (
    <div className="relative">
      <input value={value} onChange={e=>setValue(e.target.value)} required type={showPassword ? 'text': 'password'} minLength={6} />
      <svg className="absolute right-[10px] top-[26%] w-5 h-5 cursor-pointer" onClick={() => setShowPassword(!showPassword)} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        { showPassword ?
          <>
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.45 18.45 0 0 1-5.06 5.94M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"></path>
            <line x1="1" y1="1" x2="23" y2="23"></line>
          </>
          :
          <>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </>
        }
      </svg>
    </div>
  )
}