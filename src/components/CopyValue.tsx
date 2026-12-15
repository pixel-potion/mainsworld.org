import React, {useEffect, useId, useRef, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import en from '../i18n/en.json';
import es from '../i18n/es.json';
import styles from './CopyValue.module.css';

export default function CopyValue({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const {i18n} = useDocusaurusContext();
  const messages: typeof en = i18n.currentLocale === 'es' ? es : en;
  const [state, setState] = useState<keyof typeof en>('copy');
  const code = useRef<HTMLElement>(null);
  const id = useId();

  useEffect(() => {
    if (state === 'copy') return;
    const timer = window.setTimeout(() => setState('copy'), 2500);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState('copied');
    } catch {
      // Some in-app browsers disable the clipboard. Leave the full value selectable.
      const selection = window.getSelection();
      if (!selection || !code.current) {
        setState('select');
        return;
      }
      selection.selectAllChildren(code.current);
      setState('selected');
    }
  }

  return (
    <div className={styles.field}>
      <strong id={id}>{label}</strong>
      <button
        type="button"
        onClick={copy}
        aria-labelledby={`${id}-action ${id}`}
      >
        <span id={`${id}-action`} aria-live="polite">
          {messages[state]}
        </span>
      </button>
      <code ref={code} dir="ltr">
        {value}
      </code>
    </div>
  );
}
