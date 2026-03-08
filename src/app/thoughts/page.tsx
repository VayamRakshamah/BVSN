export const metadata = {
  title: 'हमारे विचार - भारतीय वैश्य समाज नागपुर',
  description: 'भारतीय वैश्य समाज नागपुर के विचार और मतलब',
};

export default function ThoughtsPage() {
  const thoughts = [
    {
      title: 'सामाजिक सद्भावना',
      description:
        'समाज में सद्भावना और सामंजस्य रहना ही हमारा लक्ष्य है। हम सभी धर्मों और समुदायों के साथ शांति से रहना चाहते हैं।',
    },
    {
      title: 'शिक्षा का महत्व',
      description:
        'शिक्षा समाज की बुनियाद है। हम अपने सदस्यों को सर्वश्रेष्ठ शिक्षा प्रदान करने में विश्वास करते हैं।',
    },
    {
      title: 'महिला सशक्तिकरण',
      description:
        'महिलाएं समाज की आधी आबादी हैं। हम महिलाओं के सशक्तिकरण और उनके अधिकारों के लिए प्रतिबद्ध हैं।',
    },
    {
      title: 'पर्यावरण संरक्षण',
      description:
        'पृथ्वी हमारा घर है। हम पर्यावरण के संरक्षण और टिकाऊ विकास में विश्वास करते हैं।',
    },
    {
      title: 'युवा विकास',
      description:
        'युवा राष्ट्र का भविष्य हैं। हम युवाओं को सही दिशा प्रदान करने और उनका विकास करने में प्रतिबद्ध हैं।',
    },
    {
      title: 'सांस्कृतिक विरासत',
      description:
        'हमारी सांस्कृतिक विरासत हमारी पहचान है। हम इसे भविष्य की पीढ़ियों के लिए संरक्षित रखना चाहते हैं।',
    },
  ];

  return (
    <div>
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">हमारे विचार</h1>
          <p className="text-xl text-blue-100">भारतीय वैश्य समाज नागपुर के मूल विचार</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {thoughts.map((thought, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-3 text-gray-900">{thought.title}</h3>
                <p className="text-gray-600 leading-relaxed">{thought.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

