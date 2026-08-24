import type { ReactNode } from 'react';
import type { ActionItem } from '../lib/checklist';
import { CheckIcon } from './icons';

export const CATEGORY_LABEL: Record<ActionItem['category'], string> = {
  nutrition: 'Nutrisi',
  supplement: 'Suplemen',
  prenatal: 'Kontrol',
  safety: 'Keamanan',
  preparation: 'Persiapan'
};

export const CATEGORY_CLASS: Record<ActionItem['category'], string> = {
  nutrition: 'bg-prego-mint text-prego-darkSage',
  supplement: 'bg-prego-lilac text-prego-plum',
  prenatal: 'bg-prego-blush text-prego-plum',
  safety: 'bg-prego-blush text-prego-danger',
  preparation: 'bg-prego-gold/20 text-prego-ink'
};

export function SectionCard({
  title,
  icon,
  children,
  className = ''
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`bg-prego-paper rounded-2xl border border-prego-line shadow-card p-4 ${className}`}>
      <h2 className="flex items-center gap-2 text-sm font-bold text-prego-plum uppercase tracking-wide mb-2">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}

export function ActionCard({
  action,
  completed,
  onToggle,
  disabled = false
}: {
  action: ActionItem;
  completed: boolean;
  onToggle: () => void;
  disabled?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-4 transition-colors ${
        completed ? 'bg-prego-mint border-prego-sage' : 'bg-prego-paper border-prego-line shadow-card'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onToggle}
          disabled={disabled}
          aria-pressed={completed}
          aria-label={`${completed ? 'Batalkan: ' : 'Tandai selesai: '}${action.title}`}
          className={`mt-0.5 w-7 h-7 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prego-plum ${
            completed
              ? 'bg-prego-sage border-prego-sage text-white'
              : 'border-prego-line bg-prego-paper text-transparent hover:border-prego-pink'
          }`}
        >
          <CheckIcon className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${CATEGORY_CLASS[action.category]}`}>
              {CATEGORY_LABEL[action.category]}
            </span>
            {completed && <span className="text-[10px] font-bold text-prego-darkSage">Selesai</span>}
          </div>
          <h3 className="font-semibold text-prego-ink mt-1 leading-snug">{action.title}</h3>
          <p className="text-sm text-prego-muted mt-0.5 leading-relaxed">{action.detail}</p>
        </div>
      </div>
    </div>
  );
}
