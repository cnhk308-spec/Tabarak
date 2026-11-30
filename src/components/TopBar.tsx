import React from 'react';
import { FolderOpen, FolderSearch, Loader2 } from 'lucide-react';
import { UNIVERSITY_LOGO_DATA_URL } from '../assets/universityLogo';

export type AppView = 'workspace' | 'ledger';

interface TopBarProps {
  activeView: AppView;
  onChangeView: (view: AppView) => void;
  onTriggerFolderScan: () => void;
  onChangeSavedFolder?: () => void;
  savedFolderName?: string | null;
  isFolderScanning?: boolean;
  folderScanLabel?: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onChangeView,
  onTriggerFolderScan,
  onChangeSavedFolder,
  savedFolderName,
  isFolderScanning = false,
  folderScanLabel,
}) => {
  const isLedgerActive = activeView === 'ledger';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 min-h-16 py-2">
        {/* Zone 1: University Emblem + Brand Wordmark */}
        <a
          href="#workspace"
          onClick={(e) => {
            e.preventDefault();
            onChangeView('workspace');
          }}
          className="inline-flex items-center gap-3 font-brand text-lg sm:text-[22px] font-extrabold text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-900"
        >
          <img
            src={UNIVERSITY_LOGO_DATA_URL}
            alt="شعار جامعة جابر بن حيان للعلوم الطبية والصيدلانية"
            className="h-11 w-11 sm:h-12 sm:w-12 rounded-full border border-slate-200 bg-white object-contain p-0.5 shadow-2xs shrink-0"
          />
          <span>قارئ الكتب الرسمية</span>
        </a>

        {/* Zone 2: Automated Folder-to-Excel + Ledger Button */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center">
            <button
              type="button"
              onClick={onTriggerFolderScan}
              disabled={isFolderScanning}
              title={
                savedFolderName
                  ? `مسح المجلد المحفوظ (${savedFolderName}) واستخراج الكتب إلى Excel تلقائياً`
                  : 'اختيار مجلد لمرة واحدة لاستخراج الكتب الرسمية وتنزيل Excel تلقائياً'
              }
              className={`inline-flex min-h-[40px] items-center gap-2 bg-emerald-700 px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-800 disabled:opacity-75 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                savedFolderName && onChangeSavedFolder && !isFolderScanning
                  ? 'rounded-r-lg'
                  : 'rounded-lg'
              }`}
            >
              {isFolderScanning ? (
                <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
              ) : (
                <FolderSearch className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isFolderScanning
                  ? folderScanLabel || 'جاري المسح...'
                  : savedFolderName
                  ? `مسح «${savedFolderName}» → Excel`
                  : 'مسح مجلد → Excel'}
              </span>
            </button>

            {savedFolderName && onChangeSavedFolder && !isFolderScanning && (
              <button
                type="button"
                onClick={onChangeSavedFolder}
                title="تغيير المجلد المحفوظ"
                aria-label="تغيير المجلد المحفوظ"
                className="inline-flex min-h-[40px] items-center justify-center rounded-l-lg border-r border-emerald-600 bg-emerald-700 px-2.5 text-white hover:bg-emerald-800 cursor-pointer"
              >
                <FolderOpen className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onChangeView(isLedgerActive ? 'workspace' : 'ledger')}
            className={`ledger-glow-btn inline-flex min-h-[40px] items-center justify-center rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 ${
              isLedgerActive ? 'ring-2 ring-blue-300' : ''
            }`}
          >
            <span className="relative z-10">سجل الكتب</span>
          </button>
        </div>
      </div>
    </header>
  );
};
