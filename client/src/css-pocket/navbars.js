
import styled from "styled-components";

const Stl = styled.main`
.main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding : 2rem;
  gap: 1rem;
  min-height: 4rem;
  margin-bottom : 3rem;

}

.main.dashboard {
  background: #fff;
  box-shadow: var(--shadow-1);
  padding: 2.5rem 1rem 1.6rem;
}

  .dashboard {
    background: #fff;
    box-shadow: var(--shadow-1);
  }

  /* Logo and brand name */
  .main > div:first-child > a {
    display: flex;
    align-items: center;
    gap: 0.1rem;
  }

  img {
    display: block;
    width: 35px;
    height: auto;
    margin-top : -18px;
  }

  a {
    color: var(--grey-700);
    font-size: 0.875rem;
    font-weight: 500;
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: var(--primary-500);
    }
  }

  /* Contact links */
  .contact {
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  /* User dropdown parent */
  .user-list {
    position: relative;
    cursor: pointer;

    > div:first-child {
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }
  }

  /* Dropdown */
  .hidden {
    position: absolute;
    top: 100%;
    right: 0;
    z-index: 100;

    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6rem;

    min-width: 150px;
    margin-top: 0.7rem;
    padding: 1.3rem;

    background: #fff;
    box-shadow: var(--shadow-1);
    border-radius: 9px;

    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: translateY(0.75rem);

    transition:
      opacity 0.25s ease,
      transform 0.25s ease,
      visibility 0s linear 0.25s;
  }

  .show-list {
    opacity: 0.95;
    visibility: visible;
    pointer-events: auto;
    transform: translateY(0);

    transition:
      opacity 0.25s ease,
      transform 0.25s ease,
      visibility 0s;
  }

  .logout {
    cursor: pointer;
  }

  @media (max-width: 600px) {
    .main {
      padding: 1.2rem;
      gap: 0.75rem;
    }

    .contact {
      gap: 0.4rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .hidden {
      transition: none;
    }
  }
`;

export default Stl;
