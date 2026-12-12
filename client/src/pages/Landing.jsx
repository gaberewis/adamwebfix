import { useCallback, useState } from "react";
import { Link, useLoaderData, useRevalidator } from "react-router-dom";
import axios from "axios";
import { RiAddLine, RiCloseLine } from "react-icons/ri";

import Wrapper from "../css-pocket/landing";
import { Card } from "../components";
import { DashboardContext } from "./Dashboard";

const getErrorMsg = (error) =>
  error.response?.data?.msg || "Something went wrong. Please try again.";

const Landing = () => {

  const { pages } = useLoaderData();
  const revalidator = useRevalidator();

  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  // Run a request for one page, then re-run the dashboard loader
  // so the list refreshes without a full navigation.
  const runForPage = useCallback(
    async (id, request) => {
      setBusyId(id);
      setError("");
      try {
        await request();
        revalidator.revalidate();
      } catch (err) {
        setError(getErrorMsg(err));
      } finally {
        setBusyId(null);
      }
    },
    // revalidator.revalidate is stable; the revalidator object is not
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const deletePage = useCallback(
    (id) => runForPage(id, () => axios.delete(`/api/page/${id}`)),
    [runForPage]
  );

  const changeStatus = useCallback(
    (id, status) =>{
         runForPage(id, async() =>
      await  axios.patch(`/api/page/change-status/${id}`, { status })
      );
  
    },
   
    [runForPage]
  );

  const count = pages?.length ?? 0;

  return (
    <Wrapper>
      <header className="landing-header">
        <div>
          <h2 className="landing-title">Your pages</h2>
          {count > 0 && (
            <p className="landing-subtitle">
              {count} {count === 1 ? "page" : "pages"}
            </p>
          )}
        </div>
        {pages.length > 0 && <Link to="/dashboard/create-page" className="create-btn">
          <RiAddLine aria-hidden="true" />
          Create new page
        </Link>}

      </header>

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
