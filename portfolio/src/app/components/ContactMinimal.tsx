import { Mail, Github, Linkedin, Calendar, X, Clock } from 'lucide-react';
import { useState } from 'react';

export default function ContactMinimal() {
  const [showScheduler, setShowScheduler] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Country codes
  const countryCodes = [
    { code: '+1', country: 'US/CA' },
    { code: '+44', country: 'UK' },
    { code: '+91', country: 'IN' },
    { code: '+61', country: 'AU' },
    { code: '+86', country: 'CN' },
    { code: '+49', country: 'DE' },
    { code: '+33', country: 'FR' },
    { code: '+81', country: 'JP' },
    { code: '+82', country: 'KR' },
    { code: '+65', country: 'SG' },
    { code: '+971', country: 'AE' },
    { code: '+60', country: 'MY' },
  ];

  // Generate available time slots
  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await fetch('https://hook.us2.make.com/1un31uatsswz3e2j3nhev9ebwgmqjkdl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          callType: 'scheduled',
          name,
          email,
          phone: `${countryCode} ${phone}`,
          date: selectedDate,
          time: selectedTime,
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        setSubmitMessage('Meeting scheduled successfully! Check your email for confirmation.');
        setTimeout(() => {
          setShowScheduler(false);
          setName('');
          setEmail('');
          setPhone('');
          setSelectedDate('');
          setSelectedTime('');
          setSubmitMessage('');
        }, 3000);
      } else {
        setSubmitMessage('Something went wrong. Please try again.');
      }
    } catch (error) {
      setSubmitMessage('Failed to schedule. Please try again or email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get minimum date (today)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Get maximum date (30 days from now)
  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    return maxDate.toISOString().split('T')[0];
  };

  return (
    <section id="contact" className="py-40 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Main CTA */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl text-white mb-8 tracking-tight leading-tight">
            Let's Build<br />Something Real
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-16">
            Available for full-time opportunities and select freelance projects.
            If you're looking for someone who can architect, build, and deploy 
            production-ready AI systems — let's talk.
          </p>

          {/* Primary contact */}
          <div className="flex items-center justify-center gap-6 mb-16 flex-wrap">
            <a
              href="mailto:bragadeeshsundararajan@rocketmail.com"
              className="group px-10 py-6 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white rounded-2xl transition-all duration-300 flex items-center gap-4 shadow-2xl shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105"
            >
              <Mail className="w-6 h-6" />
              <span className="text-lg">Email</span>
            </a>

            <button
              onClick={() => setShowScheduler(true)}
              className="px-10 py-6 backdrop-blur-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-teal-400/50 rounded-2xl transition-all duration-300 flex items-center gap-4"
            >
              <Calendar className="w-6 h-6" />
              <span className="text-lg">Schedule Call</span>
            </button>
          </div>

          {/* Availability status */}
          <div className="inline-flex items-center gap-3 px-8 py-4 backdrop-blur-xl bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-16">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-emerald-300 text-lg">Currently available • Q1 2026</span>
          </div>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4 mb-20">
          {[
            { icon: Github, label: 'GitHub', url: 'https://github.com/Brag26' },
            { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/bragadeesh-s-46354051' }
          ].map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-16 h-16 backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/50 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
              aria-label={social.label}
            >
              <social.icon className="w-7 h-7 text-gray-400 group-hover:text-teal-400 transition-colors" />
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-16"></div>

        {/* Footer */}
        <div className="text-center">
          <div className="text-white text-2xl mb-4">Bragadeesh</div>
          <div className="text-gray-400 mb-6">
            Applied AI Prompt Engineer & Automation Builder
          </div>
          <div className="text-gray-600 text-sm">
            © 2026 • Built with production-grade infrastructure
          </div>
        </div>
      </div>

      {/* Scheduler Modal */}
      {showScheduler && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-lg my-8 backdrop-blur-2xl bg-gradient-to-br from-slate-900/95 to-slate-800/95 border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-cyan-500/10"></div>

            {/* Header */}
            <div className="relative p-4 md:p-6 border-b border-white/10">
              <button
                onClick={() => setShowScheduler(false)}
                className="absolute top-4 right-4 w-8 h-8 backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/50 rounded-lg flex items-center justify-center transition-all"
              >
                <X className="w-4 h-4 text-gray-400 hover:text-white" />
              </button>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-teal-400" />
                </div>
                <div>
                  <h3 className="text-xl text-white">Schedule a Call</h3>
                  <p className="text-sm text-gray-400">Discuss your AI project</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="relative p-4 md:p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {/* Name & Email in grid */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white text-sm mb-2">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-4 py-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-teal-400/50 transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-teal-400/50 transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-white text-sm mb-2">Mobile Number</label>
                <div className="flex gap-2">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="px-3 py-3 backdrop-blur-xl rounded-lg transition-all text-sm bg-white/5 border border-white/10 text-white focus:outline-none focus:border-teal-400/50 hover:bg-white/10 hover:border-teal-400/30"
                  >
                    {countryCodes.map((item) => (
                      <option key={item.code} value={item.code} className="bg-slate-800 text-white">
                        {item.code} ({item.country})
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="flex-1 px-4 py-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-teal-400/50 transition-all"
                    placeholder="555-000-0000"
                  />
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-white text-sm mb-2">Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={getMinDate()}
                  max={getMaxDate()}
                  required
                  className="w-full px-4 py-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400/50 transition-all"
                />
              </div>

              {/* Time Slots */}
              <div>
                <label className="block text-white text-sm mb-2">Time (IST)</label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`px-3 py-2 backdrop-blur-xl rounded-lg transition-all text-xs ${
                        selectedTime === time
                          ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white border border-teal-400/50'
                          : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:border-teal-400/30'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Message */}
              {submitMessage && (
                <div className={`p-3 rounded-lg text-sm backdrop-blur-xl ${
                  submitMessage.includes('success') 
                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-300' 
                    : 'bg-red-500/10 border border-red-500/20 text-red-300'
                }`}>
                  {submitMessage}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || !selectedDate || !selectedTime || !name || !email || !phone}
                className="w-full px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white text-sm rounded-lg transition-all duration-300 shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 disabled:hover:scale-100"
              >
                {isSubmitting ? 'Scheduling...' : 'Confirm Meeting'}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}