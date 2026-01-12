export default function Contact() {
    return (
      <main className="min-h-screen bg-white text-gray-900">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <h1 className="text-3xl font-bold">Contact</h1>
          <p className="mt-3 text-gray-700">Best ways to reach me:</p>
  
          <div className="mt-6 rounded-2xl border border-gray-200 p-6">
            <ul className="space-y-3 text-gray-800">
              <li>
                <span className="font-semibold">Email:</span>{" "}
                <a className="underline" href="mailto:your.email@example.com">
                  your.email@example.com
                </a>
              </li>
              <li>
                <span className="font-semibold">LinkedIn:</span>{" "}
                <a className="underline" href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                  linkedin.com/in/your-profile
                </a>
              </li>
              <li>
                <span className="font-semibold">GitHub:</span>{" "}
                <a className="underline" href="https://github.com/sagar-crypto" target="_blank" rel="noreferrer">
                  github.com/sagar-crypto
                </a>
              </li>
            </ul>
          </div>
  
          <a href="/" className="mt-8 inline-block underline text-gray-700 hover:text-black">
            ← Back to Home
          </a>
        </div>
      </main>
    );
  }
  