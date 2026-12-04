import { useState } from 'react';
import { BreadCatalogSection } from './components/BreadCatalogSection';
import { CraftAndScheduleSection } from './components/CraftAndScheduleSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LoafDetailModal } from './components/LoafDetailModal';
import { Navbar } from './components/Navbar';
import { PreOrderDrawer } from './components/PreOrderDrawer';
import { WholesaleSection } from './components/WholesaleSection';
import { BreadProduct, SliceOption } from './data/bakeryData';
import {
  BagItem,
  calculateBagTotals,
  removeBagItem,
  updateBagQuantity,
  upsertBagItem,
} from './utils/bakeryLogic';

export default function App() {
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedLoaf, setSelectedLoaf] = useState<BreadProduct | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const totals = calculateBagTotals(bagItems);

  const handleAddToBag = (
    product: BreadProduct,
    sliceOption: SliceOption = 'Whole Loaf',
    quantity = 1
  ) => {
    setBagItems((prev) => upsertBagItem(prev, product, sliceOption, quantity));
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#161614]">
      <Navbar bagCount={totals.itemCount} onOpenBag={() => setIsBagOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <BreadCatalogSection
          onSelectLoaf={(product) => setSelectedLoaf(product)}
          onQuickAdd={(product) => handleAddToBag(product, 'Whole Loaf', 1)}
          recentlyAddedId={recentlyAddedId}
        />
        <CraftAndScheduleSection
          onReserveFromSchedule={(product) => handleAddToBag(product, 'Whole Loaf', 1)}
        />
        <WholesaleSection />
      </main>

      <Footer />

      <LoafDetailModal
        product={selectedLoaf}
        onClose={() => setSelectedLoaf(null)}
        onAddToBag={handleAddToBag}
      />

      <PreOrderDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        onUpdateQuantity={(key, nextQuantity) =>
          setBagItems((prev) => updateBagQuantity(prev, key, nextQuantity))
        }
        onRemoveItem={(key) => setBagItems((prev) => removeBagItem(prev, key))}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
