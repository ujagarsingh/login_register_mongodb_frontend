import AuthLayout from "@/components/layout/AuthLayout"
import Verifyed from "@/pages/verify/_includes/Verifyed"

export default function VerifyPage() {
  return (
    <AuthLayout>
      <h3 className="mb-3">Verify Email</h3>
      <Verifyed />
    </AuthLayout>
  )
}
