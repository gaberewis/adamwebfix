import styled from "styled-components";

const DANGER = "#e0115f";
const SUCCESS = "#15803d";

const Wrapper = styled.div`
  /* ---------- shared: colors ---------- */
  .text-success {
    color: ${SUCCESS};
  }
  .text-danger {
    color: ${DANGER};
  }

  /* ---------- shared: focus ring ---------- */
  a:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--grey-700);
    outline-offset: 3px;
    border-radius: 4px;
  }

  /* ---------- shared: pill button (Copy link / Publish) ---------- */
  .pill-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4em;
    min-height: 2.25rem;
    padding: 0.35em 1em;
    border: 1px solid transparent;
    border-radius: 999px;
    background: var(--grey-700);
    color: var(--grey-50);
    font: inherit;
    font-size: clamp(0.9rem, 1vw, 1rem);
    font-weight: 600;
    line-height: 1.2;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: background-color 0.15s ease, transform 0.1s ease;

    svg {
      flex-shrink: 0;
      font-size: 1.1em;
    }
    &:hover {
      background: var(--grey-800, #222);
    }
    &:active {
      transform: translateY(1px);
    }
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  /* ---------- shared: text action (Edit / Preview / Delete ...) ---------- */
  .text-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.3em;
    padding: 0;
    border: none;
    background: none;
    font: inherit;
    color: inherit;
    text-decoration: none;
    text-underline-offset: 2px;
    cursor: pointer;

    svg {
      font-size: 1.1em;
    }
    &:hover {
      text-decoration: underline;
    }
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      text-decoration: none;
    }
    &.underline {
      text-decoration: underline;
      color : var(--pure-green);
    }
    &.danger {
      color: ${DANGER};
    }
           .green a {
  color: var(--green);
}

  }
 
  /* ---------- list + empty state ---------- */
  .card-list {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    margin: 2rem 0 3rem;
  }

  .card-empty {
    margin-top: 4rem;
    text-align: center;

    p {
      margin-bottom: 1rem;
    }
  }

  /* ---------- card ---------- */
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    width: 100%;
    max-width: 600px;
    padding: 2rem;
    background: #fff;
    border-radius: 10px;
    box-shadow: var(--shadow-1);
    color: var(--grey-600);
    font-weight: 600;
    transition: opacity 0.2s ease, box-shadow 0.2s ease;

    &:hover {
      box-shadow: var(--shadow-2, var(--shadow-1));
    }
    &.is-busy {
      opacity: 0.6;
    }
    p {
      margin: 0;
    }
  }

  .card-head {
    display: flex;
    align-items: center;
    gap: 1rem;

    &.has-side {
      padding-right: 8rem; /* room for the side buttons */
    }
  }

  .card-thumb {
    flex-shrink: 0;
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 8px;
    background: var(--grey-100, #eee);
  }

  .card-title {
    margin: 0;
    font-size: 1.1rem;
    line-height: 1.4;
    color: var(--grey-800, #222);
    word-break: break-word;
  }

  .card-subscription {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.4rem 1rem;
    font-weight: 500;

    strong {
      font-weight: 700;
    }
  }

  .card-side {
    position: absolute;
    top: 2rem;
    right: 2rem;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.8rem;
  }

  .card-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem 1.25rem;
    margin: 0;
    padding: 1rem 0 0;
    list-style: none;
    border-top: 1px solid var(--grey-100, #eee);
    font-size: clamp(0.9rem, 1vw, 1rem);

    .push-right {
      margin-left: auto;
    }
  }

  /* ---------- small screens ---------- */
  @media (max-width: 520px) {
    .card {
      padding: 1.5rem;
    }
    .card-head.has-side {
      padding-right: 0;
    }
    .card-side {
      position: static;
      align-items: flex-start;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .pill-btn,
    .card {
      transition: none;
    }
    .pill-btn:active {
      transform: none;
    }
  }
`;

export default Wrapper;