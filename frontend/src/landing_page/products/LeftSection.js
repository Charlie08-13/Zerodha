import React from "react";
import googlePlayBadge from "../../media/images/googlePlayBadge.svg";
import appStoreBadge from "../../media/images/appstoreBadge.svg";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        {/* Left Image */}
        <div className="col-lg-6">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
          />
        </div>

        {/* Right Content */}
        <div className="col-lg-6 ps-lg-5 mt-5 mt-lg-0">
          <h2 className="mb-3">{productName}</h2>

          <p className="text-muted mb-4">
            {productDesription}
          </p>

          <div className="mb-4">
            <a
              href={tryDemo}
              className="text-decoration-none"
              target="_blank"
              rel="noreferrer"
            >
              Try Demo →
            </a>

            <a
              href={learnMore}
              className="text-decoration-none ms-4"
              target="_blank"
              rel="noreferrer"
            >
              Learn More →
            </a>
          </div>

          {(googlePlay || appStore) && (
            <div className="d-flex align-items-center gap-3">

              {googlePlay && (
                <a
                  href={googlePlay}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src={googlePlayBadge}
                    alt="Google Play"
                    style={{ height: "40px" }}
                  />
                </a>
              )}

              {appStore && (
                <a
                  href={appStore}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src={appStoreBadge}
                    alt="App Store"
                    style={{ height: "40px" }}
                  />
                </a>
              )}

            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default LeftSection;