import React, { useState } from 'react';

export default function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSend = () => {
    const message = (document.querySelector('textarea') as HTMLTextAreaElement)?.value;
    const email = (document.querySelector('input[type="email"]') as HTMLInputElement)?.value;
    
    if (message && email) {
      setIsSending(true);
      
      const subject = 'Contact from Portfolio';
      const body = `Message: ${message}\n\nFrom: ${email}`;
      const mailtoLink = `mailto:phoebeaclaoburdeos@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      // Clear form immediately
      (document.querySelector('textarea') as HTMLTextAreaElement).value = '';
      (document.querySelector('input[type="email"]') as HTMLInputElement).value = '';
      
      // Show success message immediately
      setShowSuccess(true);
      setIsSending(false);
      
      // Hide success message after 4 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 4000);
      
      // Redirect back to portfolio after 3 seconds
      setTimeout(() => {
        window.location.href = '#contact';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 3000);
      
    } else {
      alert('Please fill in both message and email fields');
    }
  };

  return (
    <section id="contact" className="py-16 border-t border-gray-100">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="mt-4 text-gray-700">I'm open to opportunities, collaborations, and interesting problems.</p>
      
      {/* Success Message */}
      {showSuccess && (
        <div 
          onClick={() => setShowSuccess(false)}
          className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-pulse cursor-pointer hover:bg-green-600 transition-colors"
        >
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" clip-rule="evenodd"/>
            </svg>
            <span className="font-medium">Email sent! Click to dismiss</span>
          </div>
          <p className="text-sm mt-1">Redirecting back to portfolio...</p>
        </div>
      )}
      
      <div className="mt-8 p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
        <h3 className="text-lg font-medium mb-4">Send a Message</h3>
        
        <table className="w-full border-collapse">
          <tbody>
            <tr>
              <td className="border border-gray-300 p-3 bg-gray-50 font-medium text-gray-700 align-top">
                Message
              </td>
              <td className="border border-gray-300 p-3">
                <textarea
                  className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
                  rows={4}
                  placeholder="Type your message here..."
                />
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-3 bg-gray-50 font-medium text-gray-700">
                Your Email
              </td>
              <td className="border border-gray-300 p-3">
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="your.email@example.com"
                />
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-3 bg-gray-50 font-medium text-gray-700">
                Send To
              </td>
              <td className="border border-gray-300 p-3">
                <strong>phoebeaclaoburdeos@gmail.com</strong>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div className="mt-4 text-center">
          <button 
            onClick={handleSend}
            disabled={isSending}
            className="px-6 py-2 bg-brand-600 text-white font-medium rounded-md hover:bg-brand-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSending ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a href="https://github.com/phoebeburdeos1" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400" aria-label="Open Phoebe's GitHub profile in a new tab">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.424 2.865 8.175 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.607.069-.607 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.833.091-.647.35-1.088.636-1.339-2.221-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.706.115 2.505.337 1.909-1.295 2.748-1.026 2.748-1.026.546 1.378.203 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.337 4.695-4.566 4.944.359.309.679.919.679 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48A10.019 10.019 0 0022 12.017C22 6.484 17.523 2 12 2z" clipRule="evenodd"/></svg>
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/phoebe-burdeos-960b343a6/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400" aria-label="Open Phoebe's LinkedIn profile in a new tab">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.05c.53-1 1.82-2.2 3.75-2.2 4.01 0 4.75 2.64 4.75 6.08V24h-4v-7.3c0-1.74-.03-3.98-2.43-3.98-2.43 0-2.81 1.9-2.81 3.86V24h-4V8z"/></svg>
          LinkedIn
        </a>
      </div>
    </section>
  )
}
