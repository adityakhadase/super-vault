'use client';

import { FileText, Folder, Lock, X } from 'lucide-react';

type CodeForm = {
  currentCode: string;
  newCode: string;
  confirmCode: string;
};

type CodeFeedback = {
  error?: string;
  success?: string;
};

export function SecretCodeModals({
  isSecretCodeModalOpen,
  onCloseSecretCodeModal,
  changeCodeVaultType,
  onCloseChangeCodeModal,
  hasFolderCode,
  hasNotepadCode,
  folderCodeForm,
  setFolderCodeForm,
  notepadCodeForm,
  setNotepadCodeForm,
  folderCodeFeedback,
  notepadCodeFeedback,
  savingCodeType,
  onSaveVaultCode,
}: {
  isSecretCodeModalOpen: boolean;
  onCloseSecretCodeModal: () => void;
  changeCodeVaultType: 'folder' | 'notepad' | null;
  onCloseChangeCodeModal: () => void;
  hasFolderCode: boolean;
  hasNotepadCode: boolean;
  folderCodeForm: CodeForm;
  setFolderCodeForm: React.Dispatch<React.SetStateAction<CodeForm>>;
  notepadCodeForm: CodeForm;
  setNotepadCodeForm: React.Dispatch<React.SetStateAction<CodeForm>>;
  folderCodeFeedback: CodeFeedback;
  notepadCodeFeedback: CodeFeedback;
  savingCodeType: 'folder' | 'notepad' | null;
  onSaveVaultCode: (type: 'folder' | 'notepad', e: React.FormEvent) => void;
}) {
  return (
    <>
      {isSecretCodeModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onCloseSecretCodeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="secret-code-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-[var(--d-border)] bg-[var(--d-card)] p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Lock className="size-4 text-[var(--d-heading)]" aria-hidden />
                  <h2 id="secret-code-modal-title" className="text-lg font-semibold text-[var(--d-heading)]">
                    Secret Vaults
                  </h2>
                </div>
                <p className="text-xs text-[var(--d-muted)]">
                  Set two different codes (min 4 characters) to unlock your Secret Folder and Secret Notepad from the search bar.
                </p>
              </div>
              <button
                type="button"
                onClick={onCloseSecretCodeModal}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[var(--d-muted)] hover:text-[var(--d-heading)] hover:bg-[var(--d-surface)] transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Card 1: Secret Folder Code */}
            <div className="rounded-2xl border border-[var(--d-border)] bg-[var(--d-card-inner)] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Folder className="size-4 text-[var(--d-heading)]" aria-hidden />
                  <h3 className="text-sm font-semibold text-[var(--d-heading)]">Secret Folder Code</h3>
                </div>
                <span
                  className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                    hasFolderCode
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : 'bg-[var(--d-surface)] text-[var(--d-muted)]'
                  }`}
                >
                  {hasFolderCode ? 'Configured' : 'Not Set'}
                </span>
              </div>
              <form onSubmit={(e) => onSaveVaultCode('folder', e)} className="space-y-2.5">
                {hasFolderCode && (
                  <input
                    type="password"
                    value={folderCodeForm.currentCode}
                    onChange={(e) =>
                      setFolderCodeForm((prev) => ({ ...prev, currentCode: e.target.value }))
                    }
                    placeholder="Current folder code"
                    className="w-full h-10 px-3 rounded-xl border border-[var(--d-border)] bg-[var(--d-card)] text-sm text-[var(--d-heading)] outline-none focus:ring-2 focus:ring-zinc-900/20"
                    required
                  />
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="password"
                    minLength={4}
                    value={folderCodeForm.newCode}
                    onChange={(e) =>
                      setFolderCodeForm((prev) => ({ ...prev, newCode: e.target.value }))
                    }
                    placeholder="New code (min 4 chars)"
                    className="w-full h-10 px-3 rounded-xl border border-[var(--d-border)] bg-[var(--d-card)] text-sm text-[var(--d-heading)] outline-none focus:ring-2 focus:ring-zinc-900/20"
                    required
                  />
                  <input
                    type="password"
                    minLength={4}
                    value={folderCodeForm.confirmCode}
                    onChange={(e) =>
                      setFolderCodeForm((prev) => ({ ...prev, confirmCode: e.target.value }))
                    }
                    placeholder="Confirm code"
                    className="w-full h-10 px-3 rounded-xl border border-[var(--d-border)] bg-[var(--d-card)] text-sm text-[var(--d-heading)] outline-none focus:ring-2 focus:ring-zinc-900/20"
                    required
                  />
                </div>
                {folderCodeFeedback.error && (
                  <p className="text-xs font-medium text-red-500">{folderCodeFeedback.error}</p>
                )}
                {folderCodeFeedback.success && (
                  <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {folderCodeFeedback.success}
                  </p>
                )}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingCodeType === 'folder'}
                    className="h-9 px-4 rounded-xl bg-black hover:bg-zinc-800 text-white text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {savingCodeType === 'folder'
                      ? 'Saving...'
                      : hasFolderCode
                      ? 'Update Folder Code'
                      : 'Save Folder Code'}
                  </button>
                </div>
              </form>
            </div>

            {/* Card 2: Secret Notepad Code */}
            <div className="rounded-2xl border border-[var(--d-border)] bg-[var(--d-card-inner)] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FileText className="size-4 text-[var(--d-heading)]" aria-hidden />
                  <h3 className="text-sm font-semibold text-[var(--d-heading)]">Secret Notepad Code</h3>
                </div>
                <span
                  className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                    hasNotepadCode
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : 'bg-[var(--d-surface)] text-[var(--d-muted)]'
                  }`}
                >
                  {hasNotepadCode ? 'Configured' : 'Not Set'}
                </span>
              </div>
              <form onSubmit={(e) => onSaveVaultCode('notepad', e)} className="space-y-2.5">
                {hasNotepadCode && (
                  <input
                    type="password"
                    value={notepadCodeForm.currentCode}
                    onChange={(e) =>
                      setNotepadCodeForm((prev) => ({ ...prev, currentCode: e.target.value }))
                    }
                    placeholder="Current notepad code"
                    className="w-full h-10 px-3 rounded-xl border border-[var(--d-border)] bg-[var(--d-card)] text-sm text-[var(--d-heading)] outline-none focus:ring-2 focus:ring-zinc-900/20"
                    required
                  />
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="password"
                    minLength={4}
                    value={notepadCodeForm.newCode}
                    onChange={(e) =>
                      setNotepadCodeForm((prev) => ({ ...prev, newCode: e.target.value }))
                    }
                    placeholder="New code (min 4 chars)"
                    className="w-full h-10 px-3 rounded-xl border border-[var(--d-border)] bg-[var(--d-card)] text-sm text-[var(--d-heading)] outline-none focus:ring-2 focus:ring-zinc-900/20"
                    required
                  />
                  <input
                    type="password"
                    minLength={4}
                    value={notepadCodeForm.confirmCode}
                    onChange={(e) =>
                      setNotepadCodeForm((prev) => ({ ...prev, confirmCode: e.target.value }))
                    }
                    placeholder="Confirm code"
                    className="w-full h-10 px-3 rounded-xl border border-[var(--d-border)] bg-[var(--d-card)] text-sm text-[var(--d-heading)] outline-none focus:ring-2 focus:ring-zinc-900/20"
                    required
                  />
                </div>
                {notepadCodeFeedback.error && (
                  <p className="text-xs font-medium text-red-500">{notepadCodeFeedback.error}</p>
                )}
                {notepadCodeFeedback.success && (
                  <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {notepadCodeFeedback.success}
                  </p>
                )}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingCodeType === 'notepad'}
                    className="h-9 px-4 rounded-xl bg-black hover:bg-zinc-800 text-white text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {savingCodeType === 'notepad'
                      ? 'Saving...'
                      : hasNotepadCode
                      ? 'Update Notepad Code'
                      : 'Save Notepad Code'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {changeCodeVaultType && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onCloseChangeCodeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-[var(--d-border)] bg-[var(--d-card)] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-[var(--d-heading)]">
                {changeCodeVaultType === 'folder'
                  ? 'Change Secret Folder Code'
                  : 'Change Secret Notepad Code'}
              </h2>
              <button
                type="button"
                onClick={onCloseChangeCodeModal}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[var(--d-muted)] hover:text-[var(--d-heading)] hover:bg-[var(--d-surface)] transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {(() => {
              const isFolder = changeCodeVaultType === 'folder';
              const form = isFolder ? folderCodeForm : notepadCodeForm;
              const setForm = isFolder ? setFolderCodeForm : setNotepadCodeForm;
              const feedback = isFolder ? folderCodeFeedback : notepadCodeFeedback;
              const alreadySet = isFolder ? hasFolderCode : hasNotepadCode;

              return (
                <form
                  onSubmit={(e) => onSaveVaultCode(changeCodeVaultType, e)}
                  className="space-y-3"
                >
                  {alreadySet && (
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-[var(--d-text)]">
                        Current Code
                      </label>
                      <input
                        type="password"
                        value={form.currentCode}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, currentCode: e.target.value }))
                        }
                        placeholder="Enter current code"
                        className="w-full h-10 px-3.5 rounded-xl border border-[var(--d-border)] bg-[var(--d-card-inner)] text-sm text-[var(--d-heading)] outline-none focus:ring-2 focus:ring-zinc-900/20"
                        required
                      />
                    </div>
                  )}
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-[var(--d-text)]">
                      New Code
                    </label>
                    <input
                      type="password"
                      minLength={4}
                      value={form.newCode}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, newCode: e.target.value }))
                      }
                      placeholder="Minimum 4 characters"
                      className="w-full h-10 px-3.5 rounded-xl border border-[var(--d-border)] bg-[var(--d-card-inner)] text-sm text-[var(--d-heading)] outline-none focus:ring-2 focus:ring-zinc-900/20"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-[var(--d-text)]">
                      Confirm Code
                    </label>
                    <input
                      type="password"
                      minLength={4}
                      value={form.confirmCode}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, confirmCode: e.target.value }))
                      }
                      placeholder="Re-enter new code"
                      className="w-full h-10 px-3.5 rounded-xl border border-[var(--d-border)] bg-[var(--d-card-inner)] text-sm text-[var(--d-heading)] outline-none focus:ring-2 focus:ring-zinc-900/20"
                      required
                    />
                  </div>
                  {feedback.error && (
                    <p className="text-xs font-medium text-red-500">{feedback.error}</p>
                  )}
                  {feedback.success && (
                    <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {feedback.success}
                    </p>
                  )}
                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={onCloseChangeCodeModal}
                      className="h-9 px-4 rounded-xl border border-[var(--d-border)] text-xs font-medium text-[var(--d-text)] hover:bg-[var(--d-surface)] transition-colors cursor-pointer"
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      disabled={savingCodeType === changeCodeVaultType}
                      className="h-9 px-4 rounded-xl bg-black hover:bg-zinc-800 text-white text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {savingCodeType === changeCodeVaultType ? 'Saving...' : 'Update Code'}
                    </button>
                  </div>
                </form>
              );
            })()}
          </div>
        </div>
      )}
    </>
  );
}
