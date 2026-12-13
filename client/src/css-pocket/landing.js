import styled from "styled-components";

/* Page layout only — Card styles itself. */
const Wrapper = styled.section`
  width: 90%;
  max-width: 992px;
  margin: 0 auto;
  padding: 2.5rem 0 3rem;
  color: var(--grey-600);

  /* ---------- header ---------- */
  .landing-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    max-width: 600px;
    margin: 0 auto;
  }

  .landing-title {
    margin: 0;
    font-size: clamp(1.4rem, 2.5vw, 1.75rem);
    line-height: 1.2;
    color: var(--grey-800, #222);
  }

  .landing-subtitle {
    margin: 0.25rem 0 0;
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--grey-500, #777);
  }

  /* ---------- buttons ---------- */
 .pill-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4em;
    min-height: 2.25rem;
    padding: 0rem .6rem;
    border: 1px solid transparent;
    border-radius: 999px;
    font: inherit;
    font-size: clamp(0.875rem, .9vw, .92rem);
    font-weight: 600;
    line-height: 1.2;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    min-width : 100px;
    transition: background-color 0.15s ease, transform 0.1s ease;

    svg {
      flex-shrink: 0;
      font-size: 1.1em;
    }
    &:hover {
      background: var(--grey-300, #777);
    }
    &:active {
      transform: translateY(1px);
    }
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .create-btn{
  background-color: var(--grey-800);
  border readius : 5px;
  color: var(--grey-50);
  &:hover {
  opacity : 1;
  background-color: var(--grey-400);
    }
  }

  /* ---------- error alert ---------- */
  .alert {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    max-width: 600px;
    margin: 1.5rem auto 0;
    padding: 0.75rem 1rem;
    border-left: 4px solid #e0115f;
    border-radius: 7px;
    background: #ffe4ec;
    color: #9f1239;
    font-weight: 500;
  }

  .alert-dismiss {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 1.75rem;
    height: 1.75rem;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: inherit;
    font-size: 1.1rem;
    cursor: pointer;

    &:hover {
      background: rgba(159, 18, 57, 0.1);
    }

    &:focus-visible {
      outline: 2px solid currentColor;
      outline-offset: 2px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .create-btn {
      transition: none;
    }
    .create-btn:active {
      transform: none;
    }
  }
`;

export default Wrapper;