import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import { MessageSquare, MapPin, Mail, Phone, Facebook, Instagram, Linkedin } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <>
      <PageHeader 
        title="Get in Touch" 
        subtitle="Have questions about our courses or batches? Our team is here to help you."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />
      
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Left Column: Contact Info */}
            <div className="space-y-12">
              <div>
                <SectionHeading title="Contact Information" />
                <p className="text-text-muted mb-8">
                  Visit our center or reach out to us via phone or email. We are open from 8:00 AM to 8:00 PM (Monday to Saturday).
                </p>

                <div className="space-y-6">
                  {/* Head Office */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-text-primary text-lg mb-1">Head Office</h4>
                      <p className="text-text-muted text-sm leading-relaxed mb-2">
                        A-37, Sarai Extension, Near Kailash Dev Hotel,<br />
                        Adarsh Nagar, Delhi - 110033
                      </p>
                      <p className="font-medium text-primary text-sm">+91 93111 57206, +91 99531 57206</p>
                    </div>
                  </div>

                  {/* Branch Office */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-text-primary text-lg mb-1">Branch Office</h4>
                      <p className="text-text-muted text-sm leading-relaxed mb-2">
                        Gali No. 14, Bhatta Road, Swaroop Nagar,<br />
                        Delhi - 110042
                      </p>
                      <p className="font-medium text-accent text-sm">+91 99538 12682, +91 98735 38266</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 shrink-0">
                      <Mail size={24} />
                    </div>
                    <div className="flex items-center">
                      <p className="text-text-muted font-medium">iqthesmartclass@gmail.com</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex gap-4">
                  <a href="https://facebook.com/iqthesmartclassdelhi" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:-translate-y-1 transition-transform">
                    <Facebook size={20} className="fill-current" />
                  </a>
                  <a href="https://instagram.com/iqthesmartclass" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#E4405F] text-white flex items-center justify-center hover:-translate-y-1 transition-transform">
                    <Instagram size={20} />
                  </a>
                  <a href="https://in.linkedin.com/in/i-q-the-smart-class-01240a160" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#0A66C2] text-white flex items-center justify-center hover:-translate-y-1 transition-transform">
                    <Linkedin size={20} className="fill-current" />
                  </a>
                  <a href="https://api.whatsapp.com/send/?phone=+919311157206" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:-translate-y-1 transition-transform">
                    <MessageSquare size={20} />
                  </a>
                </div>
              </div>

              {/* Map Embed */}
              <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden shadow-inner">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14000.320493631951!2d77.159333!3d28.73289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d01b1e6a1a1db%3A0xf6a55dbb70e7a177!2sIQ%20THE%20SMART%20CLASS!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="IQ The Smart Class Location"
                ></iframe>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="bg-gray-50 p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 pointer-events-none opacity-5">
                <MessageSquare size={120} />
              </div>
              <h3 className="text-2xl font-bold text-text-primary mb-2 relative z-10">Send us a Message</h3>
              <p className="text-text-muted mb-8 relative z-10">Use the form below to send your enquiry. We aim to respond within 24 hours.</p>
              
              <div className="relative z-10">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
