export const metadata = {
  title: 'उद्देश्य एवं इतिहास - भारतीय वैश्य समाज नागपुर',
  description: 'भारतीय वैश्य समाज नागपुर के उद्देश्य और इतिहास',
};

export default function VisionPage() {
  return (
    <div>
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">उद्देश्य एवं इतिहास</h1>
          <p className="text-xl text-blue-100">हमारे संगठन का दृष्टिकोण</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Vision Section */}
            <div className="bg-blue-50 rounded-lg p-8">
              <h2 className="text-3xl font-bold mb-4 text-gray-900">हमारा दृष्टिकोण</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                भारतीय वैश्य समाज नागपुर का दृष्टिकोण एक ऐसा समाज बनाना है जहां सभी सदस्य अपनी पूरी क्षमता का विकास कर सकें। हम विश्वास करते हैं कि एकता, शिक्षा, और सामाजिक जिम्मेदारी के माध्यम से हम एक बेहतर भविष्य का निर्माण कर सकते हैं।
              </p>
            </div>

            {/* Mission Section */}
            <div className="bg-green-50 rounded-lg p-8">
              <h2 className="text-3xl font-bold mb-4 text-gray-900">हमारा मिशन</h2>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <span className="text-gray-700">समाज के सदस्यों को एकजुट रखना और सामाजिक बंधन को मजबूत करना</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <span className="text-gray-700">शिक्षा और सांस्कृतिक संरक्षण को बढ़ावा देना</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <span className="text-gray-700">सामाजिक कल्याण और विकास कार्यक्रमों का आयोजन करना</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <span className="text-gray-700">युवाओं को जिम्मेदार नागरिक बनने में मदद करना</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <span className="text-gray-700">परंपराओं को संरक्षित रखते हुए आधुनिकता को अपनाना</span>
                </li>
              </ul>
            </div>

            {/* Values Section */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">हमारे मूल्य</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border-l-4 border-blue-600 pl-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">एकता</h3>
                  <p className="text-gray-600">हम विश्वास करते हैं कि एकता में ही हमारी शक्ति है।</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">शिक्षा</h3>
                  <p className="text-gray-600">ज्ञान ही शक्ति है और हम शिक्षा को बढ़ावा देते हैं।</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">परंपरा</h3>
                  <p className="text-gray-600">हमारी सांस्कृतिक विरासत को सहेजना हमारा कर्तव्य है।</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">सेवा</h3>
                  <p className="text-gray-600">समाज की सेवा करना हमारा प्रमुख उद्देश्य है।</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

