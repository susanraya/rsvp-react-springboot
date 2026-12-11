import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  "AuthForm": {
    "error": "text-[13px] text-red-600",
    "field": "flex flex-col gap-[6px]",
    "form": "flex flex-col gap-[14px]",
    "input": "h-[48px] w-full rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-bg)] px-[22px] text-[15px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "label": "text-[13px] text-[var(--brand-fg-muted)] font-[family-name:var(--brand-font-body)]",
    "link": "text-[13px] text-[var(--brand-accent)] underline underline-offset-4 transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "notice": "text-[12px] text-[var(--brand-fg-muted)] mt-[11px]",
    "root": "mx-auto w-full max-w-[378px] rounded-[22px] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-[22px] text-[var(--brand-fg)] font-[family-name:var(--brand-font-body)]",
    "sso": "flex flex-col gap-[12px] pt-[14px] mt-[14px] border-t border-[var(--brand-border)]",
    "ssoButton": "h-[48px] w-full rounded-full border border-[var(--brand-border)] bg-[var(--brand-bg)] px-[22px] text-[14px] text-[var(--brand-fg)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "submit": "h-[48px] w-full rounded-full bg-[var(--brand-primary)] px-[22px] text-[15px] font-semibold text-[var(--brand-bg)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-accent)] hover:text-[var(--brand-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "title": "text-[28px] leading-tight font-[family-name:var(--brand-font-heading)] text-[var(--brand-fg)] mb-[14px]"
  },
  "DataForm": {
    "actions": "flex items-center justify-end gap-[12px] pt-[14px] border-t border-[var(--brand-border)]",
    "checkbox": "h-[18px] w-[18px] rounded-full border border-[var(--brand-border)] bg-[var(--brand-bg)] accent-[var(--brand-accent)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "error": "text-[13px] text-red-600",
    "field": "flex flex-col gap-[6px]",
    "input": "h-[48px] w-full rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-bg)] px-[22px] text-[15px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "label": "text-[13px] text-[var(--brand-fg-muted)]",
    "notice": "text-[12px] text-[var(--brand-fg-muted)]",
    "root": "w-full max-w-[378px] rounded-[22px] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-[22px] text-[var(--brand-fg)] font-[family-name:var(--brand-font-body)] flex flex-col gap-[14px]",
    "select": "h-[48px] w-full rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-bg)] px-[22px] text-[15px] text-[var(--brand-fg)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "submit": "h-[48px] rounded-full bg-[var(--brand-primary)] px-[22px] text-[15px] font-semibold text-[var(--brand-bg)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-accent)] hover:text-[var(--brand-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "textarea": "min-h-[120px] w-full rounded-[22px] border border-[var(--brand-border)] bg-[var(--brand-bg)] px-[22px] py-[14px] text-[15px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
  },
  "DataList": {
    "action": "h-[40px] rounded-full border border-[var(--brand-border)] bg-[var(--brand-bg)] px-[22px] text-[13px] text-[var(--brand-fg)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "badge": "inline-flex items-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-accent)] px-[12px] py-[6px] text-[12px] text-[var(--brand-fg)]",
    "empty": "rounded-[22px] border border-[var(--brand-border)] py-[58px] text-center text-[15px] text-[var(--brand-fg-muted)]",
    "error": "rounded-[22px] border border-[var(--brand-border)] p-[14px] text-[14px] text-red-600",
    "image": "h-[140px] w-full rounded-[22px] border border-[var(--brand-border)] object-cover",
    "item": "flex flex-col gap-[11px] rounded-[22px] border border-[var(--brand-border)] bg-[var(--brand-surface)] p-[14px] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "itemMeta": "text-[12px] text-[var(--brand-fg-muted)]",
    "itemSubtitle": "text-[14px] text-[var(--brand-fg-muted)]",
    "itemTitle": "text-[21px] leading-tight font-[family-name:var(--brand-font-heading)] text-[var(--brand-fg)]",
    "list": "grid grid-cols-1 gap-[14px] md:grid-cols-3",
    "root": "w-full bg-[var(--brand-bg)] text-[var(--brand-fg)] font-[family-name:var(--brand-font-body)] flex flex-col gap-[14px]",
    "search": "h-[48px] w-full max-w-[378px] rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-[22px] text-[15px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "skeleton": "h-[140px] w-full rounded-[22px] bg-[var(--brand-surface)] animate-pulse motion-reduce:animate-none"
  },
  "DataTable": {
    "cell": "px-[14px] py-[12px] text-[15px] text-[var(--brand-fg)] align-middle",
    "empty": "px-[14px] py-[58px] text-center text-[15px] text-[var(--brand-fg-muted)]",
    "error": "px-[14px] py-[22px] text-[14px] text-red-600",
    "filter": "h-[44px] rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-[22px] text-[13px] text-[var(--brand-fg)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "head": "border-b border-[var(--brand-border)]",
    "headCell": "px-[14px] py-[12px] text-left text-[13px] font-semibold uppercase tracking-wide text-[var(--brand-fg-muted)] font-[family-name:var(--brand-font-heading)]",
    "pageButton": "h-[36px] min-w-[36px] rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] px-[12px] text-[13px] text-[var(--brand-fg)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] disabled:opacity-50",
    "pagination": "flex items-center justify-end gap-[6px] p-[14px] border-t border-[var(--brand-border)]",
    "root": "w-full bg-[var(--brand-bg)] text-[var(--brand-fg)] font-[family-name:var(--brand-font-body)] text-[15px] rounded-[22px] border border-[var(--brand-border)] p-[14px]",
    "row": "border-b border-[var(--brand-border)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "search": "h-[44px] w-full max-w-[378px] rounded-[50px] border border-[var(--brand-border)] bg-[var(--brand-surface)] px-[22px] text-[15px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "skeleton": "h-[14px] w-full rounded-[50px] bg-[var(--brand-surface)] animate-pulse motion-reduce:animate-none",
    "table": "w-full border-collapse text-[14px]",
    "toolbar": "flex flex-wrap items-center gap-[12px] p-[14px] border-b border-[var(--brand-border)]"
  }
};
