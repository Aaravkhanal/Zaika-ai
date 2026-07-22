'use client';

import { X, ExternalLink, ChevronRight } from 'lucide-react';

// --- INTERNAL LOGIC MERGED TO FIX IMPORT ERROR ---

export interface ShoppingService {
  id: string;
  name: string;
  icon: string; // Can be an emoji ('⚡') or a path/URL ('/icons/blinkit.png')
  color: string;
  bgColor: string;
  available: boolean;
  type: 'deeplink' | 'search' | 'url';
  description: string;
}

export const shoppingServices: ShoppingService[] = [
  {
    id: 'blinkit',
    name: 'Blinkit',
    // References file at: public/blinkit.png
    icon: '/blinkit.png',
    color: '#F8CB46',
    bgColor: '#FFF9E5',
    available: true,
    type: 'search',
    description: '10-min delivery'
  },
  {
    id: 'zepto',
    name: 'Zepto',
    // References file at: public/zepto.png
    icon: '/zepto.png', 
    color: '#8B5CF6',
    bgColor: '#F3E8FF',
    available: true,
    type: 'search',
    description: 'Quick delivery'
  },
  {
    id: 'swiggy-instamart',
    name: 'Swiggy Instamart',
    // References file at: public/swiggy.png
    icon: '/swiggy.png',
    color: '#FC8019',
    bgColor: '#FFF4ED',
    available: true,
    type: 'search',
    description: 'Fast grocery'
  },
  {
    id: 'amazon-fresh',
    name: 'Amazon Fresh',
    // References file at: public/amazon.png
    icon: '/amazon.png', 
    color: '#FF9900',
    bgColor: '#FFF3E0',
    available: true,
    type: 'url',
    description: 'Same-day delivery'
  },
  {
    id: 'bigbasket',
    name: 'BigBasket',
    // References file at: public/bigbasket.png
    icon: '/bigbasket.png',
    color: '#84C225',
    bgColor: '#F0FFE0',
    available: true,
    type: 'url',
    description: 'Scheduled delivery'
  },
  {
    id: 'jiomart',
    name: 'JioMart',
    icon: '/jiomart.png',
    color: '#008ECC',
    bgColor: '#E1F5FE',
    available: true,
    type: 'url',
    description: 'Hyperlocal delivery'
  },
  {
    id: 'dealshare',
    name: 'DealShare',
    icon: '/dealshare.png',
    color: '#D61F5E',
    bgColor: '#FCE4EC',
    available: true,
    type: 'url',
    description: 'Budget grocery'
  }
];

export function generateServiceUrlForItem(serviceId: string, item: string): string {
  // Clean the item (remove quantities and measurements)
  const cleanItem = item
    .replace(/\d+\s*(cup|cups|tbsp|tsp|kg|g|gm|gms|ml|l|ltr|piece|pieces|pcs|oz|lb)/gi, '')
    .trim();

  const encodedItem = encodeURIComponent(cleanItem);

  switch (serviceId) {
    case 'blinkit':
      return `https://blinkit.com/s/?q=${encodedItem}`;
    case 'zepto':
      return `https://www.zeptonow.com/search?query=${encodedItem}`;
    case 'amazon-fresh':
      return `https://www.amazon.in/s?k=${encodedItem}&i=amazonfresh`;
    case 'swiggy-instamart':
      return `https://www.swiggy.com/instamart/search?custom_back=true&query=${encodedItem}`;
    case 'bigbasket':
      return `https://www.bigbasket.com/ps/?q=${encodedItem}`;
    case 'jiomart':
      // Corrected URL for JioMart
      return `https://www.jiomart.com/search?q=${encodedItem}`;
    case 'dealshare':
      // Corrected URL for DealShare
      return `https://www.dealshare.in/search?query=${encodedItem}`;
    default:
      return '#';
  }
}

export function getMobileDeepLinkForItem(serviceId: string, item: string): string | null {
  const cleanItem = item
    .replace(/\d+\s*(cup|cups|tbsp|tsp|kg|g|gm|gms|ml|l|ltr|piece|pieces|pcs|oz|lb)/gi, '')
    .trim();

  const encodedItem = encodeURIComponent(cleanItem);

  switch (serviceId) {
    case 'blinkit':
      return `blinkit://search?query=${encodedItem}`;
    case 'zepto':
      return `zepto://search?query=${encodedItem}`;
    case 'swiggy-instamart':
      return `swiggy://instamart/search?query=${encodedItem}`;
    // JioMart and DealShare rely on web wrappers; returning null forces web URL fallback
    default:
      return null;
  }
}

// --- END INTERNAL LOGIC ---

interface OrderItemModalProps {
  item: string;
  isOpen: boolean;
  onClose: () => void;
  onOrderSuccess: (service: string) => void;
}

export default function OrderItemModal({ item, isOpen, onClose, onOrderSuccess }: OrderItemModalProps) {
  if (!isOpen) return null;

  const handleServiceClick = (serviceId: string, serviceName: string) => {
    // Try mobile deep link first
    const deepLink = getMobileDeepLinkForItem(serviceId, item);
    const webUrl = generateServiceUrlForItem(serviceId, item);

    if (deepLink) {
      // Create hidden iframe for deep link attempt
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.src = deepLink;
      document.body.appendChild(iframe);

      // Fall back to web URL after 1.5 seconds
      setTimeout(() => {
        document.body.removeChild(iframe);
        window.open(webUrl, '_blank');
      }, 1500);
    } else {
      // Open web URL directly
      window.open(webUrl, '_blank');
    }

    onOrderSuccess(serviceName);
    onClose();
  };

  // Helper to determine if icon is an image URL or an emoji
  const isImageIcon = (icon: string) => {
    return icon.startsWith('/') || icon.startsWith('http') || icon.includes('.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-white border border-zaika-border rounded-3xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-zaika-border p-6 sticky top-0 z-10">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Order This Item</h2>
              <p className="text-zaika-navy font-black text-xl leading-tight">&quot;{item}&quot;</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-zaika-navy hover:bg-gray-50 rounded-xl transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Services List */}
        <div className="p-6">
          <p className="text-sm text-gray-500 mb-4 font-semibold">
            Select a quick-commerce app to search and order this item:
          </p>

          <div className="space-y-3">
            {shoppingServices.map((service) => (
              <button
                key={service.id}
                onClick={() => handleServiceClick(service.id, service.name)}
                className="w-full p-4 bg-white border border-zaika-border rounded-2xl hover:border-gray-300 hover:shadow-md transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  {/* Brand Color Initials Icon */}
                  <div 
                    className="w-12 h-12 flex items-center justify-center rounded-xl text-white font-black text-xl shrink-0 shadow-sm transition-transform group-hover:scale-105"
                    style={{ backgroundColor: service.color }}
                  >
                    {service.name.charAt(0)}
                  </div>

                  <div className="text-left">
                    <div className="font-bold text-zaika-navy text-base group-hover:text-zaika-primary transition-colors">{service.name}</div>
                    <div className="text-xs text-gray-500 font-medium">{service.description}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-gray-400 group-hover:text-zaika-navy transition-colors">
                  <ExternalLink size={16} />
                  <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>

          {/* Info Box */}
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-100 rounded-2xl">
            <p className="text-xs text-yellow-800 leading-relaxed font-medium">
              <strong>💡 Tip:</strong> The app will open with a search for &quot;{item.replace(/\d+\s*(cup|cups|tbsp|tsp|kg|g|gm|gms|ml|l|ltr|piece|pieces|pcs|oz|lb)/gi, '').trim()}&quot;. 
              You can select the exact brand and add it to your cart.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}