import React, { useEffect, useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { TERMS } from '../legal/cyberplague/terms';
import { PRIVACY } from '../legal/cyberplague/privacy';
import { documentToHtml, inlineToHtml } from '../legal/cyberplague/render';

const DOCS = { terms: TERMS, privacy: PRIVACY };

/**
 * /cyberplague/terms/ and /cyberplague/privacy/ — the CyberPlague game's own legal pages.
 * Content is shared word-for-word with the in-app view (see src/legal/cyberplague/).
 */
function CyberPlagueLegal({ which }) {
  const doc = DOCS[which] || TERMS;
  const html = useMemo(() => documentToHtml(doc), [doc]);
  const other = which === 'terms'
    ? { href: '/cyberplague/privacy/', label: 'CyberPlague Privacy Policy' }
    : { href: '/cyberplague/terms/', label: 'CyberPlague Terms & Conditions' };

  useEffect(() => {
    document.title = `${doc.shortTitle} | CyberPlague by AximoIX`;
    // The app deep-links to sections (e.g. /cyberplague/privacy/#delete).
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) requestAnimationFrame(() => target.scrollIntoView());
    else window.scrollTo(0, 0);
  }, [doc]);

  return (
    <div className="legal-page">
      <main className="legal-content">
        <a href="/" className="legal-back-link">
          <ArrowLeft size={18} />
          Back to Home
        </a>
        <h1>{doc.shortTitle}</h1>
        <p className="legal-subtitle">CyberPlague · Version {doc.version} · Effective {doc.effective}</p>
        {/* Content is first-party and escaped by render.js before formatting. */}
        <p dangerouslySetInnerHTML={{ __html: inlineToHtml(doc.intro) }} />
        <div dangerouslySetInnerHTML={{ __html: html }} />
        <p><a href={other.href}>{other.label}</a> · <a href="/terms/">AximoIX Terms of Service</a> · <a href="/privacy/">AximoIX Privacy Policy</a></p>
      </main>
    </div>
  );
}

export default CyberPlagueLegal;
