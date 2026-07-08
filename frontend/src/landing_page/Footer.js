import React from "react";
import { Link } from "react-router-dom";
import logo from "../media/images/logo.svg";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#fafafa" }}>
      <div className="container border-top mt-5 pt-5">
        <div className="row">

          {/* Logo */}
          <div className="col-lg-3 col-md-6 mb-4">
            <img
              src={logo}
              alt="Zerodha Logo"
              style={{ width: "150px" }}
            />

            <p className="text-muted mt-3" style={{ fontSize: "14px" }}>
              © 2010 - 2024, Not Zerodha Broking Ltd.
              <br />
              All rights reserved.
            </p>
          </div>

          {/* Company */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5>Company</h5>

            <Link to="/about" className="d-block text-decoration-none mb-2">
              About
            </Link>

            <Link to="/product" className="d-block text-decoration-none mb-2">
              Products
            </Link>

            <Link to="/pricing" className="d-block text-decoration-none mb-2">
              Pricing
            </Link>

            <a href="#" className="d-block text-decoration-none mb-2">
              Referral programme
            </a>

            <a href="#" className="d-block text-decoration-none mb-2">
              Careers
            </a>

            <a href="#" className="d-block text-decoration-none mb-2">
              Zerodha.tech
            </a>

            <a href="#" className="d-block text-decoration-none mb-2">
              Press & Media
            </a>

            <a href="#" className="d-block text-decoration-none">
              Zerodha Cares (CSR)
            </a>
          </div>

          {/* Support */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5>Support</h5>

            <Link to="/support" className="d-block text-decoration-none mb-2">
              Contact
            </Link>

            <a href="#" className="d-block text-decoration-none mb-2">
              Support Portal
            </a>

            <a href="#" className="d-block text-decoration-none mb-2">
              Z-Connect Blog
            </a>

            <a href="#" className="d-block text-decoration-none mb-2">
              List of Charges
            </a>

            <a href="#" className="d-block text-decoration-none">
              Downloads & Resources
            </a>
          </div>

          {/* Account */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5>Account</h5>

            <Link to="/signup" className="d-block text-decoration-none mb-2">
              Open an Account
            </Link>

            <a href="#" className="d-block text-decoration-none mb-2">
              Fund Transfer
            </a>

            <a href="#" className="d-block text-decoration-none">
              60 Day Challenge
            </a>
          </div>
        </div>

        <div
          className="border-top pt-4 mt-4 text-muted"
          style={{ fontSize: "13px", lineHeight: "1.8" }}
        >
            <p>
            Zerodha Broking Ltd.: Member of NSE​ &​ BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>

             <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
          <div class="footer-graveyard-links text-center">
			<ul>
				<li>
					<a rel="nofollow" href="https://nseindia.com">NSE</a>
				</li>
				<li>
					<a rel="nofollow" href="https://www.bseindia.com/">BSE</a>
				</li>
				<li>
					<a rel="nofollow" href="https://www.mcxindia.com/">MCX</a>
				</li>
				<li>
					<a rel="nofollow" href="https://mseindia.com/">MSEI</a>
				</li>
				<li>
					<a href="https://zerodha.com/terms-and-conditions/">Terms &amp; conditions</a>
				</li>
				<li>
					<a href="https://zerodha.com/policies-and-procedures/">Policies &amp; procedures</a>
				</li>
				<li>
					<a href="https://zerodha.com/privacy-policy/">Privacy policy</a>
				</li>
				<li>
					<a href="https://zerodha.com/disclosure/">Disclosure</a>
				</li>
				<li>
					<a href="https://zerodha.com/investor-attention/">For investor's attention</a>
				</li>
				<li>
					<a href="https://zerodha.com/tos/investor-charter/">Investor charter</a>
				</li>
				<li>
					<a href="https://zerodha.com/sitemap/">Sitemap</a>
				</li>
			</ul>
		</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;