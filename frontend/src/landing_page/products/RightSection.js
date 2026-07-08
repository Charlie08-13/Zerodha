import React from "react";

function RightSection({
  imageURL,
  productName,
  productDesription,
  learnMore,
}) {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        {/* Text Section */}
        <div className="col-lg-6 order-lg-1 order-2 px-lg-5">
          <h1 className="mb-3">{productName}</h1>

          <p className="text-muted mb-4">
            {productDesription}
          </p>

          <a
            href={learnMore}
            className="text-decoration-none fw-semibold"
          >
            Learn More →
          </a>
        </div>

        {/* Image Section */}
        <div className="col-lg-6 order-lg-2 order-1 text-center mb-4 mb-lg-0">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "100%" }}
          />
        </div>

      </div>
    </div>
  );
}

export default RightSection;