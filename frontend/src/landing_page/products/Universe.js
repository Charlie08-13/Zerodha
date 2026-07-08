import React from "react";

import smallcaseLogo from "../../media/images/smallcaseLogo.png";
import streakLogo from "../../media/images/streakLogo.png";
import sensibullLogo from "../../media/images/sensibullLogo.svg";
import zerodhaFundHouse from "../../media/images/zerodhaFundhouse.png";
import goldenpiLogo from "../../media/images/goldenpiLogo.png";
import dittoLogo from "../../media/images/dittoLogo.png";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>

        <p className="text-muted mb-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-lg-4 col-md-6 mb-5">
          <img src={smallcaseLogo} alt="Smallcase" className="img-fluid mb-3" />
          <p className="text-muted">Thematic investment platform</p>
        </div>

        <div className="col-lg-4 col-md-6 mb-5">
          <img src={streakLogo} alt="Streak" className="img-fluid mb-3" />
          <p className="text-muted">
            Algo & strategy platform
          </p>
        </div>

        <div className="col-lg-4 col-md-6 mb-5">
          <img src={sensibullLogo} alt="Sensibull" className="img-fluid mb-3" />
          <p className="text-muted">
            Options trading platform
          </p>
        </div>

        <div className="col-lg-4 col-md-6 mb-5">
          <img
            src={zerodhaFundHouse}
            alt="Zerodha Fund House"
            className="img-fluid mb-3"
          />
          <p className="text-muted">
            Asset management company
          </p>
        </div>

        <div className="col-lg-4 col-md-6 mb-5">
          <img src={goldenpiLogo} alt="GoldenPi" className="img-fluid mb-3" />
          <p className="text-muted">
            Bonds investment platform
          </p>
        </div>

        <div className="col-lg-4 col-md-6 mb-5">
          <img src={dittoLogo} alt="Ditto" className="img-fluid mb-3" />
          <p className="text-muted">
            Insurance made simple
          </p>
        </div>

        <button
          className="btn btn-primary px-5 py-2 fs-5 mb-5"
          style={{ width: "220px" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;