import { useState } from 'react';
import { BookOpen, Plus, Search, MessageCircle, Trash2, X } from 'lucide-react';
import type { BazaarListing, Medium } from '../types.ts';

interface BooksBazaarTabProps {
  medium: Medium;
  listings: BazaarListing[];
  onAddListing: (item: BazaarListing) => void;
  onDeleteListing: (id: string) => void;
}

const EXAM_FILTERS = [
  'All',
  'Class 1–12 (PCM / PCB)',
  'BTech (CSE / ECE / ME)',
  'Govt Exams (DSSSB / SSC)',
  'Govt Exams (UPSC / State PSC)',
  'Careers (NEET / JEE / CA)',
];

export function BooksBazaarTab({
  medium,
  listings,
  onAddListing,
  onDeleteListing,
}: BooksBazaarTabProps) {
  const [cityFilter, setCityFilter] = useState('All');
  const [examFilter, setExamFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState<'all' | 'book' | 'notes'>('all');
  const [searchText, setSearchText] = useState('');
  const [showPostForm, setShowPostForm] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [itemType, setItemType] = useState<'book' | 'notes'>('book');
  const [examCategory, setExamCategory] = useState(EXAM_FILTERS[1]);
  const [city, setCity] = useState('Nawabganj');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState('Good Condition');
  const [sellerName, setSellerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const uniqueCities = [
    'All',
    ...Array.from(new Set(listings.map((item) => item.city.trim()).filter(Boolean))),
  ];

  const filtered = listings.filter((item) => {
    if (cityFilter !== 'All' && item.city.toLowerCase() !== cityFilter.toLowerCase()) return false;
    if (examFilter !== 'All' && item.examCategory !== examFilter) return false;
    if (typeFilter !== 'all' && item.itemType !== typeFilter) return false;
    if (searchText.trim()) {
      const q = searchText.trim().toLowerCase();
      const hay = `${item.title} ${item.city} ${item.examCategory} ${item.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  function handlePostSubmit(e: React.FormEvent) {
    e.preventDefault();
    const numericPrice = Number(price);
    const cleanPhone = whatsapp.replace(/[^0-9]/g, '');
    if (!title.trim() || !city.trim() || Number.isNaN(numericPrice) || numericPrice <= 0 || cleanPhone.length < 10) {
      setFormError(
        medium === 'hi'
          ? 'कृपया शीर्षक, शहर, सही कीमत (₹) और 10 अंकों का WhatsApp नंबर भरें।'
          : 'Please enter a valid title, city, price (₹), and 10+ digit WhatsApp number.'
      );
      return;
    }

    const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

    onAddListing({
      id: `bz-${Date.now()}`,
      title: title.trim(),
      itemType,
      examCategory,
      city: city.trim(),
      price: numericPrice,
      condition: condition.trim() || 'Good',
      whatsapp: formattedPhone,
      sellerName: sellerName.trim() || 'Student Seller',
      description: description.trim() || 'Available for local pickup.',
      postedAt: medium === 'hi' ? 'अभी पोस्ट किया' : 'Just now',
    });

    setTitle('');
    setPrice('');
    setDescription('');
    setFormError(null);
    setShowPostForm(false);
  }

  return (
    <div className="space-y-6">
      {/* Header + Post Button */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {medium === 'hi' ? 'पुरानी किताबें और कॉपी नोट्स बाज़ार' : 'Old Books & Handwritten Notes Bazaar'}
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {medium === 'hi'
                ? 'अपने शहर और परीक्षा के अनुसार कम कीमत में किताबें व नोट्स खरीदें या बेचें'
                : 'Filter used books & handwritten copy notes by City or Exam, post yours, and buy directly on WhatsApp'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowPostForm((prev) => !prev)}
            className="flex items-center gap-2 rounded-xl bg-[#312e81] px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 transition-colors cursor-pointer shrink-0"
          >
            {showPostForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>
              {showPostForm
                ? medium === 'hi' ? 'फॉर्म बंद करें' : 'Close Form'
                : medium === 'hi' ? 'किताब / नोट्स बेचें' : 'Post Book or Notes'}
            </span>
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder={medium === 'hi' ? 'किताब, विषय या शहर खोजें...' : 'Search book title, topic, city...'}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <select
            aria-label="Filter by City"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="lg:col-span-3 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          >
            {uniqueCities.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? (medium === 'hi' ? 'सभी शहर (All Cities)' : 'All Cities') : c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by Exam"
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value)}
            className="lg:col-span-3 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          >
            {EXAM_FILTERS.map((ex) => (
              <option key={ex} value={ex}>
                {ex === 'All' ? (medium === 'hi' ? 'सभी परीक्षाएं (All Exams)' : 'All Exams') : ex}
              </option>
            ))}
          </select>

          <div className="lg:col-span-2 flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-950">
            {(
              [
                { id: 'all', label: medium === 'hi' ? 'सभी' : 'All' },
                { id: 'book', label: medium === 'hi' ? 'किताबें' : 'Books' },
                { id: 'notes', label: medium === 'hi' ? 'नोट्स' : 'Notes' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTypeFilter(t.id)}
                className={`flex-1 rounded-md py-1.5 text-xs font-semibold cursor-pointer ${
                  typeFilter === t.id
                    ? 'bg-white text-[#312e81] shadow-xs dark:bg-slate-800 dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Post Item Form */}
      {showPostForm && (
        <form
          onSubmit={handlePostSubmit}
          className="rounded-2xl border border-indigo-200 bg-white p-6 space-y-4 dark:border-indigo-900/60 dark:bg-slate-900"
        >
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            {medium === 'hi' ? 'नई किताब या हस्तलिखित नोट्स पोस्ट करें' : 'Post Used Book or Handwritten Notes'}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {medium === 'hi' ? 'शीर्षक (Book / Notes Title)' : 'Item Title'}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. DSSSB PRT Complete Guide + Handwritten Pedagogy"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {medium === 'hi' ? 'प्रकार' : 'Type'}
              </label>
              <select
                value={itemType}
                onChange={(e) => setItemType(e.target.value as 'book' | 'notes')}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                <option value="book">{medium === 'hi' ? 'पुरानी किताब (Used Book)' : 'Used Book'}</option>
                <option value="notes">{medium === 'hi' ? 'हस्तलिखित नोट्स (Notes)' : 'Handwritten Notes'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {medium === 'hi' ? 'परीक्षा / श्रेणी' : 'Exam Category'}
              </label>
              <select
                value={examCategory}
                onChange={(e) => setExamCategory(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                {EXAM_FILTERS.filter((e) => e !== 'All').map((ex) => (
                  <option key={ex} value={ex}>
                    {ex}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {medium === 'hi' ? 'शहर (City)' : 'City'}
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Nawabganj, Barabanki"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {medium === 'hi' ? 'कीमत (₹)' : 'Price (₹)'}
              </label>
              <input
                type="number"
                min={1}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="180"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {medium === 'hi' ? 'आपका नाम' : 'Seller Name'}
              </label>
              <input
                type="text"
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {medium === 'hi' ? 'WhatsApp नंबर' : 'WhatsApp Number'}
              </label>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="9876543210"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {medium === 'hi' ? 'स्थिति (Condition)' : 'Condition'}
              </label>
              <input
                type="text"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                placeholder="Like New / Spiral Bound"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {medium === 'hi' ? 'संक्षिप्त विवरण' : 'Short Description'}
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Edition year, subjects covered, or pickup landmark..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          {formError && (
            <p className="text-xs font-medium text-red-600 dark:text-red-400">{formError}</p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-lg bg-[#10b981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600 cursor-pointer"
            >
              {medium === 'hi' ? 'बाज़ार में लिस्ट करें' : 'Publish Listing'}
            </button>
          </div>
        </form>
      )}

      {/* Listings Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <BookOpen className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-300">
            {medium === 'hi'
              ? 'इस फ़िल्टर के लिए कोई किताब या नोट्स नहीं मिले।'
              : 'No books or handwritten notes match these filters yet.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const waText = `Hi ${item.sellerName}, I saw "${item.title}" (₹${item.price}, ${item.city}) on PadhaiPath Books Bazaar. Is it still available?`;
            const waUrl = `https://wa.me/${item.whatsapp}?text=${encodeURIComponent(waText)}`;
            const isUserPosted = !item.id.startsWith('bz-1') && !item.id.startsWith('bz-2') && !item.id.startsWith('bz-3') && !item.id.startsWith('bz-4') && !item.id.startsWith('bz-5');

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.itemType === 'notes'
                        ? medium === 'hi' ? 'हस्तलिखित नोट्स' : 'Handwritten Notes'
                        : medium === 'hi' ? 'पुरानी किताब' : 'Used Book'}
                      <span className="mx-1.5">·</span>
                      {item.city}
                    </p>
                    <span className="font-display text-lg font-bold text-[#312e81] dark:text-emerald-400 font-mono-tabular shrink-0">
                      ₹{item.price}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.examCategory} · {item.condition}
                  </p>

                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="min-w-0 text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {item.sellerName} · {item.postedAt}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {isUserPosted && (
                      <button
                        type="button"
                        onClick={() => onDeleteListing(item.id)}
                        aria-label="Delete listing"
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-red-600 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-lg bg-[#10b981] px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{medium === 'hi' ? 'WhatsApp पर खरीदें' : 'Buy on WhatsApp'}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
