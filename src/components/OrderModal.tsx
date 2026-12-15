import { useEffect, useState } from 'react';
import { X, MessageCircle, Copy, Check, Phone, FileText } from 'lucide-react';
import {
  PHARMACY_INFO,
  buildWhatsAppMessage,
  buildWhatsAppOrderUrl,
} from '../data/pharmacyData';
import { TRANSLATIONS, type Language } from '../data/translations';

interface OrderModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  initialCategoryId?: string;
  initialItemsText?: string;
  initialCustomerName?: string;
}

export default function OrderModal({
  lang,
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

  const t = TRANSLATIONS[lang].modal;
  const nav = TRANSLATIONS[lang].nav;
  const orderCategories = TRANSLATIONS[lang].products.items.filter(
    (s) => s.id !== 'quick-ordering'
  );

  useEffect(() => {
    if (!isOpen) return;

    const matchedCategory = orderCategories.find(
      (c) => c.id === initialCategoryId
    );
    setSelectedCategories(matchedCategory ? [matchedCategory.title] : []);
    setItemsText(initialItemsText ?? '');
    setCustomerName(initialCustomerName ?? '');
    setWillSendPrescription(initialCategoryId === 'prescription-medicines');
    setPhoneError('');
    setCopied(false);
  }, [isOpen, initialCategoryId, initialItemsText, initialCustomerName, lang]);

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
      setPhoneError(t.phoneError);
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
    lang,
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
            <p className="text-xs font-display font-bold text-[#007D62] tabular-nums">
              {nav.brandFirst} {nav.brandSecond} · {PHARMACY_INFO.phoneDisplay}
            </p>
            <h2
              id="order-modal-title"
              className="font-display text-xl sm:text-2xl font-extrabold text-[#232B27]"
            >
              {t.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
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
              {t.fulfillmentQuestion}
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
                {t.pickupOption}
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
                {t.deliveryOption}
              </button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <span className="block text-xs font-display font-bold uppercase tracking-wider text-[#526058] mb-2">
              {t.categoriesLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {orderCategories.map((category) => {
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
              {t.itemsLabel}
            </label>
            <textarea
              id="modal-items-textarea"
              rows={3}
              value={itemsText}
              onChange={(e) => setItemsText(e.target.value)}
              placeholder={t.itemsPlaceholder}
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
                <FileText
                  className="w-4 h-4 text-[#00876A] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.prescriptionCheck}</span>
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
                {t.nameLabel}
              </label>
              <input
                id="modal-customer-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="w-full bg-white border border-[#C7DBD0] focus:border-[#00A884] focus:ring-2 focus:ring-[#00A884]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#232B27] outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-customer-phone"
                className="block text-xs font-display font-bold uppercase tracking-wider text-[#526058] mb-1.5"
              >
                {t.phoneLabel}
              </label>
              <input
                id="modal-customer-phone"
                type="tel"
                value={customerPhone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder={t.phonePlaceholder}
                className="w-full bg-white border border-[#C7DBD0] focus:border-[#00A884] focus:ring-2 focus:ring-[#00A884]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#232B27] tabular-nums outline-none"
              />
              {phoneError && (
                <p className="text-xs text-[#C93B08] mt-1 font-medium">
                  {phoneError}
                </p>
              )}
            </div>
          </div>

          {fulfillment === 'delivery' && (
            <div>
              <label
                htmlFor="modal-delivery-address"
                className="block text-xs font-display font-bold uppercase tracking-wider text-[#526058] mb-1.5"
              >
                {t.addressLabel}
              </label>
              <input
                id="modal-delivery-address"
                type="text"
                value={areaOrAddress}
                onChange={(e) => setAreaOrAddress(e.target.value)}
                placeholder={t.addressPlaceholder}
                className="w-full bg-white border border-[#C7DBD0] focus:border-[#00A884] focus:ring-2 focus:ring-[#00A884]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#232B27] outline-none"
              />
            </div>
          )}

          {/* Live WhatsApp Message Preview */}
          <div className="bg-[#F6FAF7] border border-[#DCE8E1] rounded-xl p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-display font-bold text-[#526058]">
                {t.previewLabel}
              </span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#00876A] hover:text-[#006952] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.copyText}</span>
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
            <span>
              {t.orCall} {PHARMACY_INFO.phoneDisplay}
            </span>
          </a>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full text-sm font-display font-semibold text-[#526058] hover:text-[#232B27] hover:bg-white transition-colors cursor-pointer"
            >
              {t.cancel}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D94709] hover:bg-[#BF3C05] text-white font-display font-bold text-sm transition-colors duration-150 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.sendWhatsApp}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
