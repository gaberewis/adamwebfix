import { Form, Link, useLoaderData } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
import styled from "styled-components";

import { FormRow, SubmitButton, Navbar } from "../components";
import Wrapper from "../css-pocket/homes";


const FEATURE_GROUPS = [
  {
    title: "Perfect for social media sellers",
    items: [
      "Share one simple link across all your social media accounts.",
      "Show product images, description, price and contact details in one place.",
      "Give your customers a more professional buying experience.",
      "Build customer confidence and turn more chats into sales.",
    ],
  },
  {
    title: "What you get",
    items: [
      "A dedicated page for your product.",
      "Full control over content, images, pricing and contact details.",
      "A mobile-friendly, responsive design.",
      "Fast setup — no website or technical skills required.",
    ],
  },
];

const PRICE = "$2.99";

const InstantPage = () => {
  const { user } = useLoaderData() || null;

  return (
    <>
      <ComingSoon role="status">
        <h4>🚀 Instant Page is coming soon</h4>
      </ComingSoon>
      <Navbar userId={user?.userId} isHome={true} />
      <Wrapper>
        <section className="intro">
          <h1>Instant Page</h1>
          <p className="lead">Launch your online business in minutes.</p>
          <p>
            Instant Page gives social media sellers a professional way to
            showcase and sell a single product. Whether you sell on Facebook,
            Instagram, TikTok or WhatsApp, you get one customizable page you
            can share with a single link.
          </p>
          <p>
            Instead of sending customers photos, prices and details across
            several messages, send them one page with everything they need.
          </p>
        </section>

        <section className="features" aria-label="Features">
          {FEATURE_GROUPS.map(({ title, items }) => (
            <article key={title} className="feature-card">
              <h3>{title}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>
                    <TbPointFilled aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="pricing">
          <h2>Simple pricing</h2>
          <p className="price">
            <strong>{PRICE}</strong> / month
          </p>
          <p>No long-term commitment. Cancel anytime.</p>
          {user ?
           <Link to="/dashboard" className="btn large-btn">
            Create Your Page
          </Link> 
           :<Link to="/register" className="btn large-btn">
            Create Your Page
          </Link>}
          

          <p>
            <Link to="https://www.adamwebfix.com/instant-page/6b262949d4c98f9decf033a3" className="sample-link">
              View Sample Page
            </Link>
          </p>
        </section>

        <hr />

        <section className="contact">
          <h2>Contact us</h2>
          <Form method="post" id="contact" className="form">
            <FormRow type="text" name="name" />
            <FormRow type="email" name="email" />
            <FormRow type="tel" name="phone" />
            <div className="form-row">
              <label htmlFor="clientMsg" className="form-label">
                Your message
              </label>
              <textarea
                name="clientMsg"
                id="clientMsg"
                className="form-textarea"
                rows={5}
                required
              />
            </div>
            <SubmitButton />
          </Form>
        </section>
      </Wrapper>
    </>
  );
};

export default InstantPage;

const ComingSoon = styled.div`
  width: 100%;
  margin-bottom: 2rem;
  padding: 0.9rem 1.5rem;
  text-align: center;
  color: var(--grey-100);
  background: var(--grey-800);

  p {
    margin: 0;
    font-weight: 500;
  }
`;
