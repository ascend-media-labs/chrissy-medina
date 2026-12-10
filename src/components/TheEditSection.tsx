import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowDown,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Search,
  UserCheck,
  X,
} from 'lucide-react';
import { THE_EDIT_CONTENT } from '../data/brandContent';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface TheEditSectionProps {
  showArchive?: boolean;
}

type ArchiveIssue = (typeof THE_EDIT_CONTENT.archive.issues)[number];

export const TheEditSection: React.FC<TheEditSectionProps> = ({
  showArchive = false,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');
  const [noticeMessage, setNoticeMessage] = useState('');
  const [avatarError, setAvatarError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIssue, setSelectedIssue] = useState<ArchiveIssue | null>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const archiveRef = useRef<HTMLDivElement>(null);

  const ITEMS_PER_PAGE = 6;

  useEffect(() => {
    if (!selectedIssue) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIssue(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIssue]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setError('Please enter a valid email address (e.g., name@company.com).');
      return;
    }

    setError('');
    setNoticeMessage('');
    setSubscribedEmail(trimmed);
  };

  const focusSubscribeInput = (contextNote: string) => {
    setNoticeMessage(contextNote);
    emailInputRef.current?.focus();
  };

  const handleBrowseIssues = () => {
    if (showArchive && archiveRef.current) {
      archiveRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    focusSubscribeInput(
      'New issues of The Edit are sent straight to subscribers by email—enter your address to receive upcoming editions.'
    );
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredIssues = THE_EDIT_CONTENT.archive.issues.filter((issue) => {
    if (!normalizedQuery) return true;
    return (
      issue.title.toLowerCase().includes(normalizedQuery) ||
      issue.date.toLowerCase().includes(normalizedQuery)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filteredIssues.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const visibleIssues = filteredIssues.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setCurrentPage(clamped);
    archiveRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="the-edit"
      aria-labelledby="the-edit-heading"
      className="bg-[#FAF9F6] border-b border-[#064C49]/10"
    >
      {/* Top Newsletter Hero Block (Shown on both Home and The Edit) */}
      <div className="py-3 sm:py-4">
        <div className="w-full px-3 sm:px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: The Edit Editorial Overview */}
            <div className="lg:col-span-6 text-left">
              <h2
                id="the-edit-heading"
                className="font-serif font-medium text-[#064C49] leading-[1.08] tracking-[-0.02em] mb-4"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                {THE_EDIT_CONTENT.titleLead}{' '}
                <em className="italic font-normal text-[#B88A32]">
                  {THE_EDIT_CONTENT.titleAccent}
                </em>
              </h2>

              <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-[#233837] max-w-xl mb-6">
                {THE_EDIT_CONTENT.description}
              </p>

              {/* Action Links */}
              <div className="flex flex-wrap items-center gap-6 mb-5">
                <button
                  type="button"
                  onClick={() =>
                    focusSubscribeInput(
                      'Enter your email in the newsletter box to join The Edit directly.'
                    )
                  }
                  className="inline-flex min-h-[38px] items-center border-b border-[#B88A32] pb-0.5 text-[14.5px] font-medium text-[#064C49] hover:text-[#B88A32] transition-colors"
                >
                  {THE_EDIT_CONTENT.primaryLinkLabel}
                </button>

                <button
                  type="button"
                  onClick={handleBrowseIssues}
                  className="inline-flex min-h-[38px] items-center gap-1.5 border-b border-[#B88A32] pb-0.5 text-[14.5px] font-medium text-[#064C49] hover:text-[#B88A32] transition-colors"
                >
                  <span>{THE_EDIT_CONTENT.secondaryLinkLabel}</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#B88A32]" aria-hidden="true" />
                </button>
              </div>

              {noticeMessage && (
                <p className="mb-4 text-[13px] font-medium text-[#064C49] bg-white border border-[#B88A32]/35 px-3.5 py-2 rounded-md max-w-lg">
                  {noticeMessage}
                </p>
              )}

              <p className="text-[13.5px] text-[#233837] mb-2">
                {THE_EDIT_CONTENT.byline}
              </p>

              <p className="text-[13.5px] text-[#233837]">
                {THE_EDIT_CONTENT.contactPrompt}{' '}
                <a
                  href={`mailto:${THE_EDIT_CONTENT.contactEmail}`}
                  className="font-medium text-[#064C49] underline decoration-[#B88A32]/75 underline-offset-4 hover:text-[#B88A32] transition-colors"
                >
                  {THE_EDIT_CONTENT.contactEmail}
                </a>
              </p>
            </div>

            {/* Right Column: Substack Publication Subscribe Card */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[480px] rounded-2xl border border-[#B88A32]/30 bg-white px-6 py-7 sm:px-8 sm:py-8 text-center shadow-[0_14px_34px_-14px_rgba(6,76,73,0.14)]">
                {/* Publication Avatar */}
                <div className="mx-auto mb-3.5 h-14 w-14 overflow-hidden rounded-xl border border-[#B88A32]/40 bg-[#F4F6F8] shadow-xs">
                  {!avatarError ? (
                    <img
                      src={THE_EDIT_CONTENT.card.avatarImage}
                      alt={THE_EDIT_CONTENT.card.avatarAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#FAF9F6]">
                      <UserCheck className="h-6 w-6 text-[#B88A32]" />
                    </div>
                  )}
                </div>

                <h3 className="font-serif text-[21px] sm:text-[23px] font-semibold text-[#064C49] underline decoration-[#B88A32]/70 underline-offset-4 mb-2">
                  {THE_EDIT_CONTENT.card.title}
                </h3>

                <p className="mx-auto max-w-sm text-[13.5px] sm:text-[14px] leading-[1.55] text-[#233837] mb-1.5">
                  {THE_EDIT_CONTENT.card.subtitle}
                </p>

                <p className="text-[12.5px] font-semibold text-[#064C49] mb-5">
                  {THE_EDIT_CONTENT.card.author}
                </p>

                {subscribedEmail ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-lg border border-[#064C49]/20 bg-[#FAF9F6] px-4 py-3.5 text-left"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#064C49] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-[13px] leading-[1.5] text-[#162A29]">
                        <p className="font-semibold text-[#064C49]">
                          Subscription formatted for {subscribedEmail}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubscribedEmail('');
                            setEmail('');
                          }}
                          className="mt-1.5 text-[12px] font-medium text-[#B88A32] hover:underline"
                        >
                          Use a different email
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} noValidate>
                    <div
                      className={`flex items-stretch overflow-hidden rounded-lg border bg-white transition-colors ${
                        error
                          ? 'border-red-700'
                          : 'border-[#B88A32]/65 focus-within:border-[#064C49]'
                      }`}
                    >
                      <label htmlFor="the-edit-email" className="sr-only">
                        Email address
                      </label>
                      <input
                        ref={emailInputRef}
                        id="the-edit-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        aria-invalid={Boolean(error)}
                        placeholder={THE_EDIT_CONTENT.card.placeholder}
                        className="min-h-[44px] w-full flex-1 bg-transparent px-3.5 text-[14px] text-[#064C49] placeholder:text-[#233837]/50 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="min-h-[44px] shrink-0 bg-[#064C49] px-5 text-[13.5px] font-semibold text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#043634]"
                      >
                        {THE_EDIT_CONTENT.card.ctaLabel}
                      </button>
                    </div>

                    {error && (
                      <p className="mt-2 flex items-center justify-center gap-1.5 text-[12px] text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{error}</span>
                      </p>
                    )}
                  </form>
                )}

                <p className="mt-3.5 text-[11.5px] leading-[1.55] text-[#233837]/80">
                  {THE_EDIT_CONTENT.card.legalLead}{' '}
                  <span className="underline decoration-[#064C49]/35 underline-offset-2">
                    {THE_EDIT_CONTENT.card.legalLinks[0]}
                  </span>
                  ,{' '}
                  <span className="underline decoration-[#064C49]/35 underline-offset-2">
                    {THE_EDIT_CONTENT.card.legalLinks[1]}
                  </span>{' '}
                  and{' '}
                  <span className="underline decoration-[#064C49]/35 underline-offset-2">
                    {THE_EDIT_CONTENT.card.legalLinks[2]}
                  </span>
                </p>

                <div className="mt-4 flex items-center justify-end gap-1.5 text-[13px] font-semibold text-[#233837]/65">
                  <Bookmark className="h-3.5 w-3.5 text-[#B88A32]" aria-hidden="true" />
                  <span>substack</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Archive Section (Displayed ONLY on the standalone The Edit view) */}
      {showArchive && (
        <div
          id="the-edit-archive"
          ref={archiveRef}
          className="border-t border-[#064C49]/12 bg-white py-4 sm:py-5 scroll-mt-24"
        >
          <div className="w-full px-3 sm:px-5 lg:px-8">
            {/* Archive Header + Search Input */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
              <h3
                className="font-serif font-medium text-[#064C49] leading-[1.15] tracking-[-0.015em]"
                style={{ fontSize: 'clamp(1.75rem, 2.6vw, 2.35rem)' }}
              >
                {THE_EDIT_CONTENT.archive.title}
              </h3>

              <div className="relative w-full sm:w-72">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#064C49]/60"
                  aria-hidden="true"
                />
                <label htmlFor="archive-search" className="sr-only">
                  Search editions
                </label>
                <input
                  id="archive-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder={THE_EDIT_CONTENT.archive.searchPlaceholder}
                  className="min-h-[42px] w-full rounded-lg border border-[#B88A32]/50 bg-[#FAF9F6] pl-10 pr-3.5 text-[13.5px] text-[#064C49] placeholder:text-[#233837]/55 focus:border-[#064C49] focus:bg-white focus:outline-none transition-colors"
                />
              </div>
            </div>

            <p className="text-[12.5px] text-[#233837] mb-6 tabular-nums">
              {filteredIssues.length > 0
                ? `${startIndex + 1}–${startIndex + visibleIssues.length} of ${filteredIssues.length} issues · Page ${safePage} of ${totalPages}`
                : `0 of ${THE_EDIT_CONTENT.archive.issues.length} issues`}
            </p>

            {/* 3-Column Editions Grid */}
            {visibleIssues.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
                  {visibleIssues.map((issue) => (
                    <button
                      key={issue.id}
                      type="button"
                      onClick={() => setSelectedIssue(issue)}
                      className="group flex flex-col text-left overflow-hidden rounded-xl border border-[#B88A32]/35 bg-[#FAF9F6] transition-all duration-200 hover:border-[#064C49]/55 hover:shadow-[0_14px_32px_-12px_rgba(6,76,73,0.24)] shadow-[0_10px_26px_-14px_rgba(6,76,73,0.16)]"
                    >
                      <div className="w-full aspect-[16/9] overflow-hidden bg-white border-b border-[#064C49]/10">
                        <img
                          src={issue.image}
                          alt={issue.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <p className="text-[12px] font-medium text-[#B88A32] mb-1.5">
                          {issue.date}
                        </p>
                        <h4 className="font-serif text-[18px] sm:text-[19px] font-medium text-[#064C49] leading-[1.3] group-hover:text-[#043634]">
                          {issue.title}
                        </h4>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Pagination Bar (< Previous 1 2 Next >) */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Archive pagination"
                    className="mt-8 sm:mt-10 flex items-center justify-center gap-2 sm:gap-3"
                  >
                    <button
                      type="button"
                      disabled={safePage === 1}
                      onClick={() => handlePageChange(safePage - 1)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 px-3 py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                        safePage === 1
                          ? 'text-[#233837]/40 cursor-not-allowed'
                          : 'text-[#064C49] hover:text-[#B88A32]'
                      }`}
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Previous</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      {Array.from({ length: totalPages }, (_, index) => {
                        const pageNum = index + 1;
                        const isActive = pageNum === safePage;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            onClick={() => handlePageChange(pageNum)}
                            aria-current={isActive ? 'page' : undefined}
                            aria-label={`Page ${pageNum}`}
                            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg text-[13.5px] font-semibold tabular-nums transition-colors ${
                              isActive
                                ? 'bg-[#064C49] text-white border border-[#B88A32]/50 shadow-xs'
                                : 'text-[#064C49] hover:bg-[#FAF9F6] border border-transparent hover:border-[#B88A32]/40'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      disabled={safePage === totalPages}
                      onClick={() => handlePageChange(safePage + 1)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 px-3 py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                        safePage === totalPages
                          ? 'text-[#233837]/40 cursor-not-allowed'
                          : 'text-[#064C49] hover:text-[#B88A32]'
                      }`}
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </nav>
                )}
              </>
            ) : (
              <div className="rounded-xl border border-[#064C49]/12 bg-[#FAF9F6] px-6 py-10 text-center">
                <p className="text-[14.5px] text-[#233837] mb-2">
                  No editions matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                  className="text-[13px] font-semibold text-[#064C49] underline decoration-[#B88A32] underline-offset-4 hover:text-[#B88A32]"
                >
                  Clear search
                </button>
              </div>
            )}

            {/* Bottom Archive External/Subscribe Links */}
            <div className="mt-10 pt-6 border-t border-[#064C49]/15 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  focusSubscribeInput(
                    'Subscribe above to access full Substack issues directly by email.'
                  );
                }}
                className="inline-flex min-h-[38px] items-center border-b border-[#B88A32] pb-0.5 text-[14.5px] font-medium text-[#064C49] hover:text-[#B88A32] transition-colors"
              >
                {THE_EDIT_CONTENT.archive.substackArchiveLabel}
              </button>

              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  focusSubscribeInput(
                    'Enter your email above to receive future LinkedIn and Substack editions of The Edit.'
                  );
                }}
                className="inline-flex min-h-[38px] items-center border-b border-[#B88A32] pb-0.5 text-[14.5px] font-medium text-[#064C49] hover:text-[#B88A32] transition-colors"
              >
                {THE_EDIT_CONTENT.archive.linkedinArchiveLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Selected Edition Preview Modal */}
      <AnimatePresence>
        {selectedIssue && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#032422]/65 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="issue-modal-title"
            onClick={() => setSelectedIssue(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#B88A32]/45 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedIssue(null)}
                className="absolute right-3.5 top-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#064C49] shadow-sm hover:bg-white"
                aria-label="Close edition preview"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="w-full aspect-[16/9] bg-[#FAF9F6] border-b border-[#064C49]/10">
                <img
                  src={selectedIssue.image}
                  alt={selectedIssue.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-7 text-left">
                <p className="text-[12px] font-semibold text-[#B88A32] mb-1.5">
                  {selectedIssue.date} <span aria-hidden="true">·</span> The Edit by Chris Medina
                </p>
                <h4
                  id="issue-modal-title"
                  className="font-serif text-[22px] sm:text-[25px] font-medium text-[#064C49] leading-[1.25] mb-3"
                >
                  {selectedIssue.title}
                </h4>
                <p className="text-[14px] leading-[1.6] text-[#233837] mb-5">
                  Subscribe above to receive this issue and future biweekly perspectives on leadership, growth, AI, and human judgment directly by email.
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#064C49]/10">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIssue(null);
                      focusSubscribeInput(
                        `Enter your email to receive "${selectedIssue.title}" and upcoming editions.`
                      );
                    }}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#064C49] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#043634] transition-colors"
                  >
                    Subscribe to Read
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIssue(null)}
                    className="min-h-[40px] px-4 py-2 text-[13px] font-medium text-[#233837] hover:text-[#064C49]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
