import { useState } from "react";
import { Form, Link, useLoaderData, useActionData } from "react-router-dom";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { RiWhatsappFill, RiPhoneFill, RiFlagFill, RiShieldCheckFill } from "react-icons/ri";
import { LuLayers, LuImageOff } from "react-icons/lu";
import NotFound from "../css-pocket/errorpages";
import Stl from "../css-pocket/page";
import notFoundImg from "../../public/not-found.svg";
import { SubmitButton } from "../components";

/* ------------------------------------------------------------------
   Settings and small helpers
------------------------------------------------------------------- */

const MAX_IMAGES = 7;
const MAX_SPECS = 10;

// Keep only digits (WhatsApp links need digits only: 96550001234)
const digitsOnly = (value = "") => String(value).replace(/\D/g, "");

// Keep digits and a leading "+" (phone links)
const cleanPhone = (value = "") => String(value).replace(/[^\d+]/g, "");

// The three ways a visitor can order. "whatsapp" is the default.
const ORDER_CHANNELS = {
  phone: {
    Icon: RiPhoneFill,
    label: "Order via phone",
    getHref: ({ phone }) => `tel:${cleanPhone(phone)}`,
  },
  email: {
    Icon: MdEmail,
    label: "Order via email",
    getHref: ({ email }) => `mailto:${email}`,
  },
  whatsapp: {
    Icon: RiWhatsappFill,
    label: "Order via WhatsApp",
    getHref: ({ whatsapp }) => `https://wa.me/${digitsOnly(whatsapp)}`,
    opensNewTab: true,
  },
};

// Blocked pages are always hidden.
// Deactivated/inactive pages are hidden unless the page has a userid (as in your original logic).
const isPageHidden = ({ status, userid }) =>
  status === "blocked" || (["deactivated", "inactive"].includes(status) && !userid);

// "discount" in your data is the OLD price, shown crossed out.
const getSavingPercent = (price, oldPrice) => {
  const now = Number(price);
  const before = Number(oldPrice);
  if (!(before > now) || !(now >= 0)) return null;
  return Math.round(((before - now) / before) * 100);
};

/* ------------------------------------------------------------------
   Small components. Each one does a single job.
------------------------------------------------------------------- */

const PageNotFound = () => (
  <NotFound>
    <div>
      <img src={notFoundImg} alt="" />
      <h3>Page not found</h3>
      <p>We cannot find the page you are looking for</p>
      <Link to="/" className="underline">
        Home Page
      </Link>
    </div>
  </NotFound>
);

