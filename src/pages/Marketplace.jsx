import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, ShoppingBag, X, MessageCircle, Bookmark, MapPin, Pencil, Trash2 } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { SearchBar } from '../components/SearchBar';
import { CategoryTabs } from '../components/CategoryTabs';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { UserAvatar } from '../components/UserAvatar';
import { ImageUploader } from '../components/ImageUploader';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { BottomSheet } from '../components/BottomSheet';
import { Select } from '../components/ui/Select';
import { ErrorState } from '../components/ErrorState';
import { MarketplaceSkeleton } from '../components/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

const SALE_TABS = ['All', 'For Sale', 'Free'];
const PRODUCT_CATEGORIES = [
  'All',
  'Furniture',
  'Electronics',
  'Home & Garden',
  'Clothing',
  'Vehicles',
  'Baby & Kids',
  'Tools',
  'Other',
];

export default function Marketplace() {
  const navigate = useNavigate();
  const {
    user,
    listings,
    createListing,
    editListing,
    deleteListing,
    toggleSaveListing,
    startConversation,
  } = useApp();
  const { isLoading, isError, error, retry } = useResource('marketplace');

  const [saleFilter, setSaleFilter] = useState('All');
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Create / Edit modal state
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [isFree, setIsFree] = useState(false);
  const [itemCategory, setItemCategory] = useState('Furniture');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [images, setImages] = useState([]);

  const filteredListings = useMemo(() => {
    const q = search.trim().toLowerCase();
    return listings.filter((item) => {
      if (saleFilter === 'For Sale' && item.isFree) return false;
      if (saleFilter === 'Free' && !item.isFree) return false;
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.neighborhood.toLowerCase().includes(q)
      );
    });
  }, [listings, saleFilter, category, search]);

  const selectedItem = listings.find((i) => i.id === selectedItemId) || null;

  const openCreateForm = () => {
    setEditingItem(null);
    setTitle('');
    setPrice('');
    setIsFree(false);
    setItemCategory('Furniture');
    setDescription('');
    setLocation(user?.neighborhood || 'Maplewood Heights');
    setImages([]);
    setFormOpen(true);
  };

  const openEditForm = (item) => {
    setEditingItem(item);
    setTitle(item.title);
    setPrice(item.isFree ? '0' : String(item.price));
    setIsFree(item.isFree);
    setItemCategory(item.category);
    setDescription(item.description);
    setLocation(item.location);
    setImages(item.images || []);
    setSelectedItemId(null);
    setFormOpen(true);
  };

  const handlePublish = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editingItem) {
      editListing(editingItem.id, {
        title: title.trim(),
        price: isFree ? 0 : Number(price) || 0,
        isFree: Boolean(isFree) || Number(price) === 0,
        category: itemCategory,
        description: description.trim(),
        location: location.trim(),
        images: images.length > 0 ? images : editingItem.images,
      });
    } else {
      createListing({
        title,
        price,
        isFree,
        category: itemCategory,
        description,
        location,
        images,
      });
    }
    setFormOpen(false);
  };

  const handleMessageSeller = (item) => {
    const convId = startConversation({
      participantId: item.sellerId,
      participantName: item.sellerName,
      participantAvatar: item.sellerAvatar,
      neighborhood: item.neighborhood,
      initialMessage: `Hi ${item.sellerName.split(' ')[0]}! Is "${item.title}" still available?`,
    });
    setSelectedItemId(null);
    navigate('/messages', { state: { activeConvId: convId } });
  };

  return (
    <MobileLayout
      noScroll
      headerProps={{
        title: 'For Sale & Free',
        showBack: true,
        showNeighborhood: true,
        rightAction: (
          <button
            type="button"
            onClick={openCreateForm}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#00B246] text-white text-xs font-bold hover:bg-[#00943A] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Sell</span>
          </button>
        ),
      }}
    >
      {isLoading ? (
        <MarketplaceSkeleton />
      ) : isError ? (
        <div className="h-full flex flex-col justify-center px-4 py-2.5">
          <ErrorState
            title="Unable to load listings"
            description={error || 'We couldn’t load marketplace items right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
        <div className="shrink-0">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search furniture, bikes, free items..."
          />
        </div>

        <div className="flex gap-2 shrink-0">
          {SALE_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSaleFilter(tab)}
              className={`flex-1 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                saleFilter === tab
                  ? 'bg-[#1D232A] text-white'
                  : 'bg-white border border-[#E5E8EB] text-[#4B5563]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="shrink-0">
          <CategoryTabs
            tabs={PRODUCT_CATEGORIES}
            activeTab={category}
            onChange={setCategory}
          />
        </div>

        <div className="flex-1 min-h-0 flex flex-col justify-between gap-2 overflow-hidden">
          {filteredListings.length === 0 ? (
            <EmptyState
              icon={ShoppingBag}
              title="No listings found"
              description="Try adjusting your filters or post an item to sell or give away."
              actionLabel="Create Listing"
              onAction={openCreateForm}
            />
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              {filteredListings.slice(0, 4).map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  onSelect={(it) => {
                    setGalleryIdx(0);
                    setSelectedItemId(it.id);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      )}

      {/* Product Details Sheet */}
      <BottomSheet isOpen={Boolean(selectedItem)} onClose={() => setSelectedItemId(null)}>
        {selectedItem && (
          <>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E8EB] shrink-0">
              <span className="text-xs font-bold text-[#00B246]">{selectedItem.category}</span>
              <button
                type="button"
                onClick={() => setSelectedItemId(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F3F5F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1">
              <div className="relative bg-[#F3F5F7]">
                <img
                  src={selectedItem.images?.[galleryIdx] || selectedItem.images?.[0]}
                  alt={selectedItem.title}
                  className="w-full h-52 object-cover"
                />
                {selectedItem.images?.length > 1 && (
                  <div className="flex gap-1.5 justify-center py-2 bg-white border-b border-[#E5E8EB]">
                    {selectedItem.images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setGalleryIdx(idx)}
                        className={`w-12 h-10 rounded-lg overflow-hidden border-2 cursor-pointer ${
                          galleryIdx === idx ? 'border-[#00B246]' : 'border-transparent opacity-60'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-4 space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-[#1D232A]">{selectedItem.title}</h2>
                    <p className="text-lg font-extrabold text-[#00B246] mt-0.5">
                      {selectedItem.isFree ? 'FREE' : `$${selectedItem.price}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSaveListing(selectedItem.id)}
                    className={`px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1 cursor-pointer ${
                      selectedItem.savedByMe
                        ? 'border-[#00B246] bg-[#E8F8EE] text-[#008A37]'
                        : 'border-[#E5E8EB] text-[#1D232A]'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${selectedItem.savedByMe ? 'fill-[#00B246]' : ''}`} />
                    <span>{selectedItem.savedByMe ? 'Saved' : 'Save'}</span>
                  </button>
                </div>

                <p className="text-xs text-[#646E78] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#00B246]" />
                  <span>{selectedItem.location} · {selectedItem.neighborhood} · {selectedItem.listedAt}</span>
                </p>

                <p className="text-sm text-[#4B5563] leading-relaxed">{selectedItem.description}</p>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#F3F5F7]">
                  <div className="flex items-center gap-2.5">
                    <UserAvatar src={selectedItem.sellerAvatar} name={selectedItem.sellerName} size="md" />
                    <div>
                      <p className="text-xs font-bold text-[#1D232A]">{selectedItem.sellerName}</p>
                      <p className="text-[11px] text-[#646E78]">{selectedItem.neighborhood}</p>
                    </div>
                  </div>
                  {selectedItem.sellerId === user?.id && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditForm(selectedItem)}
                        className="p-2 rounded-full bg-white text-[#1D232A] hover:bg-[#E5E8EB] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(selectedItem.id)}
                        className="p-2 rounded-full bg-white text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {selectedItem.sellerId !== user?.id && (
              <div className="p-3.5 border-t border-[#E5E8EB] bg-white shrink-0">
                <button
                  type="button"
                  onClick={() => handleMessageSeller(selectedItem)}
                  className="w-full py-3 rounded-full bg-[#00B246] text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#00943A] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Message Seller</span>
                </button>
              </div>
            )}
          </>
        )}
      </BottomSheet>

      {/* Create / Edit Listing Sheet */}
      <BottomSheet isOpen={formOpen} onClose={() => setFormOpen(false)}>
        <form onSubmit={handlePublish} className="flex flex-col max-h-full overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#E5E8EB] shrink-0">
            <h3 className="text-sm font-bold text-[#1D232A]">
              {editingItem ? 'Edit Listing' : 'Create Listing'}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F3F5F7] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 overflow-y-auto space-y-3.5">
            <ImageUploader images={images} onChange={setImages} maxImages={3} label="Upload product images" />

            <div>
              <label className="block text-xs font-semibold text-[#1D232A] mb-1">Product title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Solid Wood Bookshelf"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm focus:outline-none focus:ring-1 focus:ring-[#00B246]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 items-end">
              <div>
                <label className="block text-xs font-semibold text-[#1D232A] mb-1">Price ($)</label>
                <input
                  type="number"
                  min="0"
                  disabled={isFree}
                  value={isFree ? '0' : price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="45"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm disabled:opacity-50 focus:outline-none focus:ring-1 focus:ring-[#00B246]"
                />
              </div>
              <label className="flex items-center gap-2 py-2.5 px-3 rounded-xl bg-[#F3F5F7] text-xs font-semibold text-[#1D232A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFree}
                  onChange={(e) => setIsFree(e.target.checked)}
                  className="accent-[#00B246] w-4 h-4"
                />
                <span>List for Free</span>
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D232A] mb-1">Category</label>
              <Select
                value={itemCategory}
                onChange={setItemCategory}
                options={PRODUCT_CATEGORIES.filter((c) => c !== 'All')}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D232A] mb-1">Pickup location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Maplewood Heights"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm focus:outline-none focus:ring-1 focus:ring-[#00B246]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D232A] mb-1">Description</label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Condition, dimensions, porch pickup details..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#00B246]"
              />
            </div>
          </div>

          <div className="p-3.5 border-t border-[#E5E8EB] shrink-0">
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#00B246] text-white text-sm font-bold hover:bg-[#00943A] cursor-pointer"
            >
              {editingItem ? 'Save Changes' : 'Publish Listing'}
            </button>
          </div>
        </form>
      </BottomSheet>

      <ConfirmationModal
        isOpen={Boolean(confirmDeleteId)}
        title="Delete listing?"
        message="This item will be permanently removed from the neighborhood marketplace."
        confirmLabel="Delete"
        destructive
        onConfirm={() => {
          deleteListing(confirmDeleteId);
          setConfirmDeleteId(null);
          setSelectedItemId(null);
        }}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </MobileLayout>
  );
}
