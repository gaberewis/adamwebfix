import styled from "styled-components";

const Wrapper = styled.main`
  width: 90%;
  max-width: 1000px;
  margin: 0 auto 4rem;

  hr {
    margin: 3rem 0;
    border: none;
    border-top: 1px solid var(--grey-300, #ddd);
  }

  h1,
  h2 {
    text-align: center;
    line-height: 1.25;
  }

  /* ---------- intro ---------- */
  .intro {
    max-width: 680px;
    margin: 0 auto 2.5rem;
    text-align: center;

    h1 {
      margin-bottom: 0.5rem;
    }

    p {
      margin: 0 auto 1rem;
      line-height: 1.7;
    }

    .lead {
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--grey-700, #333);
    }
  }

  /* ---------- features ---------- */
  .features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    max-width: 860px;
    margin: 0 auto 3rem;
  }

  .feature-card {
    padding: 2rem 1.75rem;
    border: 1px solid var(--grey-400);
    border-radius: var(--border-radius);

    h3 {
      margin: 0 0 1.25rem;
      font-size: 1.15rem;
      font-weight: 600;
    }

    ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    li {
      display: flex;
      gap: 0.6rem;
      align-items: flex-start;
      margin-bottom: 0.85rem;
      line-height: 1.55;
    }

    li:last-child {
      margin-bottom: 0;
    }

    svg {
      flex-shrink: 0;
      margin-top: 0.35em;
      font-size: 0.75rem;
      color: var(--primary-500, currentColor);
    }
  }

  /* ---------- pricing ---------- */
  .pricing {
    text-align: center;

    h2 {
      margin-bottom: 0.5rem;
    }

    p {
      margin: 0 0 0.5rem;
    }

    .price strong {
      font-size: 2.5rem;
      line-height: 1.1;
    }

    .btn {
      display: inline-block;
      margin-top: 1.25rem;
      text-decoration: none;
    }
  }

  /* ---------- contact ---------- */
  .contact {
    max-width: 520px;
    margin: 0 auto;

    h2 {
      margin-bottom: 1.5rem;
    }

    .form {
      max-width: 100%;
    }

    .form-textarea {
      width: 100%;
      min-height: 120px;
      resize: vertical;
    }
  }

  a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  textarea:focus-visible {
    outline: 2px solid var(--primary-500, #2563eb);
    outline-offset: 2px;
  }

  .sample-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: -30px;
  color: var(--logo);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease;
}

.sample-link:hover {
  color: #1D4ED8;
  text-decoration: underline;
}

.large-btn {
margin-bottom: 1rem;
};
`;

export default Wrapper;