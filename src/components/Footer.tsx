'use client';

import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      {/* Footer Widgets */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo Section */}
          <div>
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mb-4">
              BVSN
            </div>
            <p className="text-gray-600 text-sm">
              भारतीय वैश्य समाज नागपुर
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">संपर्क करे</h4>
            <address className="text-gray-600 text-sm not-italic space-y-2">
              <p>गांधी नगर नागपुर</p>
              <p>
                <a href="tel:+919028477013" className="hover:text-blue-600">
                  (+91) 9028477013
                </a>
              </p>
              <p>
                <a href="mailto:vaishyasamaj4u@gmail.com" className="hover:text-blue-600">
                  vaishyasamaj4u@gmail.com
                </a>
              </p>
            </address>
          </div>

          {/* Links Section */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">और जानें</h4>
            <ul className="text-gray-600 text-sm space-y-2">
              <li>
                <Link href="/" className="hover:text-blue-600">
                  मुख्य पृष्ठ
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600">
                  हमारे बारे में
                </Link>
              </li>
              <li>
                <Link href="/vision" className="hover:text-blue-600">
                  उद्देश्य एवं इतिहास
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600">
                  संपर्क करे
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 pt-8 text-center text-gray-600 text-sm">
          <p>
            &copy; {currentYear} भारतीय वैश्य समाज नागपुर। सर्वाधिकार सुरक्षित।
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

