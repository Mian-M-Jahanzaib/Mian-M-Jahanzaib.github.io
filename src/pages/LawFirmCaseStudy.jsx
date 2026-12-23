import React from "react";
import CaseCard from "../components/CaseCard";
import Cards from "../components/Cards";
import CompareTable from "../components/CompareTable";
import Facts from "../components/Facts";
import Page from "../components/Page";
import Prose from "../components/Prose";
import Screenshot from "../components/Screenshot";
import Section from "../components/Section";
import illustrationLarge from "../assets/law-firm-illustration-1600.webp";
import illustrationSmall from "../assets/law-firm-illustration-800.webp";

const hero = {
  eyebrow: "Client case study",
  title: "Turning a one-file tracker into a secure law firm CRM.",
  lead: "A US law firm tracked its leads and cases in a single HTML file, so the data stayed in one browser. I turned it into a private web app that the whole team uses on computers and phones.",
  secondary: { href: "#result", label: "See the result" },
};

const facts = [
  ["Client", "A US law firm, name kept private"],
  ["My role", "Only developer"],
  ["Type", "Private web app, installable on phones"],
  ["Technology", "PHP, MySQL, JavaScript"],
  ["Users", "One admin and a small team"],
  ["Result", "The whole team works in one shared system"],
];

const features = [
  {
    title: "One shared database",
    desc: "Leads, cases, tasks, deadlines and payments are saved in one place, instead of a separate copy in each browser.",
  },
  {
    title: "A login for each person",
    desc: "The admin controls everything. Staff see their own cases, tasks and documents.",
  },
  {
    title: "A private document vault",
    desc: "The admin uploads a file and chooses who can open it. Each person sees a marker when something new is waiting.",
  },
  {
    title: "An app on their phones",
    desc: "I suggested making it installable, so nobody has to open a browser and find the address every time.",
  },
];

const access = [
  ["Leads and cases", "All of them", "Only their own"],
  ["Tasks", "All of them", "Only their own"],
  ["Fees and payments", "Visible", "Hidden"],
  ["Documents", "Upload, share and remove", "Open what is shared with them"],
];

const LawFirmCaseStudy = () => {
  return (
    <Page hero={hero}>
      <Section title="At a glance.">
        <Facts items={facts} />
        <Screenshot
          small={illustrationSmall}
          large={illustrationLarge}
          height="900"
          alt="Illustration of a law firm CRM on a computer, with a task list on a phone"
          caption="An illustration, not a real screen. The firm's data and name stay private."
          eager
        />
      </Section>

      <Section title="The problem." tone="grey" split>
        <Prose>
          <p>
            The firm already had a tracker with the right ideas in it: leads,
            cases, tasks, deadlines and payments. But the whole thing was one
            HTML file opened in a browser.
          </p>
          <p>
            The data stayed in that browser, so several people couldn't work
            together. The only protection was a simple passcode, not a real
            login for each person.
          </p>
        </Prose>
      </Section>

      <Section
        title="What I built."
        intro="I kept the parts the team already knew and rebuilt what was underneath."
      >
        <Cards items={features} on="white" />
      </Section>

      <Section
        title="Security and access."
        intro="Passwords are stored as hashes, wrong login attempts are limited, and people are signed out after a while without activity. Documents are kept outside the public part of the website, and every download is recorded."
        tone="grey"
      >
        <CompareTable
          caption="What the admin and staff can see and do"
          columns={["Admin", "Staff"]}
          rows={access}
        />
      </Section>

      <Section id="result" title="The result." split>
        <Prose>
          <p>
            The whole team now works in one shared system, each with their own
            login. Everyone has the app on their phone and can open it anywhere
            they have a connection.
          </p>
          <p>
            The firm didn't need a new server for it either. I used PHP and
            MySQL so the app could run on the web hosting they already had.
          </p>
          <p>
            Need something similar? See what a{" "}
            <a href="/custom-crm/">custom CRM</a> or a{" "}
            <a href="/web-apps/">web app</a> can do for you.
          </p>
        </Prose>
      </Section>

      <Section title="Another client project." tone="grey">
        <CaseCard name="alAliah" />
      </Section>
    </Page>
  );
};

export default LawFirmCaseStudy;
