import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { RiLinksLine, RiEdit2Fill, RiEyeFill } from "react-icons/ri";

import Wrapper from "../css-pocket/card";

/* ---------- subscription helpers ---------- */
const DAY = 24 * 60 * 60 * 1000;
const SUBSCRIPTION_DAYS = 31;
const GRACE_DAYS = 4;

const getCreateTime = (page) => page.paymentData?.at(-1)?.create_time;

const getSubscriptionEnd = (page) => {
  const start = Date.parse(getCreateTime(page));
  return Number.isNaN(start) ? null : start + SUBSCRIPTION_DAYS * DAY;
};

const isExpired = (page) => {
  const end = getSubscriptionEnd(page);
  return end !== null && end < Date.now();
};

const isPastGracePeriod = (page) => {
  const end = getSubscriptionEnd(page);
  return end !== null && end + GRACE_DAYS * DAY < Date.now();
};

const formatDate = (ms) =>
  new Date(ms).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const STATUS_CLASS = {
  active: "text-success",
  inactive: "text-danger",
  blocked: "text-danger",
};

/* ---------- component ---------- */
const Card = ({ pages, deletePage, changeStatus, busyId }) => {
  const [copiedId, setCopiedId] = useState(null);
  const copyTimer = useRef();
  const markedInactive = useRef(new Set());

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  // Mark pages past their grace period as inactive — after render, once per page.
  useEffect(() => {
    pages?.forEach((page) => {
      if (
        page.status === "active" &&
        isPastGracePeriod(page) &&
        !markedInactive.current.has(page._id)
      ) {
        markedInactive.current.add(page._id);
        changeStatus(page._id, "inactive");
      }
    });
  }, [pages, changeStatus]);

  const copyLink = async (id) => {
    const url = `${window.location.origin}/instant-page/${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopiedId(null), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  const confirmDelete = (id) => {
    if (window.confirm("Delete this page? This can’t be undone.")) {
      deletePage(id);
    }
  };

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
              disabled={busyId === page._id}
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

  if (!pages?.length) {
    return (
      <Wrapper>
        <div className="card-empty">
          <p>You don’t have any pages yet.</p>
          <Link to="/dashboard/create-page" className="pill-btn">
            Create your first page
          </Link>
        </div>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <div className="card-list">
        {pages.map((page) => {
          const id = page._id;
          const end = getSubscriptionEnd(page);
          const expired = isExpired(page);
          const isBusy = busyId === id;
          const isBlocked = page.status === "blocked";
          const thumb = page.images?.[0]?.imageUrl;
          const showCopy = page.status === "active";
          const showPublish = page.status === "inactive" && !end;
          const hasSide = showCopy || showPublish;

          return (
            <article
              key={id}
              className={`card ${isBusy ? "is-busy" : ""}`}
              aria-busy={isBusy}
            >
              <div className={`card-head ${hasSide ? "has-side" : ""}`}>
                {thumb && (
                  <img
                    className="card-thumb"
                    src={thumb}
                    alt={page.product || "Product"}
                  />
                )}
                <h3 className="card-title">{page.product}</h3>
              </div>

              <p className={STATUS_CLASS[page.status] ?? ""}>
                {renderStatus(page)}
              </p>

              {end && !isBlocked && (
                <div className="card-subscription">
                  <span>
                    {expired ? "Subscription ended on " : "Subscription ends on "}
                    <strong className={expired ? "text-danger" : undefined}>
                      {formatDate(end)}
                    </strong>
                  </span>
                  {expired && (
                    <Link
                      to={`/dashboard/checkout/${id}`}
                      className="text-btn underline danger"
                    >
                      Renew subscription
                    </Link>
                  )}
                </div>
              )}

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
                          Copy link <RiLinksLine aria-hidden="true" />
                        </>
                      )}
                    </button>
                  )}
                  {showPublish && (
                    <Link to={`/dashboard/checkout/${id}`} className="pill-btn">
                      Publish
                    </Link>
                  )}
                </div>
              )}

              {!isBlocked && (
                <ul className="card-actions">
                  <li>
                    <Link to={`/dashboard/edit-page/${id}`} className="text-btn">
                      Edit <RiEdit2Fill aria-hidden="true" />
                    </Link>
                  </li>
                  <li>
                    <Link to={`/instant-page/${id}`} className="text-btn">
                      Preview <RiEyeFill aria-hidden="true" />
                    </Link>
                  </li>
                  {page.status === "active" && (
                    <li>
                      <button
                        type="button"
                        className="text-btn"
                        disabled={isBusy}
                        onClick={() => changeStatus(id, "deactivated")}
                      >
                        Deactivate
                      </button>
                    </li>
                  )}
                  <li className="push-right">
                    <button
                      type="button"
                      className="text-btn danger"
                      disabled={isBusy}
                      onClick={() => confirmDelete(id)}
                    >
                      Delete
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
