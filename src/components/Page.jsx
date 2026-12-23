import React from "react";
import Contact from "./Contact";
import PageHero from "./PageHero";
import SiteHeader from "./SiteHeader";

// Layout of every page except the homepage
const Page = ({ hero, children }) => {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero {...hero} />
        {children}
        <Contact />
      </main>
    </>
  );
};

export default Page;
