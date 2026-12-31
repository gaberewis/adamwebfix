
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MdOutlinePublish } from "react-icons/md";
import {
  RiLinksLine,
  RiEdit2Fill,
  RiEyeFill,
} from "react-icons/ri";

import Wrapper from "../css-pocket/card";

/* ---------- Subscription configuration ---------- */

const DAY = 24 * 60 * 60 * 1000;
const SUBSCRIPTION_DAYS = 30; 
const GRACE_DAYS = 4;

/* ---------- Subscription helpers done---------- */

const getSubscriptionEnd = (page) => {
  const payment = page.paymentData?.at(-1);
  const timestamp = Date.parse(payment?.captureDate);

  if (!Number.isFinite(timestamp)) return null;

  return timestamp + SUBSCRIPTION_DAYS * DAY;
};

const getSubscriptionStatus = (page) => {
  const end = getSubscriptionEnd(page);

  if (end === null) return "unknown";

  const now = Date.now();

  if (now >= end + GRACE_DAYS * DAY) return "inactive";
  if (now >= end) return "grace";

  return "active";
};

const formatDate = (timestamp) =>
  new Date(timestamp).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const getPageUrl = (id) =>
  `${window.location.origin}/instant-page/${id}`;

/* ---------- Status styling ---------- */

const STATUS_CLASS = {
  active: "text-success",
  inactive: "text-danger",
  deactivated: "text-danger",
  blocked: "text-danger",
};

/* ---------- Component ---------- */

const Card = ({
  pages,
  deletePage,
  changeStatus,
  busyId,
}) => {
  const [copiedId, setCopiedId] = useState(null);

  const copyTimer = useRef(null);

  /* ---------- Cleanup ---------- */

  useEffect(() => {
    return () => clearTimeout(copyTimer.current);
  }, []);

  /* ---------- Copy page link ---------- */

  const copyLink = async (id) => {
    const url = getPageUrl(id);

    try {
      await navigator.clipboard.writeText(url);

      setCopiedId(id);

      clearTimeout(copyTimer.current);

      copyTimer.current = setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  /* ---------- Delete confirmation ---------- */

  // const confirmDelete = (id) => {
  //   if (window.confirm("Delete this page? This can't be undone.")) {
  //     deletePage(id);
  //   }
  // };

  const confirmDelete = (id) => {
  const ok = window.confirm("Delete this page? This can't be undone.");
  if (ok) deletePage(id);
};

  /* ---------- Render page status ---------- */

  const renderStatus = (page) => {
    switch (page.status) {
      case "active":
        return "Active";

      case "deactivated":
        return (
          <>
            Deactivated by you.{" "}
            <button
              type="button"
              className="text-btn underline"
              onClick={() => changeStatus(page._id, "active")}
            >
              Activate page
            </button>
          </>
        );

      case "blocked":
        return (
          <>
            This page is blocked.{" "}
            <Link to="/#contact" className="text-btn underline">
              Contact support
            </Link>
          </>
        );

      default:
        return "Inactive";
    }
  };

  /* ---------- Empty state ---------- */

  if (!pages?.length) {
    return (
      <Wrapper>
        <div className="card-empty">
          <p>You don't have any pages yet.</p>

          <Link
            to="/dashboard/create-page"
            className="btn pill-btn"
          >
            Create your first page
          </Link>
        </div>
      </Wrapper>
    );
  }

  /* ---------- Page cards ---------- */

  return (
    <Wrapper>
      <div className="card-list">
        {pages.map((page) => {
          const id = page._id;

          const end = getSubscriptionEnd(page);
          const subscriptionStatus = getSubscriptionStatus(page);

          const isBusy = busyId === id;
          const isBlocked = page.status === "blocked";

          const thumb = page.images?.[0]?.imageUrl;

          const showCopy = page.status === "active";

          const showPublish =
            page.status === "inactive" && !end;

          const hasSide = showCopy || showPublish;

          const isExpired =
            subscriptionStatus === "grace" ||
            subscriptionStatus === "inactive";

          return (
            <article
              key={id}
              className={`card ${isBusy ? "is-busy" : ""}`}
              aria-busy={isBusy}
            >
              {/* ---------- Card header ---------- */}

              <div className={`card-head ${hasSide ? "has-side" : ""}`}>
                {thumb && (
                  <img
                    className="card-thumb"
                    src={thumb}
                    alt={page.product || "Product"}
                    loading="lazy"
                  />
                )}

                <h3 className="card-title">
                  {page.product}
                </h3>
              </div>

              {/* ---------- Page status ---------- */}

              <p className={STATUS_CLASS[page.status] ?? ""}>
                {renderStatus(page)}
              </p>

              {/* ---------- Subscription information ---------- */}

              {end && !isBlocked && (
                <div className="card-subscription">
                  <span>
                    {isExpired
                      ? "Subscription ended on "
                      : "Subscription ends on "}

                    <strong
                      className={
                        isExpired ? "text-danger" : undefined
                      }
                    >
                      {formatDate(end)}
                    </strong>
                  </span>

                  {isExpired && (
                    <Link
                      to={`/dashboard/checkout/${id}`}
                      className="text-btn underline green"
                    >
                      Renew subscription
                    </Link>
                  )}
                </div>
              )}

              {/* ---------- Side actions ---------- */}

              {hasSide && (
                <div className="card-side">
                  {showCopy && (
                    <button
                      type="button"
                      className="pill-btn"
                      onClick={() => copyLink(id)}
                      aria-live="polite"
                    >
                      {copiedId === id ? (
                        "Copied!"
                      ) : (
                        <>
                          Copy link{" "}
                          <RiLinksLine aria-hidden="true" />
                        </>
                      )}
                    </button>
                  )}

                  {showPublish && (
                    <Link
                      to={`/dashboard/checkout/${id}`}

                    >
                      <button className="pill-btn" >
                      Publish <MdOutlinePublish/></button>
                    </Link>
                  )}
                </div>
              )}

              {/* ---------- Card actions ---------- */}

              {!isBlocked && (
                <ul className="card-actions">
                  <li>
                    <Link
                      to={`/dashboard/edit-page/${id}`}
                      className="text-btn"
                    >
                      Edit{" "}
                      <RiEdit2Fill aria-hidden="true" />
                    </Link>
                  </li>

                  <li>
                    <Link
                      to={`/instant-page/${id}`}
                      className="text-btn"
                    >
                      Preview{" "}
                      <RiEyeFill aria-hidden="true" />
                    </Link>
                  </li>

                  {page.status === "active" && (
                    <li>
                      <button
                        type="button"
                        className="text-btn"
                        onClick={() =>
                          changeStatus(id, "deactivated")
                        }
                      >
                        Deactivate
                      </button>
                    </li>
                  )}

                  <li className="push-right">
                    <button
                      type="button"
                      className="text-btn danger"
                      onClick={() => confirmDelete(id)}
                      disabled={busyId !== null}
                      aria-label={`Delete ${page.product || "page"}`}
                    >
                      {isBusy ? "Please wait…" : "Delete"}
                    </button>
                  </li>
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </Wrapper>
  );
};

export default Card;
