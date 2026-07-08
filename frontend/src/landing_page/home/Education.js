import React from "react";
import education from "../../media/images/education.svg";

function Education() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        {/* Left Image */}
        <div className="col-lg-6 text-center mb-4 mb-lg-0">
          <img
            src={education}
            alt="Education"
            className="img-fluid"
            style={{ maxWidth: "70%" }}
          />
        </div>

        {/* Right Content */}
        <div className="col-lg-6">
          <h1 className="mb-4 fs-2">
            Free and open market education
          </h1>

          <p className="text-muted">
            Varsity, the largest online stock market education book in the
            world, covering everything from the basics to advanced trading.
          </p>

          <a
            href="#"
            className="text-decoration-none"
          >
            Varsity{" "}
            <i
              className="fa fa-long-arrow-right"
              aria-hidden="true"
            ></i>
          </a>

          <p className="text-muted mt-5">
            TradingQ&A, the most active trading and investment community in
            India for all your market-related queries.
          </p>

          <a
            href="#"
            className="text-decoration-none"
          >
            TradingQ&A{" "}
            <i
              className="fa fa-long-arrow-right"
              aria-hidden="true"
            ></i>
          </a>
        </div>

      </div>
    </div>
  );
}

export default Education;