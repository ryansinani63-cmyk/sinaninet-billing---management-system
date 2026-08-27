import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Globe, 
  Save, 
  RotateCcw, 
  Image as ImageIcon, 
  HelpCircle, 
  Briefcase, 
  CheckCircle2, 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare,
  Plus,
  Trash2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const WebsiteCMSView: React.FC = () => {
  const { websiteSettings, updateWebsiteSettings } = useApp();
  const [formData, setFormData] = useState(websiteSettings);
  const [savedToast, setSavedToast] = useState(false);
  const [activeTab, setActiveTab] = useState<'GENERAL' | 'HERO' | 'SERVICES' | 'FAQS' | 'TESTIMONIALS'>('GENERAL');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateWebsiteSettings(formData);
    setSavedToast(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    setTimeout(() => setSavedToast(false), 3000);
  };

  const handleAddFaq = () => {
    setFormData({
      ...formData,
      faqs: [
        ...formData.faqs,
        {
          id: `faq_${Date.now()}`,
          question: 'New Frequently Asked Question?',
          answer: 'Please provide a clear answer for customer inquiries.'
        }
      ]
    });
  };

  const handleRemoveFaq = (id: string) => {
    setFormData({
      ...formData,
      faqs: formData.faqs.filter(f => f.id !== id)
    });
  };

  const handleAddTestimonial = () => {
    setFormData({
      ...formData,
      testimonials: [
        ...formData.testimonials,
        {
          id: `test_${Date.now()}`,
          name: 'Customer Name',
          location: 'Namwiwa Town, Kaliro',
          comment: 'SinaniNet provides reliable and fast internet in our area.',
          rating: 5
        }
      ]
    });
  };

  const handleRemoveTestimonial = (id: string) => {
    setFormData({
      ...formData,
      testimonials: formData.testimonials.filter(t => t.id !== id)
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Globe className="w-6 h-6 text-cyan-600" />
            <span>Public Website CMS Manager</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Modify public portal content, contact hotlines, signal booster service descriptions, FAQs, and customer testimonials in real time.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes Live</span>
        </button>
      </div>

      {savedToast && (
        <div className="p-3.5 rounded-xl bg-slate-900 text-cyan-300 text-xs font-bold flex items-center gap-2 shadow-lg border border-slate-800 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Website content updated successfully! Visible on public portal instantly.</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'GENERAL', label: 'Company & Contacts' },
          { id: 'HERO', label: 'Hero & Signal Booster' },
          { id: 'SERVICES', label: 'Services Catalogue' },
          { id: 'FAQS', label: 'FAQs Accordion' },
          { id: 'TESTIMONIALS', label: 'Customer Reviews' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Form Content */}
      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-6">
        {/* TAB 1: GENERAL */}
        {activeTab === 'GENERAL' && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 font-['Outfit'] border-b pb-2">
              Company Branding & Helplines
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Company Name</label>
                <input
                  type="text"
                  value={formData.company_name}
                  onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:border-cyan-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Company Slogan / Tagline</label>
                <input
                  type="text"
                  value={formData.slogan}
                  onChange={(e) => setFormData({ ...formData, slogan: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Primary Hotline</label>
                <input
                  type="text"
                  value={formData.primary_phone}
                  onChange={(e) => setFormData({ ...formData, primary_phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">WhatsApp Hotline</label>
                <input
                  type="text"
                  value={formData.whatsapp_phone}
                  onChange={(e) => setFormData({ ...formData, whatsapp_phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Contact Email</label>
                <input
                  type="email"
                  value={formData.contact_email}
                  onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Physical Headquarters Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
              />
            </div>
          </div>
        )}

        {/* TAB 2: HERO & BOOSTER */}
        {activeTab === 'HERO' && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 font-['Outfit'] border-b pb-2">
              Landing Page Hero & Signal Booster Promo
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Hero Main Title</label>
              <input
                type="text"
                value={formData.hero_title}
                onChange={(e) => setFormData({ ...formData, hero_title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-black focus:border-cyan-600 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Hero Subtitle / Description</label>
              <textarea
                rows={3}
                value={formData.hero_subtitle}
                onChange={(e) => setFormData({ ...formData, hero_subtitle: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
              ></textarea>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3">
              <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                <span>★ Signal Booster Installation Callout Banner</span>
              </h4>
              <p className="text-xs text-amber-800">
                This notice is displayed across public portals and voucher tickets to promote customer premises antenna installations.
              </p>
              <div>
                <label className="block text-[11px] font-bold text-amber-900 uppercase mb-1">Banner Text</label>
                <input
                  type="text"
                  value={formData.booster_promo_text}
                  onChange={(e) => setFormData({ ...formData, booster_promo_text: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-amber-300 bg-white text-xs font-bold text-slate-900 focus:outline-hidden"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SERVICES */}
        {activeTab === 'SERVICES' && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 font-['Outfit'] border-b pb-2">
              Services Catalogue
            </h3>

            <div className="space-y-4">
              {formData.services.map((svc, idx) => (
                <div key={svc.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs uppercase tracking-wider text-cyan-800">Service #{idx + 1}</span>
                    <span className="text-[10px] font-mono text-slate-400">ID: {svc.id}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Service Title</label>
                      <input
                        type="text"
                        value={svc.title}
                        onChange={(e) => {
                          const updated = [...formData.services];
                          updated[idx].title = e.target.value;
                          setFormData({ ...formData, services: updated });
                        }}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold bg-white focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Tagline</label>
                      <input
                        type="text"
                        value={svc.tagline}
                        onChange={(e) => {
                          const updated = [...formData.services];
                          updated[idx].tagline = e.target.value;
                          setFormData({ ...formData, services: updated });
                        }}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Detailed Description</label>
                    <textarea
                      rows={2}
                      value={svc.description}
                      onChange={(e) => {
                        const updated = [...formData.services];
                        updated[idx].description = e.target.value;
                        setFormData({ ...formData, services: updated });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white focus:outline-hidden"
                    ></textarea>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: FAQS */}
        {activeTab === 'FAQS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="text-base font-bold text-slate-900 font-['Outfit']">
                Frequently Asked Questions ({formData.faqs.length})
              </h3>
              <button
                type="button"
                onClick={handleAddFaq}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white font-bold text-xs flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add FAQ Item</span>
              </button>
            </div>

            <div className="space-y-3">
              {formData.faqs.map((faq, idx) => (
                <div key={faq.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2 relative">
                  <button
                    type="button"
                    onClick={() => handleRemoveFaq(faq.id)}
                    className="absolute right-3 top-3 text-rose-500 hover:text-rose-700"
                    title="Remove FAQ"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Question #{idx + 1}</label>
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => {
                        const updated = [...formData.faqs];
                        updated[idx].question = e.target.value;
                        setFormData({ ...formData, faqs: updated });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold bg-white focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Answer</label>
                    <textarea
                      rows={2}
                      value={faq.answer}
                      onChange={(e) => {
                        const updated = [...formData.faqs];
                        updated[idx].answer = e.target.value;
                        setFormData({ ...formData, faqs: updated });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white focus:outline-hidden"
                    ></textarea>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: TESTIMONIALS */}
        {activeTab === 'TESTIMONIALS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="text-base font-bold text-slate-900 font-['Outfit']">
                Customer Testimonials ({formData.testimonials.length})
              </h3>
              <button
                type="button"
                onClick={handleAddTestimonial}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white font-bold text-xs flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Review</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {formData.testimonials.map((t, idx) => (
                <div key={t.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2 relative">
                  <button
                    type="button"
                    onClick={() => handleRemoveTestimonial(t.id)}
                    className="absolute right-3 top-3 text-rose-500 hover:text-rose-700"
                    title="Remove Review"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Customer Name</label>
                      <input
                        type="text"
                        value={t.name}
                        onChange={(e) => {
                          const updated = [...formData.testimonials];
                          updated[idx].name = e.target.value;
                          setFormData({ ...formData, testimonials: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Town / Location</label>
                      <input
                        type="text"
                        value={t.location}
                        onChange={(e) => {
                          const updated = [...formData.testimonials];
                          updated[idx].location = e.target.value;
                          setFormData({ ...formData, testimonials: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Review Comment</label>
                    <textarea
                      rows={2}
                      value={t.comment}
                      onChange={(e) => {
                        const updated = [...formData.testimonials];
                        updated[idx].comment = e.target.value;
                        setFormData({ ...formData, testimonials: updated });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:outline-hidden"
                    ></textarea>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
