import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import ContactForm from '@/components/forms/ContactForm';

const contactInfo = [
  { icon: Mail, label: 'Email Us', value: 'support@edneed.com', sub: 'We reply within 24 hours' },
  { icon: Phone, label: 'Call Us', value: '+91 1800 123 4567', sub: 'Mon–Sat, 9AM–6PM IST' },
  { icon: MapPin, label: 'Office', value: 'Bangalore, Karnataka', sub: 'India — 560001' },
  { icon: Clock, label: 'Support Hours', value: '9AM – 6PM', sub: 'Monday to Saturday' },
];

export default function Contact() {
  return (
    <MainLayout>
      <section className="bg-gradient-to-br from-blue-600/5 via-violet-600/5 to-background pt-24 pb-10">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-xl mx-auto">
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Contact Us</span>
            <h1 className="text-3xl lg:text-4xl font-heading font-bold mt-2 mb-3">
              We Are Here to <span className="gradient-text">Help You</span>
            </h1>
            <p className="text-muted-foreground">Have questions? Our support team is available 6 days a week to assist you.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Contact Info Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-xl p-4 text-center hover:shadow-card transition-all"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-xs font-semibold text-muted-foreground mb-1">{item.label}</p>
                <p className="text-sm font-semibold">{item.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xl font-heading font-bold mb-2">Send Us a Message</h2>
              <p className="text-sm text-muted-foreground mb-6">Fill out the form below and we will get back to you within 24 hours.</p>
              <div className="bg-card border border-border rounded-xl p-6">
                <ContactForm />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-primary" />
                  Quick Support Options
                </h3>
                <div className="space-y-3">
                  {[
                    { title: 'Live Chat', desc: 'Chat with our support team', badge: 'Online', color: 'emerald' },
                    { title: 'Help Center', desc: 'Browse 200+ help articles', badge: 'Self-help', color: 'blue' },
                    { title: 'Community Forum', desc: 'Ask the EdNeed community', badge: '2.4M members', color: 'violet' },
                  ].map((opt) => (
                    <div key={opt.title} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-colors">
                      <div>
                        <p className="text-sm font-medium">{opt.title}</p>
                        <p className="text-xs text-muted-foreground">{opt.desc}</p>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full bg-${opt.color}-500/10 text-${opt.color}-600 font-medium`}>
                        {opt.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-violet-700 rounded-xl p-6 text-white">
                <h3 className="font-semibold mb-2">Need Urgent Help?</h3>
                <p className="text-sm text-blue-100 mb-4">For urgent issues regarding your account, payments, or technical problems, call our priority support line.</p>
                <p className="text-xl font-bold">+91 1800 123 4567</p>
                <p className="text-xs text-blue-200 mt-1">Available Mon–Sat, 9AM–6PM IST</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
