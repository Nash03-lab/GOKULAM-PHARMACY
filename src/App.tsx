/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TrustStrip from './components/TrustStrip';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';
import type { Language } from './data/translations';

interface OrderModalState {
  isOpen: boolean;
  categoryId?: string;
  itemsText?: string;
  customerName?: string;
}

const LANG_STORAGE_KEY = 'gokulam_pharmacy_lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ta' ? 'ta' : 'en';
    } catch {
      return 'en';
    }
  });

  const [modalState, setModalState] = useState<OrderModalState>({
    isOpen: false,
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [lang]);

  const handleOpenOrderModal = (
    categoryId?: string,
    itemsText?: string,
    customerName?: string
  ) => {
    setModalState({
      isOpen: true,
      categoryId,
      itemsText,
      customerName,
    });
  };

  const handleCloseOrderModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#232B27]">
      <Header
        lang={lang}
        onChangeLang={setLang}
        onOpenOrderModal={() => handleOpenOrderModal()}
      />

      <main className="flex-1">
        <HeroSection lang={lang} onOpenOrderModal={handleOpenOrderModal} />
        <TrustStrip lang={lang} />
        <AboutSection
          lang={lang}
          onOpenOrderModal={() => handleOpenOrderModal()}
        />
        <ProductsSection
          lang={lang}
          onOpenOrderModal={handleOpenOrderModal}
        />
      </main>

      <Footer lang={lang} onOpenOrderModal={() => handleOpenOrderModal()} />

      <OrderModal
        lang={lang}
        isOpen={modalState.isOpen}
        onClose={handleCloseOrderModal}
        initialCategoryId={modalState.categoryId}
        initialItemsText={modalState.itemsText}
        initialCustomerName={modalState.customerName}
      />
    </div>
  );
}
