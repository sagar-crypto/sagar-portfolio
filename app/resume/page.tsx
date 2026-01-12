export default function Resume() {
    return (
      <main className="min-h-screen bg-white text-gray-900">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <h1 className="text-3xl font-bold">Resume</h1>
          <p className="mt-3 text-gray-700">
            Add your CV PDF and link it here. You can also paste a short summary of your skills.
          </p>
  
          <div className="mt-6 rounded-2xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold">Download</h2>
            <p className="mt-2 text-gray-700">
              Put your CV file at <code className="bg-gray-100 px-2 py-1 rounded">public/Sagar_Sikdar_CV.pdf</code>
              and then link it below.
            </p>
  
            <a
              href="/Sagar_Sikdar_CV.pdf"
              className="mt-4 inline-block rounded-xl bg-black px-4 py-2 text-white hover:opacity-90"
            >
              Download CV (PDF)
            </a>
          </div>
  
          <a href="/" className="mt-8 inline-block underline text-gray-700 hover:text-black">
            ← Back to Home
          </a>
        </div>
      </main>
    );
  }
  