// Main image + thumbnails (max 7). It owns its own "current" state,
// and the parent gives it key={_id} so it resets when the product changes.
const Gallery = ({ images, product }) => {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) {
    return (
      <div className="gallery">
        <div className="stage" aria-label="No image available">
          <LuImageOff />
        </div>
      </div>
    );
  }

  return (
    <div className="gallery">
      <div className="stage">
        <img src={images[current].imageUrl} alt={`${product} - image ${current + 1}`} />
      </div>

      {images.length > 1 && (
        <div className="thumbs">
          {images.map((image, index) => (
            <button
              key={image.imageUrl}
              type="button"
              className="thumb"
              aria-label={`Show image ${index + 1} of ${images.length}`}
              aria-current={index === current}
              onClick={() => setCurrent(index)}
            >
              <img src={image.imageUrl} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Price = ({ price, oldPrice, currency }) => {
  const hasOldPrice = Number(oldPrice) > 0;
  const percent = getSavingPercent(price, oldPrice);

  return (
    <div className="price">
      <span className="price-now">
        {price} {currency}
      </span>
      {hasOldPrice && (
        <del className="price-old">
          {oldPrice} {currency}
        </del>
      )}
      {percent && <span className="price-badge">-{percent}%</span>}
    </div>
  );
};

const Specifications = ({ items }) => {
  if (items.length === 0) return null;

  return (
    <section className="specs">
      <h2>Specifications</h2>
      <dl>
        {items.map(({ spec, details }, index) => (
          <div className="spec-row" key={`${spec}-${index}`}>
            <dt>{spec}</dt>
            <span className="leader" aria-hidden="true" />
            <dd>{details}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

// Sticky bar at the bottom of the product: always one tap from ordering.
const OrderBar = ({ page }) => {
  const channel = ORDER_CHANNELS[page.order] ?? ORDER_CHANNELS.whatsapp;
  const { Icon } = channel;

  return (
    <div className="order-bar">
      <Price price={page.price} currency={page.currency} />
      <a
        className="order-btn"
        href={channel.getHref(page)}
        {...(channel.opensNewTab && { target: "_blank", rel: "noopener noreferrer" })}
      >
        <Icon aria-hidden="true" />
        {channel.label}
      </a>
    </div>
  );
};

// Other active pages from the same owner
const MoreProducts = ({ pages, company }) => {
  if (pages.length === 0) return null;

  return (
    <section className="more">
      <h2>You may also like</h2>
      <ul className="more-list">
        {pages.map((item) => (
          <li className="more-card" key={item._id}>
            <Link to={`/instant-page/${item._id}`}>
              <img src={item.images[0].imageUrl} alt="" loading="lazy" />
              <span className="more-name">{item.product}</span>
              <span className="more-price">
                {Number(item.discount) > 0 && <del>{item.discount}</del>}
                {item.price}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

// Report button + form. Text is rendered by React, so it is escaped automatically.
const ReportBox = () => {
  const actionData = useActionData();
  const [isOpen, setIsOpen] = useState(false);

  if (actionData?.reported) {
    return (
      <p className="report-done" role="status">
        <RiShieldCheckFill size={18} aria-hidden="true" />
        {actionData.reported}
      </p>
    );
  }

  return (
    <div className="report">
      <button
        type="button"
        className="report-toggle"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <RiFlagFill size={18} aria-hidden="true" />
        Report this page
      </button>

      {isOpen && (
        <Form className="report-form" method="post">
          <label htmlFor="report-reason" className="sr-only">
            Why are you reporting this page?
          </label>
          <textarea
            id="report-reason"
            name="report"
            placeholder="Why are you reporting this page?"
            maxLength={500}
            required
          />
          <SubmitButton />
        </Form>
      )}
    </div>
  );
};

// Publisher contact details. Rows without a value are skipped.
const Contact = ({ phone, whatsapp, email, address, order }) => {
  const rows = [
    { Icon: RiPhoneFill, text: phone, href: `tel:${cleanPhone(phone)}`, show: order !== "phone" },
    {
      Icon: RiWhatsappFill,
      text: whatsapp,
      href: `https://wa.me/${digitsOnly(whatsapp)}`,
      opensNewTab: true,
      show: order !== "whatsapp",
    },
    { Icon: MdEmail, text: email, href: `mailto:${email}`, show: order !== "email" },
    { Icon: MdLocationOn, text: address ? `Address: ${address}` : "" },
  ].filter((row) => row.text && row.show !== false);

  return (
    <ul className="contact-list">
      {rows.map(({ Icon, text, href, opensNewTab }) => (
        <li key={text}>
          <Icon aria-hidden="true" />
          {href ? (
            <a
              href={href}
              {...(opensNewTab && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              {text}
            </a>
          ) : (
            <span>{text}</span>
          )}
        </li>
      ))}
    </ul>
  );
};

/* ------------------------------------------------------------------
   The page
------------------------------------------------------------------- */

const Page = () => {
  const { page, pages } = useLoaderData();

  if (isPageHidden(page)) return <PageNotFound />;

  // Defensive limits: the page never shows more than the allowed images/specs.
  const images = (page.images ?? []).filter((img) => img?.imageUrl).slice(0, MAX_IMAGES);
  const specs = (page.specification ?? [])
    .filter((item) => item?.spec && item?.details)
    .slice(0, MAX_SPECS);

  const morePages = pages.filter(
    (item) => item._id !== page._id && item.status === "active" && item.images?.[0]?.imageUrl
  );

  return (
    <Stl>
      <header className="brand-bar">
        <h1 className="brand">{page.company}</h1>
      </header>

      <article className="product">
        <Gallery key={page._id} images={images} product={page.product} />

        <div className="summary">
          <h2 className="name">{page.product}</h2>
          <Price price={page.price} oldPrice={page.discount} currency={page.currency} />
          <p className="description">{page.description}</p>
        </div>

        <Specifications items={specs} />
        <OrderBar page={page} />
      </article>

      <MoreProducts pages={morePages} company={page.company} />

      <footer className="contact">
        <div className="contact-inner">
          <Contact
            phone={page.phone}
            whatsapp={page.whatsapp}
            email={page.email}
            address={page.address}
          />
          <ReportBox key={page._id} />
        </div>
      </footer>

      <Link to="/" className="powered">
        <strong>
          <LuLayers aria-hidden="true" />
          Created with AdamWebFix
        </strong>
        <span>Make your own product page</span>
      </Link>
    </Stl>
  );
};

export default Page;
