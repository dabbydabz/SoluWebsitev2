import { SignupSuccess } from "@/components/signup-success"

export const metadata = { robots: { index: false, follow: false } }

export default function SignupSuccessPreview() {
  return (
    <div className="min-h-screen bg-[#FBE9E4] flex flex-col items-center gap-20 px-6 py-20">
      <SignupSuccess whatsappOptIn={true} />
      <SignupSuccess whatsappOptIn={false} />
    </div>
  )
}
