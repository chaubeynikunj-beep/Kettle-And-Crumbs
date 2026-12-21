import { useState } from 'react';
import { Link2, Check, MessageCircle, Share2 } from 'lucide-react';

interface ShareButtonsProps {
  title: string;
  anchor?: string;
}

export function ShareButtons({ title, anchor = '#journal' }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (typeof window === 'undefined') return `https://kettleandcrumbs.com/${anchor}`;
    return `${window.location.origin}${window.location.pathname}${anchor}`;
  };

  const handleCopyLink = async () => {
    const url = getShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const encodedUrl = encodeURIComponent(getShareUrl());
  const encodedTitle = encodeURIComponent(`${title} — Kettle & Crumbs`);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant">
        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
        Share:
      </span>

      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-gold-deep transition-colors underline underline-offset-4"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-sage-deep" aria-hidden="true" />
            <span>Link copied</span>
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy link</span>
          </>
        )}
      </button>

      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors underline underline-offset-4"
      >
        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors underline underline-offset-4"
      >
        Share on X
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors underline underline-offset-4"
      >
        LinkedIn
      </a>
    </div>
  );
}
