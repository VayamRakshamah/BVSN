export const metadata = {
  title: 'संपर्क करे - Kanyakubj Brahman Samaj',
  description: 'कान्यकुब्ज ब्राह्मण समाज से संपर्क करें',
};

export default function ContactPage() {
  return (
    <div>
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">संपर्क करे</h1>
          <p className="text-xl text-blue-100">हमसे जुड़ें और समाज का हिस्सा बनें</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="text-4xl mb-4">📍</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">पता</h3>
                <p className="text-gray-600">गांधी नगर नागपुर</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">📞</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">फोन</h3>
                <a href="tel:+919028477013" className="text-blue-600 hover:text-blue-700">
                  (+91) 9028477013
                </a>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">ईमेल</h3>
                <a href="mailto:vaishyasamaj4u@gmail.com" className="text-blue-600 hover:text-blue-700">
                  vaishyasamaj4u@gmail.com
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">संदेश भेजें</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">नाम</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    placeholder="आपका नाम"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">ईमेल</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    placeholder="आपकी ईमेल"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">फोन</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    placeholder="आपका फोन नंबर"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">संदेश</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    placeholder="आपका संदेश"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  भेजें
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

