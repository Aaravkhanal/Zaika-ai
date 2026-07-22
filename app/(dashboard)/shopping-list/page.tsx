'use client';

import { useEffect, useState } from 'react';
import {
  ShoppingCart,
  Plus,
  Trash2,
  Check,
  Download,
  FileText,
  Image as ImageIcon,
  ShoppingBag,
} from 'lucide-react';
import ZaikaAiButton from '@/components/ui/ZaikaAiButton';
import Toast from '@/components/ui/Toast';
import { useToast } from '@/app/hooks/useToast';
import OrderItemModal from '@/components/ui/OrderItemModal';
import { motion, AnimatePresence } from 'framer-motion';

const loadScript = (src: string) => {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
    document.body.appendChild(script);
  });
};

function escapeHtml(input: string) {
  return String(input)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export default function ShoppingListPage() {
  const [items, setItems] = useState<string[]>([]);
  const [newItem, setNewItem] = useState('');
  const [loading, setLoading] = useState(true);
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [exportLoading, setExportLoading] = useState(false);
  const [selectedItemToOrder, setSelectedItemToOrder] = useState<string | null>(null);
  const { toasts, showToast, removeToast } = useToast();

  useEffect(() => {
    fetchList();
  }, []);

  const fetchList = async () => {
    try {
      const res = await fetch('/api/shopping-list');
      const data = await res.json();
      setItems(data.items || []);
    } catch (error) {
      showToast('Failed to load shopping list', 'error');
    } finally {
      setLoading(false);
    }
  };

  const addItem = async () => {
    if (!newItem.trim()) return;
    try {
      const res = await fetch('/api/shopping-list', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ item: newItem.trim() })
      });
      const data = await res.json();
      setItems(data.items);
      setNewItem('');
      showToast(`Added "${newItem}" to your list!`, 'success');
    } catch (error) {
      showToast('Failed to add item', 'error');
    }
  };

  const removeItem = async (item: string) => {
    try {
      const res = await fetch(`/api/shopping-list?item=${encodeURIComponent(item)}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      setItems(data.items);
      setCheckedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(item);
        return newSet;
      });
      showToast('Item removed', 'info');
    } catch (error) {
      showToast('Failed to remove item', 'error');
    }
  };

  const toggleCheck = (item: string) => {
    setCheckedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(item)) {
        newSet.delete(item);
      } else {
        newSet.add(item);
      }
      return newSet;
    });
  };

  const clearCompleted = () => {
    checkedItems.forEach(item => removeItem(item));
    showToast('Cleared completed items', 'success');
  };

  const handleOrderClick = (item: string) => {
    setSelectedItemToOrder(item);
  };

  const handleOrderSuccess = (serviceName: string) => {
    showToast(`Opening ${serviceName}...`, 'success');
  };

  const downloadPDF = async () => {
    if (items.length === 0) {
      showToast('Your shopping list is empty!', 'error');
      return;
    }
    setExportLoading(true);

    try {
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');

      // @ts-ignore
      const { jsPDF } = window.jspdf;
      // @ts-ignore
      const html2canvas = window.html2canvas;

      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'fixed';
      tempDiv.style.left = '-9999px';
      tempDiv.style.top = '0';
      tempDiv.style.width = '600px';
      tempDiv.style.background = 'white';
      tempDiv.style.padding = '0';
      tempDiv.style.boxSizing = 'border-box';

      tempDiv.innerHTML = `
        <div style="font-family: Arial, sans-serif; background: white; padding: 40px; border: 4px solid #101827; border-radius: 24px; margin: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
          <div style="text-align: center; margin-bottom: 30px; border-bottom: 2px solid #E5E7EB; padding-bottom: 20px;">
            <h1 style="font-size: 32px; font-weight: 900; color: #101827; margin: 0;">Zaika AI</h1>
            <p style="font-size: 14px; color: #FF4545; font-weight: bold; margin: 5px 0 0 0; text-transform: uppercase; letter-spacing: 1px;">Smart Shopping List</p>
          </div>
          
          <div style="margin-bottom: 30px;">
            <p style="font-size: 14px; color: #6B7280; font-weight: bold; margin: 0 0 10px 0;">Generated on ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <h3 style="font-size: 18px; font-weight: 800; color: #101827; margin: 0;">🛒 ${items.length} items to purchase</h3>
          </div>

          <div style="background: #FAFAF7; border: 1px solid #E5E7EB; border-radius: 16px; padding: 20px; margin-bottom: 30px;">
            ${items.map((item, idx) => `
              <div style="display: flex; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #E5E7EB; padding-bottom: 8px;">
                <div style="width: 18px; height: 18px; border: 2px solid #101827; border-radius: 4px; margin-right: 12px; flex-shrink: 0; background: ${checkedItems.has(item) ? '#FF4545' : 'white'};"></div>
                <div style="font-size: 16px; font-weight: 600; color: #101827; text-decoration: ${checkedItems.has(item) ? 'line-through' : 'none'}; opacity: ${checkedItems.has(item) ? '0.5' : '1'};">${escapeHtml(item)}</div>
              </div>
            `).join('')}
          </div>

          <div style="text-align: center; color: #9CA3AF; font-size: 11px; font-weight: bold; padding-top: 10px; border-top: 1px dashed #E5E7EB;">
            Cook Smarter. Eat Happier. &copy; ${new Date().getFullYear()} Zaika AI.
          </div>
        </div>
      `;

      document.body.appendChild(tempDiv);
      await new Promise(r => setTimeout(r, 200));

      const canvas = await html2canvas(tempDiv, {
        backgroundColor: '#fff',
        scale: 2,
        logging: false,
        useCORS: true,
        width: 640
      });

      document.body.removeChild(tempDiv);

      const imgData = canvas.toDataURL('image/png');
      const imgWidthPx = canvas.width;
      const imgHeightPx = canvas.height;

      const pdfWidth = 210;
      const pdfHeight = (imgHeightPx * pdfWidth) / imgWidthPx;

      const doc = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: [pdfWidth, pdfHeight]
      });

      doc.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      doc.save(`zaika-shopping-list.pdf`);

      showToast('PDF downloaded successfully!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to generate PDF', 'error');
    } finally {
      setExportLoading(false);
    }
  };

  const downloadImage = async () => {
    if (items.length === 0) {
      showToast('Your shopping list is empty!', 'error');
      return;
    }
    setExportLoading(true);

    try {
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
      // @ts-ignore
      const html2canvas = window.html2canvas;

      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'fixed';
      tempDiv.style.left = '-9999px';
      tempDiv.style.top = '0';
      tempDiv.style.width = '600px';
      tempDiv.style.background = 'white';
      tempDiv.style.padding = '0';
      tempDiv.style.boxSizing = 'border-box';

      tempDiv.innerHTML = `
        <div style="font-family: Arial, sans-serif; background: white; padding: 40px; border: 4px solid #101827; border-radius: 24px; margin: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
          <div style="text-align: center; margin-bottom: 30px; border-bottom: 2px solid #E5E7EB; padding-bottom: 20px;">
            <h1 style="font-size: 32px; font-weight: 900; color: #101827; margin: 0;">Zaika AI</h1>
            <p style="font-size: 14px; color: #FF4545; font-weight: bold; margin: 5px 0 0 0; text-transform: uppercase; letter-spacing: 1px;">Smart Shopping List</p>
          </div>
          
          <div style="margin-bottom: 30px;">
            <p style="font-size: 14px; color: #6B7280; font-weight: bold; margin: 0 0 10px 0;">Generated on ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <h3 style="font-size: 18px; font-weight: 800; color: #101827; margin: 0;">🛒 ${items.length} items to purchase</h3>
          </div>

          <div style="background: #FAFAF7; border: 1px solid #E5E7EB; border-radius: 16px; padding: 20px; margin-bottom: 30px;">
            ${items.map((item, idx) => `
              <div style="display: flex; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #E5E7EB; padding-bottom: 8px;">
                <div style="width: 18px; height: 18px; border: 2px solid #101827; border-radius: 4px; margin-right: 12px; flex-shrink: 0; background: ${checkedItems.has(item) ? '#FF4545' : 'white'};"></div>
                <div style="font-size: 16px; font-weight: 600; color: #101827; text-decoration: ${checkedItems.has(item) ? 'line-through' : 'none'}; opacity: ${checkedItems.has(item) ? '0.5' : '1'};">${escapeHtml(item)}</div>
              </div>
            `).join('')}
          </div>

          <div style="text-align: center; color: #9CA3AF; font-size: 11px; font-weight: bold; padding-top: 10px; border-top: 1px dashed #E5E7EB;">
            Cook Smarter. Eat Happier. &copy; ${new Date().getFullYear()} Zaika AI.
          </div>
        </div>
      `;

      document.body.appendChild(tempDiv);
      await new Promise(r => setTimeout(r, 200));

      const canvas = await html2canvas(tempDiv, {
        backgroundColor: '#fff',
        scale: 2,
        logging: false,
        useCORS: true,
        width: 640
      });

      document.body.removeChild(tempDiv);

      canvas.toBlob((blob: Blob | null) => {
        if (!blob) {
          showToast('Failed to generate image', 'error');
          return;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `zaika-shopping-list.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('Image downloaded successfully!', 'success');
      }, 'image/png');
    } catch (err) {
      console.error(err);
      showToast('Failed to generate image', 'error');
    } finally {
      setExportLoading(false);
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemAnim = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center pt-24" suppressHydrationWarning>
        <div className="w-20 h-20 bg-white rounded-3xl shadow-sm border border-zaika-border flex items-center justify-center mb-6 animate-pulse">
          <ShoppingCart size={32} className="text-gray-300" />
        </div>
        <p className="text-xl font-bold text-zaika-navy">Loading your list...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-24 space-y-12" suppressHydrationWarning>
      {toasts.map(toast => (
        <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => removeToast(toast.id)} />
      ))}

      <OrderItemModal
        item={selectedItemToOrder || ''}
        isOpen={selectedItemToOrder !== null}
        onClose={() => setSelectedItemToOrder(null)}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <ShoppingCart className="text-zaika-primary" size={32} />
            <h1 className="text-3xl md:text-5xl font-black text-zaika-navy tracking-tight">Shopping List</h1>
          </div>
          <p className="text-xl text-gray-500 font-medium">Never forget an ingredient again.</p>
        </div>

        {items.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={downloadPDF}
              disabled={exportLoading}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-zaika-border rounded-xl text-sm font-bold text-zaika-navy hover:bg-gray-50 transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
            >
              <FileText size={16} className="text-red-500" />
              <span>Export PDF</span>
            </button>
            <button
              onClick={downloadImage}
              disabled={exportLoading}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-zaika-border rounded-xl text-sm font-bold text-zaika-navy hover:bg-gray-50 transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
            >
              <ImageIcon size={16} className="text-blue-500" />
              <span>Export Image</span>
            </button>
          </div>
        )}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Add Item */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-1">
          <div className="bg-white rounded-3xl shadow-subtle border border-zaika-border p-6 sm:p-8 sticky top-24">
            <h2 className="text-xl font-bold text-zaika-navy mb-4 flex items-center gap-2">
              <Plus className="text-zaika-primary" size={20} />
              Add Item
            </h2>

            <input
              type="text"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addItem()}
              placeholder="e.g. Tomatoes, Olive Oil..."
              className="w-full px-4 py-3 bg-gray-50 border border-zaika-border rounded-xl focus:outline-none focus:ring-2 focus:ring-zaika-primary mb-4 font-medium text-zaika-navy"
            />

            <ZaikaAiButton onClick={addItem} icon={Plus} disabled={!newItem.trim()} className="w-full justify-center shadow-sm">
              Add to List
            </ZaikaAiButton>

            {/* Stats */}
            <div className="mt-8 pt-8 border-t border-zaika-border">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-gray-50 rounded-2xl p-4">
                  <div className="text-3xl font-black text-zaika-navy">{items.length}</div>
                  <div className="text-xs text-gray-500 font-bold uppercase mt-1">Total</div>
                </div>
                <div className="bg-green-50 rounded-2xl p-4">
                  <div className="text-3xl font-black text-green-600">{checkedItems.size}</div>
                  <div className="text-xs text-green-600 font-bold uppercase mt-1">Done</div>
                </div>
              </div>

              {checkedItems.size > 0 && (
                <button
                  onClick={clearCompleted}
                  className="w-full mt-4 px-4 py-3 bg-white text-red-600 font-bold border border-red-200 rounded-xl hover:bg-red-50 transition-colors shadow-sm"
                >
                  Clear Completed
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right Column: List */}
        <div className="lg:col-span-2 space-y-4">
          {items.length === 0 ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center bg-white/50 border-2 border-dashed border-zaika-border rounded-3xl p-16 text-center h-full">
              <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-zaika-border flex items-center justify-center mb-6">
                <ShoppingCart size={32} className="text-gray-300" />
              </div>
              <h2 className="text-2xl font-black text-zaika-navy mb-2">Your list is empty</h2>
              <p className="text-gray-500 max-w-sm">Add items manually or generate a recipe to automatically populate your list!</p>
            </motion.div>
          ) : (
            <motion.div variants={container} initial="hidden" animate="show" className="space-y-3">
              <AnimatePresence>
                {items.map((item) => {
                  const isChecked = checkedItems.has(item);
                  return (
                    <motion.div
                      key={item}
                      variants={itemAnim}
                      exit={{ opacity: 0, x: -20, height: 0, marginTop: 0 }}
                      className={`bg-white rounded-2xl shadow-sm border border-zaika-border transition-all flex items-center p-4 gap-4 group ${
                        isChecked ? 'opacity-60 bg-gray-50' : 'hover:shadow-md'
                      }`}
                    >
                      <button
                        onClick={() => toggleCheck(item)}
                        className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors flex-shrink-0 ${
                          isChecked ? 'bg-zaika-primary border-zaika-primary' : 'bg-white border-gray-300 group-hover:border-zaika-primary'
                        }`}
                      >
                        {isChecked && <Check size={14} className="text-white font-black" />}
                      </button>

                      <span className={`flex-1 text-zaika-navy font-bold ${isChecked ? 'line-through text-gray-400' : ''}`}>
                        {item}
                      </span>

                      <button
                        onClick={() => handleOrderClick(item)}
                        className="px-4 py-2 bg-yellow-50 text-yellow-700 font-bold rounded-xl hover:bg-yellow-100 transition-colors flex items-center gap-2 opacity-0 group-hover:opacity-100 sm:opacity-100"
                      >
                        <ShoppingBag size={16} />
                        <span className="hidden sm:inline text-xs">Order</span>
                      </button>

                      <button
                        onClick={() => removeItem(item)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100 sm:opacity-100"
                      >
                        <Trash2 size={18} />
                      </button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}