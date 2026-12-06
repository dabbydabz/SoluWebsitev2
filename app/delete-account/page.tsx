import { SoluHeader } from "@/components/solu-header"
import { SoluFooter } from "@/components/solu-footer"

export const metadata = {
  title: "Delete Your Account | Solu",
  description: "How to delete your Solu account and all your data, either in the app or by email.",
  alternates: {
    canonical: "https://www.solu.ae/delete-account",
  },
  openGraph: {
    title: "Delete Your Account | Solu",
    description: "How to delete your Solu account and all your data, either in the app or by email.",
    url: "https://www.solu.ae/delete-account",
    siteName: "Solu",
    type: "website",
    locale: "en_US",
    images: [{ url: "https://www.solu.ae/opengraph-image", width: 1200, height: 630, alt: "Solu: Women's health, fitness & wellness in sync with your cycle" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Delete Your Account | Solu",
    description: "How to delete your Solu account and all your data, either in the app or by email.",
    images: ["https://www.solu.ae/opengraph-image"],
  },
}

export default function DeleteAccountPage() {
  return (
    <>
      <SoluHeader />
      <main className="max-w-2xl mx-auto px-6 py-24 text-gray-800">
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6">Delete your Solu account</h1>

        <p className="mb-8 text-gray-600 leading-relaxed">
          You can delete your Solu account and all of your data at any time. Solu is made by Solu Technologies.
        </p>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">In the app</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-600 leading-relaxed">
            <li>Open Solu and go to your <strong className="text-gray-800">Profile</strong>.</li>
            <li>Tap the gear icon to open <strong className="text-gray-800">Settings</strong>.</li>
            <li>Tap <strong className="text-gray-800">Close Account</strong>, then <strong className="text-gray-800">Delete everything</strong>.</li>
          </ol>
          <p className="mt-3 text-gray-600">Your account is deleted straight away.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Without the app</h2>
          <p className="text-gray-600 leading-relaxed">
            Email{" "}
            <a href="mailto:solu@solu.ae" className="text-[#F7941D] hover:underline font-medium">
              solu@solu.ae
            </a>{" "}
            from the email address you use for Solu, with the subject{" "}
            <strong className="text-gray-800">&ldquo;Delete my account&rdquo;</strong>. We&apos;ll delete your account within 30 days and confirm by email.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">What&apos;s deleted</h2>
          <p className="text-gray-600 leading-relaxed">
            Your account and everything in it, permanently: your profile, cycle and period data, symptoms, moods,
            journal, goals and points, your posts with their comments and likes, your group memberships, your hangout
            bookings and your sign-in account. Groups you own pass to another member, or are deleted if no one else is
            in them.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-3">What we keep</h2>
          <p className="text-gray-600 leading-relaxed">
            Nothing. Copies can remain in our database backups for up to 7 days, and then they&apos;re gone too.
          </p>
        </section>
      </main>
      <SoluFooter />
    </>
  )
}
