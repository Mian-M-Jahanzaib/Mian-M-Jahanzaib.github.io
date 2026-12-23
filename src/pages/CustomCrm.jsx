import React from "react";
import Cards from "../components/Cards";
import CaseCard from "../components/CaseCard";
import CompareTable from "../components/CompareTable";
import Faq from "../components/Faq";
import Page from "../components/Page";
import Prose from "../components/Prose";
import Section from "../components/Section";
import ServiceLinks from "../components/ServiceLinks";

const hero = {
  eyebrow: "Custom CRM",
  title: "A custom CRM that fits the way you work.",
  lead: "Track leads, clients, tasks, payments and documents in one system that follows your own steps. It can be a web app for the whole team or a desktop app for one office.",
  secondary: { href: "/law-firm-case-study/", label: "See a law firm's CRM" },
};

const features = [
  {
    title: "Lead stages",
    desc: "Follow every lead from the first contact to a signed client, and see who needs a reply.",
  },
  {
    title: "Client records",
    desc: "Contact details, notes, documents and history on one page.",
  },
  {
    title: "Tasks and deadlines",
    desc: "Give work to someone, repeat regular tasks and spot what's overdue.",
  },
  {
    title: "Payments",
    desc: "See what was charged, what was paid and who still owes you.",
  },
  {
    title: "Logins and roles",
    desc: "Decide who can see fees, files and other people's clients.",
  },
  {
    title: "Reports",
    desc: "See where your leads come from, what you earned and who has too much work.",
  },
];

const comparison = [
  ["Getting started", "Same day", "About one to six weeks"],
  ["Fit", "You adapt to it", "It follows your steps"],
  [
    "Cost",
    "Usually a monthly fee for each user",
    "One quote for the build, plus hosting if it's a web app",
  ],
  ["Changes", "The vendor decides", "You decide"],
  ["Best for", "Common sales processes", "Teams with their own way of working"],
];

const questions = [
  {
    q: "How long does a custom CRM take?",
    a: "A small CRM can be ready in one to two weeks. With roles, documents, payments and reports it's a bigger project, usually a month to six weeks.",
  },
  {
    q: "Is it more expensive than a subscription?",
    a: "Usually at the start, yes. After that you don't pay for each user every month, so it depends on the size of your team and how long you'll use it. I'll give you a quote, so you can compare the two.",
  },
  {
    q: "Can my team use it on their phones?",
    a: (
      <>
        Yes, if we build it as a <a href="/web-apps/">web app</a>. The law
        firm's team installed theirs and opens it like any other app.
      </>
    ),
  },
  {
    q: "Can I hide things from my staff?",
    a: "Yes. Each person gets their own login, and you decide what they see. Staff could open only their own tasks and documents, for example, while fees stay hidden.",
  },
];

const CustomCrm = () => {
  return (
    <Page hero={hero}>
      <Section title="Do you need a custom CRM?" split>
        <Prose>
          <p>
            Not always. If a ready-made CRM already matches how you work, start
            with that. It's faster, and you can begin today.
          </p>
          <p>
            A custom one makes sense when your team has to work around the
            software: you pay for features nobody opens, your steps don't match
            its steps, and the important details still end up in a spreadsheet.
          </p>
          <p>
            It also makes sense when you need more than sales, such as
            documents, deadlines or billing. That's a CRM and an{" "}
            <a href="/internal-tools/">internal tool</a> in one.
          </p>
        </Prose>
      </Section>

      <Section
        title="What your CRM can include."
        intro="You only get the parts you need."
        tone="grey"
      >
        <Cards items={features} columns={3} />
      </Section>

      <Section title="Ready-made or custom?">
        <CompareTable
          on="white"
          caption="Ready-made CRM compared with custom CRM"
          columns={["Ready-made CRM", "Custom CRM"]}
          rows={comparison}
        />
      </Section>

      <Section title="A CRM I built for a client." tone="grey">
        <CaseCard name="lawFirm" />
      </Section>

      <Faq items={questions} />

      <Section title="Other things I build." tone="grey">
        <ServiceLinks exclude="/custom-crm/" />
      </Section>
    </Page>
  );
};

export default CustomCrm;
