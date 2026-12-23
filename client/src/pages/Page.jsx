import { useState } from "react";
import { Form, Link, useLoaderData, useActionData } from "react-router-dom";
import { MdEmail, MdLocationOn } from "react-icons/md";
import {
  RiWhatsappFill,
  RiPhoneFill,
  RiFlagFill,
  RiShieldCheckFill,
  RiShareLine,
  RiCheckLine,
} from "react-icons/ri";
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

// Keep digits and "+" (phone links)
const cleanPhone = (value = "") => String(value).replace(/[^\d+]/g, "");

// First letter of the company name, used as a small logo (works for Arabic too)
const getInitial = (name = "") => Array.from(name.trim())[0]?.toUpperCase() ?? "";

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
   dir="auto" lets Arabic text align right and English text align left.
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

// Opens the phone's share sheet. On desktop it copies the link instead.
const ShareButton = ({ title }) => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The visitor closed the share sheet: nothing to do.
    }
  };

  return (
    <button type="button" className="share-btn" onClick={handleShare}>
      {copied ? <RiCheckLine aria-hidden="true" /> : <RiShareLine aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Link copied" : "Share"}</span>
    </button>
  );
};

const BrandBar = ({ company, shareTitle }) => (
  <header className="brand-bar">
    <div className="brand-bar-inner">
      <span className="monogram" aria-hidden="true">
        {getInitial(company)}
      </span>
      <p className="brand" dir="auto">
        {company}
      </p>
      <ShareButton title={shareTitle} />
    </div>
  </header>
);

// Main image + thumbnails (max 7). It owns its own "current" state,
// and the parent gives it key={_id} so it resets when the product changes.
const Gallery = ({ images, product }) => {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) {
    return (
      <div className="gallery">
        <div className="stage" role="img" aria-label="No image available">
          <LuImageOff />
        </div>
      </div>
    );
  }

  return (
    <div className="gallery">
      <div className="stage">
        <img src={images[current].imageUrl} alt={`${product} - image ${current + 1}`} />
        {images.length > 1 && (
          <span className="counter">
            {current + 1} / {images.length}
          </span>
        )}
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

// Used twice: as a hang-tag in the summary, and in the order bar.
// The CSS decides how it looks in each place.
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
            <dt dir="auto">{spec}</dt>
            <dd dir="auto">{details}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

// Sticky bar at the bottom of the product: always one tap from ordering.
const OrderBar = ({ page, channelKey }) => {
  const channel = ORDER_CHANNELS[channelKey];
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
const MoreProducts = ({ pages }) => {
  if (pages.length === 0) return null;

  return (
    <section className="more">
      <h2>You may also like</h2>
      <ul className="more-list">
        {pages.map((item) => (
          <li className="more-card" key={item._id}>
            <Link to={`/instant-page/${item._id}`}>
              <img src={item.images[0].imageUrl} alt="" loading="lazy" />
              <span className="more-name" dir="auto">
                {item.product}
              </span>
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

// Publisher contact details. The channel already used by the order button is hidden here.
const Contact = ({ phone, whatsapp, email, address, channelKey }) => {
  const rows = [
    {
      key: "phone",
      Icon: RiPhoneFill,
      text: phone,
      href: phone ? `tel:${cleanPhone(phone)}` : "",
    },
    {
      key: "whatsapp",
      Icon: RiWhatsappFill,
      text: whatsapp,
      href: whatsapp ? `https://wa.me/${digitsOnly(whatsapp)}` : "",
      opensNewTab: true,
    },
    {
      key: "email",
      Icon: MdEmail,
      text: email,
      href: email ? `mailto:${email}` : "",
    },
    {
      key: "address",
      Icon: MdLocationOn,
      text: address ? `Address: ${address}` : "",
    },
  ].filter((row) => row.text);

  return (
    <ul className="contact-list">
      {rows.map(({ key, Icon, text, href, opensNewTab }) => (
        <li key={key}>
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
            <span dir="auto">{text}</span>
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

  // Unknown or missing "order" value falls back to WhatsApp
  const channelKey = ORDER_CHANNELS[page.order] ? page.order : "whatsapp";

  return (
    <Stl>
      <BrandBar company={page.company} shareTitle={`${page.product} - ${page.company}`} />

      <article className="product">
        <Gallery key={page._id} images={images} product={page.product} />

        <div className="summary">
          <h1 className="name" dir="auto">
            {page.product}
          </h1>
          <Price price={page.price} oldPrice={page.discount} currency={page.currency} />

          {page.description && (
            <section className="details">
              <h2>Product details</h2>
              <p className="description" dir="auto">
                {page.description}
              </p>
            </section>
          )}
        </div>

        <Specifications items={specs} />
        <OrderBar page={page} channelKey={channelKey} />
      </article>

      <MoreProducts pages={morePages} />

      <footer className="contact">
        <div className="contact-inner">
          <h2 dir="auto">Contact {page.company}</h2>
          <Contact
            phone={page.phone}
            whatsapp={page.whatsapp}
            email={page.email}
            address={page.address}
            channelKey={channelKey}
          />
          <ReportBox key={page._id} />
        </div>
      </footer>

      <Link to="/" className="powered">
        <LuLayers aria-hidden="true" />
        <span>
          <strong>Created with AdamWebFix</strong>
          <span>Make your own product page</span>
        </span>
      </Link>
    </Stl>
  );
};

export default Page;
