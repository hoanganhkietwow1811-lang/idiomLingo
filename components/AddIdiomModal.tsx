import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { Button } from './Button';
import { Idiom } from '../types';

interface AddIdiomModalProps {
  onClose: () => void;
  onAdd: (idiom: Idiom) => void;
}

export const AddIdiomModal: React.FC<AddIdiomModalProps> = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    idiom: '',
    meaningVi: '',
    explanationVi: '',
    exampleEn: '',
    exampleVi: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newIdiom: Idiom = {
      id: `user-${Date.now()}`,
      category: 'User Added' as any,
      ...formData
    };
    onAdd(newIdiom);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="text-2xl font-extrabold text-slate-700">Add Custom Idiom</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={28} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          <div>
            <label className="block text-slate-500 font-bold text-sm mb-1">Idiom / Slang (English)</label>
            <input 
              required
              className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-green-400 outline-none"
              placeholder="e.g., Spill the tea"
              value={formData.idiom}
              onChange={e => setFormData({...formData, idiom: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-slate-500 font-bold text-sm mb-1">Meaning (Vietnamese)</label>
            <input 
              required
              className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-green-400 outline-none"
              placeholder="e.g., Kể chuyện drama"
              value={formData.meaningVi}
              onChange={e => setFormData({...formData, meaningVi: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-slate-500 font-bold text-sm mb-1">Casual Explanation</label>
            <textarea 
              required
              rows={2}
              className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-green-400 outline-none resize-none"
              placeholder="Explain it like a friend..."
              value={formData.explanationVi}
              onChange={e => setFormData({...formData, explanationVi: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label className="block text-slate-500 font-bold text-sm mb-1">Example (EN)</label>
                <input 
                  required
                  className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-green-400 outline-none"
                  placeholder="Sentence example"
                  value={formData.exampleEn}
                  onChange={e => setFormData({...formData, exampleEn: e.target.value})}
                />
             </div>
             <div>
                <label className="block text-slate-500 font-bold text-sm mb-1">Example (VI)</label>
                <input 
                  required
                  className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-green-400 outline-none"
                  placeholder="Vietnamese translation"
                  value={formData.exampleVi}
                  onChange={e => setFormData({...formData, exampleVi: e.target.value})}
                />
             </div>
          </div>

          <div className="pt-4">
            <Button type="submit" fullWidth className="!bg-green-500 !shadow-[0_4px_0_0_#15803d]">
              <Plus size={20} /> Add to Collection
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};