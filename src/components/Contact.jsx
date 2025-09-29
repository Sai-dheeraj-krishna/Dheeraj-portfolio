import { CONTACT } from "../constants";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-neutral-950">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Title */}
        <h2 className="text-4xl mb-12">Contact</h2>

        {/* Contact Info */}
        <div className="space-y-6 text-lg text-gray-300">
          <p className="flex items-center justify-center gap-3">
            <FaMapMarkerAlt className="text-purple-400" />
            {CONTACT.address}
          </p>

          <p className="flex items-center justify-center gap-3">
            <FaPhoneAlt className="text-purple-400" />
            <a href={`tel:${CONTACT.phoneNo}`} className="hover:text-cyan-300 transition">
              {CONTACT.phoneNo}
            </a>
          </p>

          <p className="flex items-center justify-center gap-3">
            <FaEnvelope className="text-purple-400" />
            <a href={`mailto:${CONTACT.email}`} className="hover:text-cyan-300 transition">
              {CONTACT.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
