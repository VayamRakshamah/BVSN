export const metadata = {
  title: 'मीडिया - भारतीय वैश्य समाज नागपुर',
  description: 'भारतीय वैश्य समाज नागपुर की मीडिया गैलरी',
};

export default function GalleryPage() {
  const galleryItems = [
    { title: 'वार्षिक समारोह', category: 'कार्यक्रम' },
    { title: 'युवा शिविर', category: 'शिक्षा' },
    { title: 'सांस्कृतिक कार्यक्रम', category: 'संस्कृति' },
    { title: 'समाज मिलन', category: 'कार्यक्रम' },
    { title: 'दान वितरण', category: 'सेवा' },
    { title: 'महिला सशक्तिकरण', category: 'समाज कल्याण' },
    { title: 'शैक्षणिक कार्यक्रम', category: 'शिक्षा' },
    { title: 'भोज समारोह', category: 'कार्यक्रम' },
    { title: 'धार्मिक अनुष्ठान', category: 'संस्कृति' },
  ];

  return (
    <div>
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">मीडिया</h1>
          <p className="text-xl text-blue-100">हमारे कार्यक्रमों की झलकियां</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <div key={index} className="relative overflow-hidden rounded-lg h-64 cursor-pointer group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600"></div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white text-xl font-bold">{item.title}</h3>
                  <p className="text-blue-200 text-sm">{item.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

