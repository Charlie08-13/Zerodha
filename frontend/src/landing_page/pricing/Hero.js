import React from "react";

import pricingEquity from "../../media/images/pricingEquity.svg";
import intradayTrades from "../../media/images/intradayTrades.svg";

function Hero() {
  return (
    <div className="container">

      {/* Heading */}
      <div className="row py-5 mt-5 border-bottom text-center">
        <h1>Pricing</h1>

        <h3 className="text-muted mt-3 fs-5">
          Free equity investments and flat ₹20 intraday and F&O trades
        </h3>
      </div>

      {/* Pricing Cards */}
      <div className="row py-5 text-center">

        <div className="col-lg-4 col-md-6 mb-5">
          <img
            src={pricingEquity}
            alt="Free Equity Delivery"
            className="img-fluid mb-4"
            style={{ height: "150px" }}
          />

          <h3 className="fs-4">Free equity delivery</h3>

          <p className="text-muted">
            All equity delivery investments (NSE, BSE) are absolutely free —
            ₹0 brokerage.
          </p>
        </div>

        <div className="col-lg-4 col-md-6 mb-5">
          <img
            src={intradayTrades}
            alt="Intraday Trades"
            className="img-fluid mb-4"
            style={{ height: "150px" }}
          />

          <h3 className="fs-4">Intraday and F&O trades</h3>

          <p className="text-muted">
            Flat ₹20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity.
          </p>
        </div>

        <div className="col-lg-4 col-md-12 mb-5">
          <img
            src={pricingEquity}
            alt="Direct Mutual Funds"
            className="img-fluid mb-4"
            style={{ height: "150px" }}
          />

          <h3 className="fs-4">Free direct MF</h3>

          <p className="text-muted">
            All direct mutual fund investments are absolutely free —
            ₹0 commissions & DP charges.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Hero;