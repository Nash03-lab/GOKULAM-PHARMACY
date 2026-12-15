import { useEffect, useState } from 'react';
import { X, MessageCircle, Copy, Check, Phone, FileText } from 'lucide-react';
import {
  PHARMACY_INFO,
  PRODUCTS_AND_SERVICES,
  buildWhatsAppMessage,
  buildWhatsAppOrderUrl,
} from '../data/pharmacyData';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategoryId?: string;
  initialItemsText?: string;
  initialCustomerName?: string;
}

const ORDER_CATEGORIES = PRODUCTS_AND_SERVICES.filter(
  (s) => s.id !== 'quick-ordering'
);

export default function OrderModal({
  isOpen,
  onClose,
  initialCategoryId,
  initialItemsText,
  initialCustomerName,
}: OrderModalProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [itemsText, setItemsText] = useState('');
  const [willSendPrescription, setWillSendPrescription] = useState(false);
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [areaOrAddress, setAreaOrAddress] = useState('');
  const [copied, setCopied] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const matchedCategory = ORDER_CATEGORIES.find(
      (c) => c.id === initialCategoryId
    );
    setSelectedCategories(matchedCategory ? [matchedCategory.title] : []);
    setItemsText(initialItemsText ?? '');
    setCustomerName(initialCustomerName ?? '');
    setWillSendPrescription(initialCategoryId === 'prescription-medicines');
    setPhoneError('');
    setCopied(false);
  }, [isOpen, initialCategoryId, initialItemsText, initialCustomerName]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleCategory = (title: string) => {
    setSelectedCategories((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handlePhoneChange = (val: string) => {
    setCustomerPhone(val);
    const digitsOnly = val.replace(/\D/g, '');
    if (val.trim() && digitsOnly.length < 10) {
      setPhoneError('Enter a valid 10-digit mobile number');
    } else {
      setPhoneError('');
    }
  };

  const payload = {
    itemsText,
    customerName,
    customerPhone,
    fulfillment,
    areaOrAddress,
    categories: selectedCategories,
    willSendPrescription,
  };

  const formattedMessage = buildWhatsAppMessage(payload);
  const whatsappUrl = buildWhatsAppOrderUrl(payload);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17211C]/60 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl border border-[#DCE8E1] shadow-xl my-auto overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#E7F3EC] px-6 py-5 border-b border-[#D3E5DA] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-display font-bold text-[#007D62]">
              Gokulam Pharmacy · {PHARMACY_INFO.phoneDisplay}
            </p>
            <h2
              id="order-modal-title"
              className="font-display text-xl sm:text-2xl font-extrabold text-[#232B27]"
            >
              Order Medicines via WhatsApp
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order modal"
            className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#232B27] hover:bg-white/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A884]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[76vh] overflow-y-auto">
          {/* Fulfillment Mode Toggle */}
          <div>
            <span className="block text-xs font-display font-bold uppercase tracking-wider text-[#526058] mb-2">
              How would you like to receive your order?
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1 bg-[#F2F7F4] rounded-xl border border-[#DCE8E1]">
              <button
                type="button"
                onClick={() => setFulfillment('pickup')}
                className={`py-2.5 px-4 rounded-lg text-sm font-display font-bold transition-colors cursor-pointer ${
                  fulfillment === 'pickup'
                    ? 'bg-white text-[#1E2925] shadow-sm'
                    : 'text-[#526058] hover:text-[#1E2925]'
                }`}
              >
                Counter Pickup (No Wait)
              </button>
              <button
                type="button"
                onClick={() => setFulfillment('delivery')}
                className={`py-2.5 px-4 rounded-lg text-sm font-display font-bold transition-colors cursor-pointer ${
                  fulfillment === 'delivery'
                    ? 'bg-white text-[#1E2925] shadow-sm'
                    : 'text-[#526058] hover:text-[#1E2925]'
                }`}
              >
                Local Delivery Support
              </button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <span className="block text-xs font-display font-bold uppercase tracking-wider text-[#526058] mb-2">
              Select Categories (Optional)
            </span>
            <div className="flex flex-wrap gap-2">
              {ORDER_CATEGORIES.map((category) => {
                const selected = selectedCategories.includes(category.title);
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => toggleCategory(category.title)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-display font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#00A884] text-white border-[#00A884]'
                        : 'bg-white text-[#2E3833] border-[#D3E5DA] hover:bg-[#F6FAF7]'
                    }`}
                  >
                    {category.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Medicine Details */}
          <div>
            <label
              htmlFor="modal-items-textarea"
              className="block text-xs font-display font-bold uppercase tracking-wider text-[#526058] mb-2"
            >
              Medicines, Quantities or Notes
            </label>
            <textarea
              id="modal-items-textarea"
              rows={3}
              value={itemsText}
              onChange={(e) => setItemsText(e.target.value)}
              placeholder="List medicine names & quantity (e.g., Telma 40 - 1 strip, Crocin 650 - 1 strip, Cetaphil cleanser)"
              className="w-full bg-white border border-[#C7DBD0] focus:border-[#00A884] focus:ring-2 focus:ring-[#00A884]/20 rounded-lg px-4 py-3 text-sm text-[#232B27] placeholder:text-[#73847B] outline-none"
            />
            <label className="mt-2.5 inline-flex items-center gap-2.5 text-sm text-[#2E3833] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={willSendPrescription}
                onChange={(e) => setWillSendPrescription(e.target.checked)}
                className="w-4 h-4 accent-[#00A884] rounded cursor-pointer"
              />
              <span className="inline-flex items-center gap-1.5 font-medium">
                <FileText className="w-4 h-4 text-[#00876A]" aria-hidden="true" />
                I will attach my doctor prescription photo in WhatsApp chat
              </span>
            </label>
          </div>

          {/* Customer Contact Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="modal-customer-name"
                className="block text-xs font-display font-bold uppercase tracking-wider text-[#526058] mb-1.5"
              >
                Your Name
              </label>
              <input
                id="modal-customer-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g., Lakshmi Narayanan"
                className="w-full bg-white border border-[#C7DBD0] focus:border-[#00A884] focus:ring-2 focus:ring-[#00A884]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#232B27] outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-customer-phone"
                className="block text-xs font-display font-bold uppercase tracking-wider text-[#526058] mb-1.5"
              >
                Mobile Number
              </label>
              <input
                id="modal-customer-phone"
                type="tel"
                value={customerPhone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder="e.g., 98410 XXXXX"
                className="w-full bg-white border border-[#C7DBD0] focus:border-[#00A884] focus:ring-2 focus:ring-[#00A884]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#232B27] tabular-nums outline-none"
              />
              {phoneError && (
                <p className="text-xs text-[#C93B08] mt-1 font-medium">{phoneError}</p>
              )}
            </div>
          </div>

          {fulfillment === 'delivery' && (
            <div>
              <label
                htmlFor="modal-delivery-address"
                className="block text-xs font-display font-bold uppercase tracking-wider text-[#526058] mb-1.5"
              >
                Area &amp; Street Landmark (Ponniammanmedu / West Thanigachalam Nagar / Kolathur)
              </label>
              <input
                id="modal-delivery-address"
                type="text"
                value={areaOrAddress}
                onChange={(e) => setAreaOrAddress(e.target.value)}
                placeholder="Door no., street name & nearby landmark"
                className="w-full bg-white border border-[#C7DBD0] focus:border-[#00A884] focus:ring-2 focus:ring-[#00A884]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#232B27] outline-none"
              />
            </div>
          )}

          {/* Live WhatsApp Message Preview */}
          <div className="bg-[#F6FAF7] border border-[#DCE8E1] rounded-xl p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-display font-bold text-[#526058]">
                WhatsApp Message Preview
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#00876A] hover:text-[#006952] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs text-[#2E3833] leading-relaxed">
              {formattedMessage}
            </pre>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 bg-[#F6FAF7] border-t border-[#DCE8E1] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <a
            href={PHARMACY_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 text-sm font-display font-bold text-[#232B27] hover:text-[#00876A] tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#00876A]" aria-hidden="true" />
            <span>Or Call {PHARMACY_INFO.phoneDisplay}</span>
          </a>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full text-sm font-display font-semibold text-[#526058] hover:text-[#232B27] hover:bg-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D94709] hover:bg-[#BF3C05] text-white font-display font-bold text-sm transition-colors duration-150 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Send Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
