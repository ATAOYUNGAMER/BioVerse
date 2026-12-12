import React, { useState } from 'react';
import { Bookmark, Check, GitCompare, Share2, StickyNote } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import type { FavoriteRef } from '../utils/storage';

interface DetailActionBarProps {
  item: FavoriteRef;
  shareHash: string;
  allowCompare?: boolean;
}

export const DetailActionBar: React.FC<DetailActionBarProps> = ({ item, shareHash, allowCompare = false }) => {
  const { isFavorite, toggleFavorite, addNote, showToast, t, navigate, setCompareSlot, compareIds } = useBioverse();
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [copied, setCopied] = useState(false);

  const fav = isFavorite(item.id);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}${shareHash}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      showToast(t('common.copied'));
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(shareUrl);
    }
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addNote(item.title, noteText, item.id, item.title);
    setNoteText('');
    setNoteOpen(false);
    showToast(`${t('tools.notes')} ✓`);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => toggleFavorite(item)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
            fav
              ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${fav ? 'fill-current' : ''}`} />
          {fav ? t('common.favorited') : t('common.addFavorite')}
        </button>

        <button
          type="button"
          onClick={() => setNoteOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
        >
          <StickyNote className="w-3.5 h-3.5" />
          {t('common.addNote')}
        </button>

        {allowCompare && (
          <button
            type="button"
            onClick={() => {
              if (compareIds[0] !== item.id) {
                setCompareSlot(1, item.id);
              }
              navigate('tools', 'compare');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
            <GitCompare className="w-3.5 h-3.5" />
            {t('common.compare')}
          </button>
        )}

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
          {copied ? t('common.copied') : t('common.share')}
        </button>
      </div>

      {noteOpen && (
        <form
          onSubmit={handleSaveNote}
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-3 space-y-2"
        >
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            rows={3}
            placeholder={`${item.title} — ...`}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setNoteOpen(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300"
            >
              {t('common.close')}
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
            >
              {t('common.addNote')}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
