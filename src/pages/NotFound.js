import React from "react";
import { PageHero, Btn } from "../components/ui/ui";
import useSeo from "../hooks/useSeo";

const fallback = { title: "Page not found | CAPI Group" };

const NotFound = () => {
  useSeo(null, fallback);
  return (
    <PageHero eyebrow="404" title="This page doesn’t exist" intro="The link may be old, or the address may have a typo.">
      <Btn to="/">Go to the home page</Btn>
      <Btn to="/contact/" variant="ghost">Contact us</Btn>
    </PageHero>
  );
};

export default NotFound;
