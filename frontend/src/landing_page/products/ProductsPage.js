import React from "react";

import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

// Import Images
import kite from "../../media/images/kite.png";
import consoleImg from "../../media/images/console.png";
import coin from "../../media/images/coin.png";
import kiteConnect from "../../media/images/kiteconnect.png";
import varsity from "../../media/images/varsity.png";

function ProductsPage() {
  return (
    <>
      <Hero />

      <LeftSection
        imageURL={kite}
        productName="Kite"
        productDesription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo="#"
        learnMore="#"
        googlePlay="#"
        appStore="#"
      />

      <RightSection
        imageURL={consoleImg}
        productName="Console"
        productDesription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learnMore="#"
      />

      <LeftSection
        imageURL={coin}
        productName="Coin"
        productDesription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        tryDemo="#"
        learnMore="#"
        googlePlay="#"
        appStore="#"
      />

      <RightSection
        imageURL={kiteConnect}
        productName="Kite Connect API"
        productDesription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our client base."
        learnMore="#"
      />

      <LeftSection
        imageURL={varsity}
        productName="Varsity Mobile"
        productDesription="An easy-to-grasp collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        tryDemo="#"
        learnMore="#"
        googlePlay="#"
        appStore="#"
      />

      <p className="text-center mt-5 mb-5">
        Want to know more about our technology stack? Check out the
        <a
          href="https://zerodha.tech"
          target="_blank"
          rel="noopener noreferrer"
          className="text-decoration-none ms-1"
        >
          Zerodha.tech
        </a>{" "}
        blog.
      </p>

      <Universe />
    </>
  );
}

export default ProductsPage;