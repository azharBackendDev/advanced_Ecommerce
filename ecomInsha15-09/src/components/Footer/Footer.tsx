import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Social media icons as small online images
const InstagramIcon = () => (
  <img src="https://cdn-icons-png.flaticon.com/24/2111/2111463.png" alt="Instagram" className="w-5 h-5" />
);

const FacebookIcon = () => (
  <img src="https://cdn-icons-png.flaticon.com/24/733547/733547.png" alt="Facebook" className="w-5 h-5" />
);

const XIcon = () => (
  <img src="https://cdn-icons-png.flaticon.com/24/733609/733609.png" alt="X" className="w-5 h-5" />
);

const YouTubeIcon = () => (
  <img src="https://cdn-icons-png.flaticon.com/24/733605/733605.png" alt="YouTube" className="w-5 h-5" />
);

const Footer = () => {
  // Footer data
  const footerData = {
    company: {
      title: 'About ShopHere',
      links: [
        { name: 'Our Story', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Contact Us', href: '/contact' },
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Help Center', href: '/help-center' },
      ],
    },
    categories: {
      title: 'Shop by Category',
      links: [
        { name: 'Electronics', href: '/products/electronics' },
        { name: 'Fashion', href: '/products/fashion' },
        { name: 'Home Essentials', href: '/products/home-essentials' },
        { name: 'Beauty Products', href: '/products/beauty-products' },
      ],
    },
    services: {
      title: 'ShopHere Services',
      links: [
        { name: 'ShopHere Membership', href: '/services/membership' },
        { name: 'Fast Delivery', href: '/services/delivery' },
        { name: 'Easy Returns', href: '/services/returns' },
        { name: 'Customer Support', href: '/services/support' },
        { name: 'Become a Seller', href: '/become-a-seller' },
      ],
    },
    social: {
      title: 'Connect with Us',
      links: [
        { name: 'Instagram', href: 'https://instagram.com/shophere', icon: <InstagramIcon /> },
        { name: 'Facebook', href: 'https://facebook.com/shophere', icon: <FacebookIcon /> },
        { name: 'X', href: 'https://x.com/shophere', icon: <XIcon /> },
        { name: 'YouTube', href: 'https://youtube.com/shophere', icon: <YouTubeIcon /> },
      ],
    },
  };



  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 p-10 font-sans text-white">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Company Section */}
          <div>
            <h3 className="text-xl font-semibold mb-5 text-indigo-300 tracking-wide">{footerData.company.title}</h3>
            <ul className="space-y-3">
              {footerData.company.links.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-200 hover:text-indigo-400 transition-colors duration-200 ease-in-out hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Section */}
          <div>
            <h3 className="text-xl font-semibold mb-5 text-indigo-300 tracking-wide">{footerData.categories.title}</h3>
            <ul className="space-y-3">
              {footerData.categories.links.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-200 hover:text-indigo-400 transition-colors duration-200 ease-in-out hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Section */}
          <div>
            <h3 className="text-xl font-semibold mb-5 text-indigo-300 tracking-wide">{footerData.services.title}</h3>
            <ul className="space-y-3">
              {footerData.services.links.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-200 hover:text-indigo-400 transition-colors duration-200 ease-in-out hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Section */}
          <div>
            <h3 className="text-xl font-semibold mb-5 text-indigo-300 tracking-wide">{footerData.social.title}</h3>
            <ul className="space-y-3">
              {footerData.social.links.map((link, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <span className="text-gray-200">{link.icon}</span>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-200 hover:text-indigo-400 transition-colors duration-200 ease-in-out hover:underline"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      
        {/* Payment Methods Section - Horizontal at Bottom */}
        <div className="mt-10 pt-6 border-t border-gray-700 flex flex-wrap justify-center gap-4">
                <Image src="/paymentMethod.svg" width={400} height={200} alt="Payment Methods" />
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} ShopHere. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;