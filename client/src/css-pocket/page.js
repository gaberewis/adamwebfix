import styled from "styled-components";

/*
  Product page styles: "price tag + product label" look.

  HOW THIS FILE IS ORGANISED
  1. Tokens  - every colour and size in one place. Edit here, the whole page follows.
  2. Layout  - brand bar, product card, sections.
  3. Parts   - gallery, price tag, spec label, order bar, more products, contact, report.

  The page no longer depends on your global colour variables, so it always looks the same.
  Fonts: "Cairo" supports Arabic + Latin. Add it once in index.html (see the reply),
  otherwise the page falls back to your Oxygen / system font.
*/

const Stl = styled.main`
  /* ---------- 1. Tokens ---------- */
  --brand: #232a6b;        /* deep indigo: bars, headings, spec label */
  --brand-deep: #171b4a;   /* darker indigo: footer */
  --tag: #ffc21a;          /* marigold: price tag + order button (the memorable colour) */
  --sale: #c92a3a;         /* discount only */
  --ink: #1b1d2e;
  --muted: #5e6283;
  --line: #e3e5f2;
  --bg: #f1f2fa;
  --surface: #ffffff;
  --radius: 12px;
  --radius-lg: 20px;
  --pad: clamp(1rem, 4vw, 2rem);

  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  color: var(--ink);
  font-family: Cairo, Oxygen, system-ui, -apple-system, "Segoe UI", sans-serif;

  /* Shared helpers */
  a:focus-visible,
  button:focus-visible,
  textarea:focus-visible {
    outline: 3px solid var(--brand);
    outline-offset: 2px;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  h2 {
    margin: 0 0 0.8rem;
    font-size: 1.1rem;
    font-weight: 800;
    color: var(--brand);
  }

  /* ---------- 2. Layout ---------- */
  .brand-bar {
    background: var(--brand);
    color: #fff;
    padding: 0.9rem var(--pad);
  }

  .brand-bar-inner {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    max-width: 992px;
    margin: 0 auto;
  }

  .monogram {
    display: grid;
    place-items: center;
    flex: 0 0 auto;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: var(--tag);
    color: var(--brand);
    font-size: 1.3rem;
    font-weight: 800;
  }

  .brand {
    flex: 1;
    margin: 0;
    min-width: 0;
    font-size: clamp(1.1rem, 2vw, 1.4rem);
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .share-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 40px;
    padding: 0 0.9rem;
    border: 1.5px solid rgba(255, 255, 255, 0.5);
    border-radius: 999px;
    background: transparent;
    color: #fff;
    font: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
  }

  .share-btn:hover {
    background: rgba(255, 255, 255, 0.12);
  }

  .brand-bar a:focus-visible,
  .brand-bar button:focus-visible {
    outline-color: var(--tag);
  }

  .product,
  .more {
    width: 100%;
    max-width: 992px;
    margin: 0 auto;
    background: var(--surface);
  }

  /* One column on phones. Gallery + summary side by side on wider screens. */
  .product {
    display: grid;
    gap: 2rem;
    padding: var(--pad) var(--pad) 0;
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  }

  .product > * {
    min-width: 0;
  }

  @media (min-width: 800px) {
    .product {
      grid-template-columns: 1fr 1fr;
      align-items: start;
      gap: 2.5rem;
      margin-top: 1.5rem;
    }
    .specs,
    .order-bar {
      grid-column: 1 / -1;
    }
  }

  /* ---------- 3. Parts ---------- */

  /* Gallery */
  .stage {
    position: relative;
    display: grid;
    place-items: center;
    aspect-ratio: 1 / 1;
    background: var(--bg);
    border-radius: var(--radius-lg);
    overflow: hidden;
    color: var(--muted);
    font-size: 3rem;
  }

  .stage img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .counter {
    position: absolute;
    right: 0.8rem;
    bottom: 0.8rem;
    padding: 0.15rem 0.65rem;
    border-radius: 999px;
    background: rgba(23, 27, 74, 0.85);
    color: #fff;
    font-size: 0.78rem;
    font-weight: 600;
  }

  .thumbs {
    display: flex;
    gap: 0.6rem;
    margin-top: 0.8rem;
    padding-bottom: 0.3rem;
    overflow-x: auto;
  }

  .thumb {
    flex: 0 0 60px;
    height: 60px;
    padding: 0;
    border: 2px solid transparent;
    border-radius: 10px;
    background: var(--bg);
    overflow: hidden;
    cursor: pointer;
    opacity: 0.6;
    transition: opacity 0.2s ease, border-color 0.2s ease;
  }

  .thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .thumb[aria-current="true"] {
    opacity: 1;
    border-color: var(--brand);
  }

  /* Summary: name, price tag, details */
  .name {
    margin: 0;
    font-size: clamp(1.4rem, 3vw, 1.9rem);
    font-weight: 800;
    line-height: 1.25;
    color: var(--ink);
  }

  .price {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem 1rem;
  }

  /* The price is drawn as a hang-tag: pointed left edge + punched hole */
  .summary .price {
    margin-top: 1.1rem;
  }

  .price-now {
    font-weight: 800;
  }

  .summary .price-now {
    position: relative;
    padding: 0.4rem 1.2rem 0.4rem 2.3rem;
    background: var(--tag);
    color: var(--brand);
    font-size: 1.7rem;
    clip-path: polygon(1.1rem 0, 100% 0, 100% 100%, 1.1rem 100%, 0 50%);
  }

  .summary .price-now::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 1.2rem;
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
    background: var(--surface);
    transform: translateY(-50%);
  }

  .price-old {
    color: red;
    font-size: 1.3rem;
  }

  .price-badge {
    padding: 0.1rem 0.6rem;
    border-radius: 999px;
    background: var(--sale);
    color: #fff;
    font-size: 0.85rem;
    font-weight: 700;
  }

  .details {
    margin-top: 1.8rem;
  }

  .description {
    margin: 0;
    max-width: 60ch;
    line-height: 1.75;
    white-space: pre-line; /* keeps the line breaks the seller typed */
  }

  /* Specification label: like the label on a packaged product */
  .specs {
    padding: 1rem 1.2rem 0.4rem;
    border: 2px solid var(--brand);
    border-radius: var(--radius);
  }

  .specs h2 {
    margin: 0 0 0.3rem;
    padding-bottom: 0.4rem;
    border-bottom: 5px solid var(--brand);
    font-size: 1.5rem;
    font-weight: 800;
  }

  /* Two columns when there is room, one on phones */
  .specs dl {
    margin: 0;
    columns: 2 18rem;
    column-gap: 2.5rem;
  }

  .spec-row {
    display: flex;
    justify-content: space-between;
    gap: 1.5rem;
    padding: 0.65rem 0;
    border-bottom: 3px solid var(--line);
    break-inside: avoid;
  }

  .spec-row dt {
    font-weight: 700;
  }

  .spec-row dd {
    max-width: 60%;
    margin: 0;
    color: var(--muted);
    text-align: end;
    overflow-wrap: anywhere;
  }

  /* Sticky order bar: always one tap from ordering */
  .order-bar {
    position: sticky;
    bottom: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin: 0 calc(var(--pad) * -1);
    padding: 0.8rem var(--pad);
    background: var(--brand);
    color: #fff;
    border-radius : var(--radius);
  }

  .order-bar .price-old,
  .order-bar .price-badge {
    display: none;
  }

  .order-bar .price-now {
    font-size: 1.35rem;
  }

  .order-bar a:focus-visible {
    outline-color: var(--tag);
  }

  .order-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    min-height: 50px;
    padding: 0 1.4rem;
    border-radius: 999px;
    border : solid 2px #fff;
    background: var(--tag);
    color: var(--brand);
    font-weight: 800;
    text-decoration: none;
  }

  .order-btn svg {
    font-size: 1.4rem;
  }

  .order-btn:hover {
    filter: brightness(0.94);
  }

  /* More products from the same owner */
  .more {
    margin-top: 0.5rem;
    padding: var(--pad);
    border-radius: var(--radius-lg);
  }

  .more-list {
    display: flex;
    gap: 1rem;
    margin: 0;
    padding: 0 0 0.4rem;
    list-style: none;
    overflow-x: auto;
    scroll-snap-type: x proximity;
  }

  .more-card {
    flex: 0 0 140px;
    scroll-snap-align: start;
  }

  .more-card a {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    color: inherit;
    font-size: 0.9rem;
    text-decoration: none;
  }

  .more-card img {
    width: 140px;
    height: 140px;
    object-fit: cover;
    border-radius: var(--radius);
    background: var(--bg);
  }

  .more-name {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-weight: 600;
  }

  .more-price {
    font-weight: 800;
    color: var(--brand);
  }

  .more-price del {
    margin-inline-end: 0.4rem;
    color: red;
    font-weight: 400;
  }

  /* Publisher contact */
  .contact {
    margin-top: 0.5rem;
    padding: 2rem var(--pad);
    background: var(--brand);
    color: #fff;
  }

  .contact-inner {
    display: grid;
    gap: 1.4rem;
    max-width: 992px;
    margin: 0 auto;
  }

  .contact h2 {
    margin: 0;
    color: #fff;
  }

  .contact a:focus-visible,
  .contact button:focus-visible,
  .contact textarea:focus-visible {
    outline-color: var(--tag);
  }

  .contact-list {
    display: grid;
    gap: 0.8rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .contact-list li {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    overflow-wrap: anywhere;
  }

  /* Each icon sits in a round badge */
  .contact-list svg {
    flex: 0 0 auto;
    box-sizing: content-box;
    width: 1.1rem;
    height: 1.1rem;
    padding: 0.55rem;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.12);
    color: var(--tag);
  }

  .contact-list a {
    color: inherit;
  }

  /* Report */
  .report-toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.3rem 0;
    border: 0;
    background: none;
    color: rgba(255, 255, 255, 0.75);
    font: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
  }

  .report-form {
    display: grid;
    gap: 0.7rem;
    max-width: 420px;
    margin-top: 0.7rem;
  }

  .report-form textarea {
    width: 100%;
    min-height: 96px;
    padding: 0.7rem;
    border: 1px solid var(--line);
    border-radius: 8px;
    font: inherit;
    color: var(--ink);
    resize: vertical;
  }
    .report-form button {
    background-color : var(--grey-50);
    color : red;
    }

  .report-done {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    margin: 0;
    font-size: 0.9rem;
  }
   

  /* "Created with AdamWebFix": the page's quiet advertisement for the platform */
  .powered {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.8rem;
    padding: 1.2rem var(--pad);
    background: var(--brand-deep);
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.85rem;
    text-decoration: none;
  }

  .powered svg {
    flex: 0 0 auto;
    font-size: 1.8rem;
    color: var(--tag);
  }

  .powered strong {
    display: block;
    color: #fff;
    font-size: 0.95rem;
  }

  .powered span span {
    text-decoration: underline;
  }

  .powered:focus-visible {
    outline-color: var(--tag);
  }

  @media (prefers-reduced-motion: reduce) {
    .thumb {
      transition: none;
    }
  }
`;

export default Stl;