import React from 'react';
import Button from '../components/ui/Button';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
          <p className="text-slate-500 mb-8">
            Have questions about our API, need agricultural support, or want to contribute to the project? 
            Fill out the form and our team will get back to you shortly.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                <Mail />
              </div>
              <div>
                <h4 className="font-bold">Email</h4>
                <p className="text-slate-500">support@tomatoai.example.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                <Phone />
              </div>
              <div>
                <h4 className="font-bold">Phone</h4>
                <p className="text-slate-500">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                <MapPin />
              </div>
              <div>
                <h4 className="font-bold">Location</h4>
                <p className="text-slate-500">Agricultural Innovation Hub, Silicon Valley, CA</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Message sent!"); }}>
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input required type="text" className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input required type="email" className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea required rows={4} className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent" placeholder="How can we help?"></textarea>
            </div>
            <Button type="submit" className="w-full py-3">Send Message</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
