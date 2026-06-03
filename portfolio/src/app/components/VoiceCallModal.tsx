import { X, Phone } from 'lucide-react';
import { useState } from 'react';

interface VoiceCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VoiceCallModal({ isOpen, onClose }: VoiceCallModalProps) {
  const [countryCode, setCountryCode] = useState('+91');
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const fullPhoneNumber = `${countryCode}${phone.replace(/\D/g, '')}`;
      
      const response = await fetch('https://hook.us2.make.com/1un31uatsswz3e2j3nhev9ebwgmqjkdl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          callType: 'voiceCall',
          phoneNumber: fullPhoneNumber,
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        setSubmitMessage('Initiating call... You\'ll receive a call from Sree in a few seconds!');
        setTimeout(() => {
          onClose();
          setPhone('');
          setSubmitMessage('');
        }, 3000);
      } else {
        setSubmitMessage('Something went wrong. Please try again.');
      }
    } catch (error) {
      setSubmitMessage('Failed to initiate call. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="relative w-full max-w-md backdrop-blur-2xl bg-gradient-to-br from-slate-900/95 to-slate-800/95 border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-cyan-500/10"></div>

        {/* Header */}
        <div className="relative p-6 border-b border-white/10">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-8 h-8 backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/50 rounded-lg flex items-center justify-center transition-all"
          >
            <X className="w-4 h-4 text-gray-400 hover:text-white" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center">
              <Phone className="w-6 h-6 text-teal-400" />
            </div>
            <div>
              <h3 className="text-2xl text-white">Talk to Sree</h3>
              <p className="text-sm text-gray-400">Get a call from AI assistant</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="relative p-6 space-y-6">
          <div>
            <label className="block text-white mb-3">
              Enter your mobile number
            </label>
            <p className="text-sm text-gray-400 mb-4">
              You'll receive a call from Sree's AI assistant within seconds. Make sure you're ready to answer!
            </p>
            
            <div className="flex gap-3">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="px-4 py-4 backdrop-blur-xl rounded-xl transition-all bg-white/5 border border-white/10 text-white focus:outline-none focus:border-teal-400/50 hover:bg-white/10 hover:border-teal-400/30"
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
                className="flex-1 px-4 py-4 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-teal-400/50 transition-all"
                placeholder="Enter phone number"
              />
            </div>
          </div>

          {/* Submit Message */}
          {submitMessage && (
            <div className={`p-4 rounded-xl text-sm backdrop-blur-xl ${
              submitMessage.includes('Initiating') 
                ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-300' 
                : 'bg-red-500/10 border border-red-500/20 text-red-300'
            }`}>
              {submitMessage}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !phone}
            className="w-full px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white rounded-xl transition-all duration-300 shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 disabled:hover:scale-100 flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Initiating Call...</span>
              </>
            ) : (
              <>
                <Phone className="w-5 h-5" />
                <span>Call Me Now</span>
              </>
            )}
          </button>

          <p className="text-xs text-gray-500 text-center">
            By clicking "Call Me Now", you'll receive an automated call from VAPI voice assistant
          </p>
        </form>
      </div>
    </div>
  );
}
