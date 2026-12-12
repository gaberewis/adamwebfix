import styled, { keyframes } from "styled-components";

/* ---------- spec row animations ---------- */

// Row grows open, fades in and slides down a little
const specIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
    max-height: 0;
    padding-top: 0;
    padding-bottom: 0;
    margin-bottom: -1rem; /* cancels the parent's gap so it grows smoothly */
  }
  to {
    opacity: 1;
    transform: none;
    max-height: 320px;
    margin-bottom: 0;
  }
`;

// Brief green glow so the user notices the new row
const specFlash = keyframes`
  0%, 30% {
    border-color: var(--pure-green);
    background-color: rgba(34, 197, 94, 0.08);
  }
  100% {
    border-color: rgba(128, 128, 128, 0.3);
    background-color: transparent;
  }
`;

// Row fades, slides right and collapses before it is removed
const specOut = keyframes`
  from {
    opacity: 1;
    transform: none;
    max-height: 320px;
  }
  to {
    opacity: 0;
    transform: translateX(16px);
    max-height: 0;
    padding-top: 0;
    padding-bottom: 0;
    border-width: 0;
    margin-bottom: -1rem;
  }
`;

const Stl = styled.main`
  margin: 2rem auto 4rem;
  width: min(90%, 760px);

  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.95rem;
    text-decoration: none;
    color: inherit;
    opacity: 0.75;
    transition: opacity 0.15s;
  }
  .back-link:hover,
  .back-link:focus-visible {
    opacity: 1;
  }

  .page-head {
    margin: 1.5rem 0 1.75rem;
  }
  .page-head h1 {
    font-size: 1.75rem;
    margin: 0 0 0.25rem;
  }
  .page-head p {
    margin: 0;
    opacity: 0.7;
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    max-width: none;
    width: 100%;
  }

  /* Each group of fields */
  .section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin: 0;
    padding: 1.25rem;
    border: 1px solid rgba(128, 128, 128, 0.3);
    border-radius: 12px;
    min-width: 0;
  }
  .section legend {
    padding: 0 0.5rem;
    font-weight: 600;
    font-size: 1rem;
  }
  .section legend .count {
    margin-left: 0.4rem;
    font-weight: 400;
    font-size: 0.85rem;
    opacity: 0.6;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .form-textarea {
    width: 100%;
    min-height: 100px;
    resize: vertical;
  }

  .empty {
    margin: 0;
    font-size: 0.9rem;
    opacity: 0.65;
  }

  /* ---------- specification rows ---------- */
  .spec {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: 0.75rem;
    align-items: start;
    padding: 1rem 2.5rem 1rem 1rem;
    border: 1px solid rgba(128, 128, 128, 0.3);
    border-radius: 10px;
    overflow: hidden; /* needed while the row grows / collapses */
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    /* plays once, when the row is added */
    animation: ${specIn} 0.5s ease-out, ${specFlash} 1.8s ease-out;
  }

  .spec:focus-within {
    border-color: var(--grey-700);
    box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.06);
  }

  /* added by JS before removing the row from state */
  .spec.is-removing {
    animation: ${specOut} 0.4s ease-in forwards;
    pointer-events: none;
  }

  .spec .form-input {
    width: 100%;
    border-radius: 10px;
  }
  .spec .form-textarea {
    min-height: 60px;
    max-height: 120px;
  }

  .spec-delete {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    display: grid;
    place-items: center;
    padding: 0;
    border: 0;
    background: none;
    color: var(--red-mid);
    cursor: pointer;
    border-radius: 50%;
    transition: transform 0.15s;
  }
  .spec-delete:hover {
    transform: scale(1.15);
  }

  .add-spec {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem 0.9rem;
    border: 1px dashed var(--pure-green);
    border-radius: 8px;
    background: none;
    color: var(--pure-green);
    font: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  .add-spec:hover {
    background: rgba(128, 128, 128, 0.1);
  }

  .spec-delete:focus-visible,
  .add-spec:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }

  @media (max-width: 640px) {
    .grid,
    .grid-3,
    .spec {
      grid-template-columns: 1fr;
    }
  }

  /* Motion off: keep it near-instant, but still fire animationend
     so the remove logic keeps working. */
  @media (prefers-reduced-motion: reduce) {
    .spec,
    .spec.is-removing {
      animation-duration: 1ms;
    }
  }
`;

export default Stl;