import styled from "styled-components";

/*
  Product page styles.

  HOW THIS FILE IS ORGANISED
  1. Tokens   – colours/sizes in one place. Change them here, the whole page follows.
  2. Layout   – brand bar, product grid, sections.
  3. Parts    – gallery, price, specs, order bar, more products, contact, report.

  Each token falls back to a default, so the page still looks right
  even if one of your global CSS variables is missing.
*/

const Stl = styled.main`
  /* ---------- 1. Tokens ---------- */
  --accent: var(--pure-green, #15803d);
  --sale: var(--red-mid, #c0392b);
  --ink: var(--grey-900, #1f2328);
  --muted: var(--grey-500, #6b7280);
  --line: var(--grey-200, #e5e7eb);
  --soft: var(--grey-100, #f3f4f6);
  --night: var(--grey-600, #3f4650);
  --night-text: var(--grey-50, #f9fafb);
  --radius: 10px;
  --pad: clamp(1rem, 4vw, 2rem);

  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--soft);
  color: var(--ink);

  /* Shared helpers */
  a:focus-visible,
  button:focus-visible,
  textarea:focus-visible {
    outline: 3px solid var(--accent);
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
    font-size: 1.05rem;
    font-weight: 700;
    color: red;
    margin-bottom: 0.9rem;
  }

  /* ---------- 2. Layout ---------- */
  .brand-bar {
    background: #fff;
    padding: 1.2rem var(--pad);
    border-bottom: 3px solid var(--accent);
  }

  .brand {
    max-width: 992px;
    margin: 0 auto;
    font-family: Oxygen, sans-serif;
    font-size: clamp(1.3rem, 1.8vw, 1.7rem);
    font-weight: 600;
  }

  .product,
  .more {
    width: 100%;
    max-width: 992px;
    margin: 0.2rem auto 0;
    background: #fff;
  }

  /* One column on phones, gallery + summary side by side on wider screens */
  .product {
    display: grid;
    gap: 2rem;
    padding: var(--pad) var(--pad) 0;
  }

  @media (min-width: 800px) {
    .product {
      grid-template-columns: 1fr 1fr;
      align-items: start;
    }
    .specs,
    .order-bar {
      grid-column: 1 / -1;
    }
  }

  /* ---------- 3. Parts ---------- */

  /* Gallery */
  .stage {
    display: grid;
    place-items: center;
    aspect-ratio: 1 / 1;
    background: var(--soft);
    border-radius: var(--radius);
    overflow: hidden;
    color: var(--muted);
    font-size: 3rem;
  }

  .stage img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .thumbs {
    display: flex;
    gap: 0.6rem;
    margin-top: 0.8rem;
    overflow-x: auto;
    padding-bottom: 0.3rem;
  }

  .thumb {
    flex: 0 0 56px;
    height: 56px;
    padding: 0;
    border: 2px solid transparent;
    border-radius: 8px;
    background: var(--soft);
    overflow: hidden;
    cursor: pointer;
    opacity: 0.65;
    transition: opacity 0.2s ease, border-color 0.2s ease;
  }

  .thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .thumb[aria-current="true"] {
    opacity: 1;
    border-color: var(--accent);
  }

  /* Summary: name, price, description */
  .name {
    font-size: 1.35rem;
    font-weight: 600;
    line-height: 1.3;
    color : var(--grey-900);
  }

  .price {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.5rem 0.9rem;
    margin-top: 0.8rem;
  }

  .price-now {
    font-size: 1.6rem;
    font-weight: 700;
    color: green;
  }

  .price-old {
    color: red;
    font-size: 1.05rem;
  }

  .price-badge {
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
    background: var(--sale);
    color: #fff;
    font-size: 0.8rem;
    font-weight: 700;
  }

  .description {
    margin-top: 1.6rem;
    max-width: 60ch;
    line-height: 1.7;
    white-space: pre-line; /* keeps the line breaks the seller typed */
  }

  /* Specification sheet: label ........ value */
  .specs dl {
    margin: 0;
  }

  .spec-row {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    padding: 0.7rem 0;
    border-bottom: 1px solid var(--line);
  }

  .spec-row dt {
    font-weight: 600;
  }

  .spec-row .leader {
    flex: 1;
    min-width: 1rem;
    border-bottom: 2px dotted var(--line);
  }

  .spec-row dd {
    margin: 0;
    max-width: 55%;
    text-align: right;
    overflow-wrap: anywhere;
  }

  /* Sticky order bar: stays visible while the visitor reads the product */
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
    background: #fff;
    border-top: 1px solid var(--line);
  }

  .order-bar .price-now {
    font-size: 1.25rem;
  }

  .order-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    min-height: 48px;
    padding: 0 1.4rem;
    border-radius: var(--radius);
    background: var(--accent);
    color: #fff;
    font-weight: 700;
    text-decoration: none;
  }

  .order-btn svg {
    font-size: 1.4rem;
  }

  .order-btn:hover {
    filter: brightness(0.92);
  }

  /* More products from the same owner */
  .more {
    padding: var(--pad);
  }

  .more-list {
    display: flex;
    gap: 1rem;
    padding: 0;
    margin: 0;
    list-style: none;
    overflow-x: auto;
    scroll-snap-type: x proximity;
  }

  .more-card {
    flex: 0 0 130px;
    scroll-snap-align: start;
  }

  .more-card a {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    color: inherit;
    text-decoration: none;
    font-size: 0.85rem;
  }

  .more-card img {
    width: 130px;
    height: 130px;
    object-fit: cover;
    border-radius: 8px;
    background: var(--soft);
  }

  .more-card .more-name {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .more-card .more-price {
    font-weight: 700;
    color: green;
  }

  .more-card del {
    margin-right: 0.3rem;
    color: red;
    font-weight: 400;
  }

  /* Publisher contact */
  .contact {
    margin-top: 0.2rem;
    padding: 2rem var(--pad);
    background: var(--night);
    color: var(--night-text);
    border-top: 4px solid var(--grey-700, #2b3037);
  }

  .contact-inner {
    max-width: 992px;
    margin: 0 auto;
    display: grid;
    gap: 1.5rem;
  }

  .contact-list {
    display: grid;
    gap: 0.9rem;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .contact-list li {
    display: flex;
    align-items: center;
    gap: 0.7rem;
  }

  .contact-list svg {
    flex: 0 0 auto;
    font-size: 1.2rem;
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
    color: var(--grey-300, #d1d5db);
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
    border-radius: 8px;
    border: 1px solid var(--line);
    font: inherit;
    resize: vertical;
  }

  .report-done {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.9rem;
  }

  /* "Created with AdamWebFix": the page's quiet advertisement for the platform */
  .powered {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.15rem;
    padding: 1rem;
    color: inherit;
    text-decoration: none;
    font-size: 0.8rem;
  }

  .powered strong {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.9rem;
  }
`;

export default Stl;