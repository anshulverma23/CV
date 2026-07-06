import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";

const serviceLinks = [
  "Home",
  "Rooms",
  "Features",
  "Gallery",
  "Contact",
];

const otherLinks = [
  "About Us",
  "Privacy Policy",
  "Terms & Conditions",
  "Cancellation Policy",
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">

          {/* Logo */}
          <div>
            <h2 className="font-serif text-4xl tracking-[0.35em] leading-tight mb-8">
              GRAND
              <br />
              PLAZA
            </h2>

            <p className="text-white/60 leading-8 text-sm max-w-xs">
              Experience refined hospitality at Hotel Grand Plaza,
              offering elegant accommodations, exceptional dining,
              and personalized service in the heart of Jammu.
            </p>

            <div className="flex gap-4 mt-8">
              <a href="#">
                <Facebook
                  size={18}
                  className="text-white/40 hover:text-[#c8a96a] duration-300"
                />
              </a>

              <a href="#">
                <Instagram
                  size={18}
                  className="text-white/40 hover:text-[#c8a96a] duration-300"
                />
              </a>

              <a href="#">
                <Linkedin
                  size={18}
                  className="text-white/40 hover:text-[#c8a96a] duration-300"
                />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="uppercase tracking-[0.3em] text-xs text-[#c8a96a] mb-8">
              Service
            </h3>

            <ul className="space-y-4">
              {serviceLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/70 hover:text-white duration-300 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Others */}
          <div>
            <h3 className="uppercase tracking-[0.3em] text-xs text-[#c8a96a] mb-8">
              Others
            </h3>

            <ul className="space-y-4">
              {otherLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/70 hover:text-white duration-300 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="uppercase tracking-[0.3em] text-xs text-[#c8a96a] mb-8">
              Contact
            </h3>

            <div className="space-y-6">

              <div className="flex items-start gap-3">
                <Mail
                  size={16}
                  className="mt-1 text-[#c8a96a]"
                />
                <span className="text-white/70 text-sm">
                  fom@hotelgrandplaza.in
                </span>
              </div>

             

              <div className="flex items-start gap-3">
                <MapPin
                  size={16}
                  className="mt-1 text-[#c8a96a]"
                />
                <span className="text-white/70 text-sm leading-7">
                  B.C. Road,
                  <br />
                  Near Bus Stand,
                  <br />
                  Jammu - 180001
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-white/40 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Hotel Grand Plaza. All Rights Reserved.
          </p>

          <div className="flex gap-8 text-sm">
            <a
              href="#"
              className="text-white/40 hover:text-white duration-300"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-white/40 hover:text-white duration-300"
            >
              Terms of Use
            </a>

            <a
              href="#"
              className="text-white/40 hover:text-white duration-300"
            >
              Sitemap
            </a>
          </div>

        </div>
      </div>

     
    </footer>
  );
}