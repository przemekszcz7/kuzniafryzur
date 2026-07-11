import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, MessageSquare, Calendar, Sparkles, Check, Copy } from 'lucide-react';
import { SERVICES, Service } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

export default function BookingModal({ isOpen, onClose, preselectedServiceId }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(preselectedServiceId || 's1');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync selected service if changed from props
  React.useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('539 682 723');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const selectedServiceObj = SERVICES.find(s => s.id === serviceId);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            {/* Elegant header banner */}
            <div className="relative bg-neutral-950 p-6 text-white">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 rounded-full p-1 text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                id="close-booking-modal"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-2 text-rose-gold text-xs font-semibold uppercase tracking-widest mb-1">
                <Sparkles className="h-3 w-3" />
                <span>Rezerwacja Premium</span>
              </div>
              <h3 className="font-serif text-2xl tracking-wide">Umów wyjątkową wizytę</h3>
              <p className="text-white/70 text-xs mt-1">
                Wybierz dogodną metodę rezerwacji lub wyślij szybki formularz.
              </p>
            </div>

            {/* Content Area */}
            <div className="max-h-[80vh] overflow-y-auto p-6">
              {/* Fast Contact Options */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <a
                  href="tel:539682723"
                  className="flex flex-col items-center justify-center p-4 rounded-xl border border-rose-light bg-rose-soft/40 hover:bg-rose-soft transition-all text-center group"
                >
                  <div className="p-2.5 rounded-full bg-rose-light text-rose-dark group-hover:scale-110 transition-transform mb-2">
                    <Phone className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-medium text-neutral-800">Zadzwoń teraz</span>
                  <span className="text-[10px] text-neutral-500 mt-0.5 font-mono">539 682 723</span>
                </a>

                <button
                  onClick={handleCopyPhone}
                  className="flex flex-col items-center justify-center p-4 rounded-xl border border-neutral-100 bg-neutral-50 hover:bg-neutral-100/70 transition-all text-center group cursor-pointer"
                >
                  <div className="p-2.5 rounded-full bg-neutral-200/60 text-neutral-700 group-hover:scale-110 transition-transform mb-2">
                    {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                  </div>
                  <span className="text-xs font-medium text-neutral-800">
                    {copied ? 'Skopiowano!' : 'Skopiuj numer'}
                  </span>
                  <span className="text-[10px] text-neutral-500 mt-0.5 font-mono">Do szybkiego zapisu</span>
                </button>
              </div>

              <div className="relative flex py-2 items-center mb-6">
                <div className="flex-grow border-t border-neutral-100"></div>
                <span className="flex-shrink mx-4 text-[10px] text-neutral-400 font-semibold uppercase tracking-wider">
                  lub wyślij zapytanie
                </span>
                <div className="flex-grow border-t border-neutral-100"></div>
              </div>

              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">
                      Twoje Imię i Nazwisko <span className="text-rose-gold">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="np. Anna Kowalska"
                      className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-rose-gold focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">
                      Numer Telefonu <span className="text-rose-gold">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="np. 500 600 700"
                      className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-rose-gold focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Service Selector */}
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">
                      Wybierz usługę
                    </label>
                    <select
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-rose-gold focus:outline-none bg-white transition-colors"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 mb-1">
                        Preferowana data
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-rose-gold focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 mb-1">
                        Sugerowana godzina
                      </label>
                      <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-rose-gold focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1">
                      Uwagi do wizyty (opcjonalnie)
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="np. długość włosów, specjalne życzenia"
                      rows={2}
                      className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-rose-gold focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Consent Checkbox */}
                  <div className="flex items-start gap-2 pt-1">
                    <input
                      type="checkbox"
                      required
                      id="consent"
                      defaultChecked
                      className="mt-0.5 rounded border-neutral-300 text-rose-gold focus:ring-rose-gold"
                    />
                    <label htmlFor="consent" className="text-[10px] text-neutral-500 leading-tight">
                      Wyrażam zgodę na kontakt telefoniczny w celu potwierdzenia terminu rezerwacji w salonie Kuźnia Fryzur Angela.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-xl bg-neutral-950 py-3 text-sm font-medium text-white hover:bg-neutral-900 transition-colors flex items-center justify-center gap-2 disabled:bg-neutral-400 cursor-pointer mt-2"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Wysyłanie prośby...
                      </span>
                    ) : (
                      <>
                        <Calendar className="h-4 w-4" />
                        <span>Wyślij zapytanie o termin</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-6 text-center"
                >
                  <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-serif text-xl text-neutral-900 mb-2">Zapytanie zostało wysłane!</h4>
                  <p className="text-sm text-neutral-600 mb-6 max-w-sm mx-auto">
                    Dziękujemy, <strong className="font-semibold">{name}</strong>. Angelika lub Kasia skontaktują się z Tobą telefonicznie pod numerem <strong className="font-semibold">{phone}</strong> w celu ostatecznego potwierdzenia terminu.
                  </p>

                  <div className="bg-rose-soft/50 rounded-xl p-4 text-left border border-rose-light max-w-sm mx-auto mb-6">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-rose-dark block mb-1">
                      Podsumowanie prośby
                    </span>
                    <div className="text-xs text-neutral-800 space-y-1">
                      <p><strong>Usługa:</strong> {selectedServiceObj?.name}</p>
                      {date && <p><strong>Data:</strong> {date}</p>}
                      {time && <p><strong>Godzina:</strong> {time}</p>}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setName('');
                      setPhone('');
                      setNotes('');
                      setDate('');
                      setTime('');
                      onClose();
                    }}
                    className="px-6 py-2 border border-neutral-200 rounded-lg text-xs font-medium text-neutral-600 hover:bg-neutral-50 transition-colors"
                  >
                    Zamknij okno
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
