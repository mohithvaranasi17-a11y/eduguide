
import React, { useState } from 'react';
import { Category, CollegeData } from '../types';
import { CATEGORIES } from '../constants';
import { EditIcon } from './Icons';

interface AdminPanelProps {
  collegeInfo: Record<Category, CollegeData>;
  onUpdate: (category: Category, content: string) => void;
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ collegeInfo, onUpdate, onClose }) => {
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [tempContent, setTempContent] = useState('');

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setTempContent(collegeInfo[category].content);
  };

  const handleSave = () => {
    if (editingCategory) {
      onUpdate(editingCategory, tempContent);
      setEditingCategory(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">Admin Knowledge Base Manager</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            ✕
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <p className="text-sm text-gray-500 mb-6">
            Update the information below. The AI chatbot uses this data to answer user queries categorized into these topics.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CATEGORIES.map((cat) => (
              <div key={cat} className="border rounded-xl p-4 bg-white hover:border-blue-300 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-blue-700">{cat}</h3>
                  <button 
                    onClick={() => handleEdit(cat)}
                    className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                  >
                    <EditIcon />
                  </button>
                </div>
                <p className="text-sm text-gray-600 line-clamp-3">
                  {collegeInfo[cat].content}
                </p>
                <div className="mt-2 text-[10px] text-gray-400">
                  Last updated: {new Date(collegeInfo[cat].lastUpdated).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {editingCategory && (
          <div className="absolute inset-0 bg-white p-8 flex flex-col z-10">
            <h3 className="text-lg font-bold mb-4">Editing: {editingCategory}</h3>
            <textarea 
              className="flex-1 w-full p-4 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none font-mono text-sm"
              value={tempContent}
              onChange={(e) => setTempContent(e.target.value)}
              placeholder={`Enter updated information for ${editingCategory}...`}
            />
            <div className="mt-6 flex justify-end gap-3">
              <button 
                onClick={() => setEditingCategory(null)}
                className="px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-100 font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 font-medium shadow-lg shadow-blue-200"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
