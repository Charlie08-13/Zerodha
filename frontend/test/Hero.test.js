import React from "react";
import { render, screen } from "@testing-library/react";
import Hero from "../components/Hero";  
import "@testing-library/jest-dom/extend-expect";

describe("Hero component", () => {
  test("renders the hero image", () => {
    render(<Hero />); 
    const heroImage = screen.getByAltText("Hero Image");
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "media/hero-image.jpg");  
  });
  });