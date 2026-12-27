import { Route, Routes } from 'react-router-dom'
import GetStarted from '../pages/getstarted/getstarted'
import Login from '../pages/login/login'
import VerifyOtp from '../pages/verify-otp/verifyOtp'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<GetStarted />} />
      <Route path="/login" element={<Login />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />
      <Route path="*" element={<GetStarted />} />
    </Routes>
  )
}
