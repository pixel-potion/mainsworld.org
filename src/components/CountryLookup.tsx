import React, {useId, useState} from 'react';
import useIsBrowser from '@docusaurus/useIsBrowser';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import en from '../i18n/en.json';
import es from '../i18n/es.json';
import countries from './countries.json';
import styles from './CountryLookup.module.css';

export default function CountryLookup() {
  const {i18n} = useDocusaurusContext();
  const messages: typeof en = i18n.currentLocale === 'es' ? es : en;
  const interactive = useIsBrowser();
  const [selected, setSelected] = useState('');
  const id = useId();

  return (
    <div className={styles.lookup}>
      <label htmlFor={id}>{messages.country}</label>
      <div className={styles.picker}>
        <select
          id={id}
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
        >
          <option value="">{messages.choose}</option>
          {countries.map(({country}) => (
            <option key={country}>{country}</option>
          ))}
        </select>
      </div>
      <div aria-live="polite">
        {countries
          .filter((row) => !interactive || selected === row.country)
          .map(({country, ripio, reference}) => (
            <section key={country}>
              <h3>{country}</h3>
              <div>{messages.unconfirmed}</div>
              {ripio && (
                <p>
                  {messages.ripio}{' '}
                  <a href="https://support.world.org/hc/en-us/articles/44413326159635-What-is-a-Virtual-Account">
                    {messages.accountGuide}
                  </a>
                </p>
              )}
              {reference ? (
                <a href={reference}>
                  {country === 'United Arab Emirates'
                    ? messages.dubai
                    : messages.authority}
                </a>
              ) : (
                <a href="https://support.world.org/hc/en-us/articles/32733048611859-How-do-I-withdraw-tokens">
                  {messages.withdrawals}
                </a>
              )}
            </section>
          ))}
      </div>
    </div>
  );
}
