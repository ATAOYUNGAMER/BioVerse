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

  const baseBtn =
    'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all backdrop-blur-xl';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => toggleFavorite(item)}
          className={`${baseBtn} ${
            fav
              ? 'border-amber-500/60 bg-amber-500/10 text-amber-800 dark:text-amber-200'
              : 'border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:text-blue-700 dark:hover:text-blue-200'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${fav ? 'fill-current' : ''}`} />
          {fav ? t('common.favorited') : t('common.addFavorite')}
        </button>

        <button
          type="button"
          onClick={() => setNoteOpen((v) => !v)}
          className={`${baseBtn} border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:text-blue-700 dark:hover:text-blue-200`}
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
            className={`${baseBtn} border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:text-blue-700 dark:hover:text-blue-200`}
          >
            <GitCompare className="w-3.5 h-3.5" />
            {t('common.compare')}
          </button>
        )}

        <button
          type="button"
          onClick={handleShare}
          className={`${baseBtn} border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:text-blue-700 dark:hover:text-blue-200`}
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
          {copied ? t('common.copied') : t('common.share')}
        </button>
      </div>

      {noteOpen && (
        <form
          onSubmit={handleSaveNote}
          className="rounded-[1.4rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-3 space-y-2"
        >
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            rows={3}
            placeholder={`${item.title} — ...`}
            className="w-full rounded-[1.1rem] border border-slate-900/10 dark:border-white/12 bg-white/80 dark:bg-white/[0.06] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setNoteOpen(false)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.07]"
            >
              {t('common.close')}
            </button>
            <button
              type="submit"
              className="bio-cta px-4 py-1.5 rounded-full text-xs font-semibold text-white"
            >
              {t('common.addNote')}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
