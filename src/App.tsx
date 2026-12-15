/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TrustStrip from './components/TrustStrip';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';

interface OrderModalState {
  isOpen: boolean;
  categoryId?: string;
  itemsText?: string;
  customerName?: string;
}

export default function App() {
  const [modalState, setModalState] = useState<OrderModalState>({
    isOpen: false,
  });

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
      <Header onOpenOrderModal={() => handleOpenOrderModal()} />

      <main className="flex-1">
        <HeroSection onOpenOrderModal={handleOpenOrderModal} />
        <TrustStrip />
        <AboutSection onOpenOrderModal={() => handleOpenOrderModal()} />
        <ProductsSection onOpenOrderModal={handleOpenOrderModal} />
      </main>

      <Footer onOpenOrderModal={() => handleOpenOrderModal()} />

      <OrderModal
        isOpen={modalState.isOpen}
        onClose={handleCloseOrderModal}
        initialCategoryId={modalState.categoryId}
        initialItemsText={modalState.itemsText}
        initialCustomerName={modalState.customerName}
      />
    </div>
  );
}
