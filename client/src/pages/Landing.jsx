
import { useState } from "react";
import {
  Link,
  useRouteLoaderData,
  useRevalidator,
} from "react-router-dom";

import axios from "axios";

import {
  RiCloseLine,
} from "react-icons/ri";

import Wrapper from "../css-pocket/landing";
import { Card } from "../components";

/* ---------- Error helper ---------- */

const getErrorMsg = (error) =>
  error.response?.data?.msg ||
  error.message ||
  "Something went wrong. Please try again.";

/* ---------- Component ---------- */

const Landing = () => {
  const { pages = [] } = useRouteLoaderData("dashboard");
  const { revalidate } = useRevalidator();

  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  /* ---------- Run page action ---------- */

  const runForPage =
    async (id, request) => {
      // Prevent duplicate requests for the same or another page.
      if (busyId !== null) return;

      setBusyId(id);
      setError("");

      try {
        await request();

        revalidate();
      } catch (err) {
        setError(getErrorMsg(err));
      } finally {
        setBusyId(null);
      }
    }

  /* ---------- Delete page ---------- */

  const deletePage = (id) =>
    runForPage(id, async () =>
      axios.delete(`/api/page/${id}`)
    );

  /* ---------- Change page status ---------- */

  const changeStatus =
    (id, status) =>
      runForPage(id, () =>
        axios.patch(`/api/page/change-status/${id}`, {
          status,
        })
      );


  /* ---------- Dashboard information ---------- */

  const count = pages.length;

  /* ---------- Render ---------- */

  return (
    <Wrapper>
      {/* ---------- Header ---------- */}

      <header className="landing-header">
        <div>
          <h2 className="landing-title">
            Your pages
          </h2>

          {count > 0 && (
            <p className="landing-subtitle">
              {count} {count === 1 ? "page" : "pages"}
            </p>
          )}
        </div>
        {pages?.length > 0 && (
          
            <Link to="/dashboard/create-page" className="btn pill-btn  ">
              Create new page
            </Link>

    

        )}

      </header>

      {/* ---------- Error message ---------- */}

      {error && (
        <div className="alert" role="alert">
          <span>{error}</span>

          <button
            type="button"
            className="alert-dismiss"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            <RiCloseLine aria-hidden="true" />
          </button>
        </div>
      )}

      {/* ---------- Pages ---------- */}

      <Card
        pages={pages}
        deletePage={deletePage}
        changeStatus={changeStatus}
        busyId={busyId}
      />
    </Wrapper>
  );
};

export default Landing;
