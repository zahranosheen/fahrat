export default function ContactPage() {
  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center justify-center p-6">
      {/* ✅ Title */}
      <h1 className="text-4xl font-bold text-pink-700 mb-4">Contact Us</h1>

      {/* ✅ Intro */}
      <p className="text-lg text-gray-700 mb-8 text-center max-w-2xl">
        We’d love to hear from you! Whether you want to order flowers, 
        ask about our services, or just say hello – feel free to get in touch. 🌸
      </p>

      {/* ✅ Contact Info */}
      <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-md text-gray-700">
        <h2 className="text-2xl font-semibold text-pink-600 mb-4">Get in Touch</h2>
        <p><span className="font-semibold">📍 Address:</span> 123 Blossom Street, Garden City</p>
        <p><span className="font-semibold">📞 Phone:</span> +92 300 1234567</p>
        <p><span className="font-semibold">📧 Email:</span> info@blossomflowers.com</p>
      </div>

      {/* ✅ Contact Form */}
      <form className="mt-8 bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <div className="mb-4">
          <label className="block text-left font-semibold text-pink-600 mb-2">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-pink-400 outline-none"
          />
        </div>
        <div className="mb-4">
          <label className="block text-left font-semibold text-pink-600 mb-2">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-pink-400 outline-none"
          />
        </div>
        <div className="mb-4">
          <label className="block text-left font-semibold text-pink-600 mb-2">Message</label>
          <textarea
            placeholder="Write your message..."
            className="w-full p-2 border rounded-md h-24 focus:ring-2 focus:ring-pink-400 outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-pink-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-pink-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
