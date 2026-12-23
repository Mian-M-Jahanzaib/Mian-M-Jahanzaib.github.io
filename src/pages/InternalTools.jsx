import React from "react";
import Cards from "../components/Cards";
import CaseCard from "../components/CaseCard";
import CompareTable from "../components/CompareTable";
import Faq from "../components/Faq";
import Page from "../components/Page";
import Section from "../components/Section";
import ServiceLinks from "../components/ServiceLinks";

const hero = {
  eyebrow: "Internal tools",
  title: "Internal tools that replace messy spreadsheets and paperwork.",
  lead: "When a business runs on spreadsheets, papers, chats and memory, things get missed. I build one tool that keeps everything in one place, as a web app or a desktop app.",
  secondary: { href: "/al-aliah-case-study/", label: "See a real example" },
};

const signs = [
  {
    title: "The same details get typed again and again",
    desc: "One change means updating three files, and sooner or later one of them is wrong.",
  },
  {
    title: "Finding one document takes too long",
    desc: "Files sit in drives, chats and email, with no link to the client or job they belong to.",
  },
  {
    title: "Someone has to remember everything",
    desc: "Payments, renewals and follow-ups depend on one person's memory.",
  },
  {
    title: "Only one person can use the file",
    desc: "The tracker lives on one computer, so nobody else knows what's going on.",
  },
];

const features = [
  {
    title: "Keep every record together",
    desc: "Search for a name and see the details, documents and history in one place.",
  },
  {
    title: "Warn you in time",
    desc: "Open it and see what's due, late or about to expire.",
  },
  {
    title: "Prepare your documents",
    desc: "Contracts, invoices, receipts and letters, filled in from your records.",
  },
  {
    title: "Show people only their part",
    desc: "The owner sees everything. Staff see what they need for their work.",
  },
  {
    title: "Do the counting",
    desc: "Totals, unpaid balances and workload, without building a report by hand.",
  },
  {
    title: "Back up your data",
    desc: "Save a full copy whenever you want, and restore it when you need it.",
  },
];

const comparison = [
  ["Best for", "Teams in different places", "One office or one computer"],
  ["Internet", "Needed", "Not needed"],
  ["Phones", "Yes, it can be installed like an app", "No, computers only"],
  ["Your data", "On your web hosting", "On your own computer"],
  ["Running cost", "Web hosting", "No monthly fees"],
  ["Updates", "Everyone gets them at once", "Installed on each computer"],
  [
    "Real example",
    <a href="/law-firm-case-study/">Law firm CRM</a>,
    <a href="/al-aliah-case-study/">Property management system</a>,
  ],
];

const questions = [
  {
    q: "How long does it take to build an internal tool?",
    a: "A small tool usually takes one to two weeks. A bigger one with several parts takes about a month to six weeks.",
  },
  {
    q: "How much does an internal tool cost?",
    a: "It depends on what the tool has to do, so I give you a quote instead of a fixed price. Tell me how you work today, and I can price it from there.",
  },
  {
    q: "What if I don't know exactly what I need?",
    a: (
      <>
        That's normal. Show me how you work today, and we'll decide together
        what to build first.{" "}
        <a href="/al-aliah-case-study/">Al Aliah's system</a> started the same
        way.
      </>
    ),
  },
  {
    q: "Can you improve a tool we already have?",
    a: (
      <>
        Yes. The <a href="/law-firm-case-study/">law firm</a> already had a
        tracker in a single HTML file. I kept the parts that worked and turned
        it into a secure app for the whole team.
      </>
    ),
  },
];

const InternalTools = () => {
  return (
    <Page hero={hero}>
      <Section title="Signs that you need one.">
        <Cards items={signs} on="white" />
      </Section>

      <Section
        title="What your tool can do."
        intro="All of these are in tools I've delivered to clients."
        tone="grey"
      >
        <Cards items={features} columns={3} />
      </Section>

      <Section
        title="Web app or desktop app?"
        intro="I build both. This is how they compare."
      >
        <CompareTable
          on="white"
          caption="Web app compared with desktop app"
          columns={["Web app", "Desktop app"]}
          rows={comparison}
        />
      </Section>

      <Section title="Two tools I built for clients." tone="grey">
        <div className="space-y-6">
          <CaseCard name="alAliah" />
          <CaseCard name="lawFirm" />
        </div>
      </Section>

      <Faq items={questions} />

      <Section title="Other things I build." tone="grey">
        <ServiceLinks exclude="/internal-tools/" />
      </Section>
    </Page>
  );
};

export default InternalTools;
