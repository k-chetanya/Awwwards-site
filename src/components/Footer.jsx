import { FaDiscord, FaTwitter, FaYoutube, FaMedium } from "react-icons/fa";

const socialLinks = [
  { href: "https://discord.com", icon: <FaDiscord /> },
  { href: "https://twitter.com", icon: <FaTwitter /> },
  { href: "https://youtube.com", icon: <FaYoutube /> },
  { href: "https://medium.com", icon: <FaMedium /> },
];

const Footer = () => {
  return (
    <footer className="w-screen bg-[#5542ff] py-6 text-black">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 text-sm md:flex-row">
        
        {/* © Notice */}
        <p className="text-center font-light md:text-left">
          © Chetanya 2025. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex gap-4">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black text-xl transition-colors duration-500 ease-in-out hover:text-white"
            >
              {link.icon}
            </a>
          ))}
        </div>

        {/* Legal Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-center md:justify-end">
          <a
            href="#privacy-policy"
            className="font-light hover:underline transition-colors duration-300 hover:text-white"
          >
            Privacy Policy
          </a>
          <a
            href="#terms-of-service"
            className="font-light hover:underline transition-colors duration-300 hover:text-white"
          >
            Terms of Service
          </a>
          <a
            href="#contact"
            className="font-light hover:underline transition-colors duration-300 hover:text-white"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
