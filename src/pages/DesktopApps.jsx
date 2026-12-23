import React from "react";
import Cards from "../components/Cards";
import CaseCard from "../components/CaseCard";
import Faq from "../components/Faq";
import Page from "../components/Page";
import Prose from "../components/Prose";
import Section from "../components/Section";
import ServiceLinks from "../components/ServiceLinks";

const hero = {
  eyebrow: "Desktop apps",
  title: "Desktop apps that work without internet.",
  lead: "Software for Windows, Mac and Linux that keeps your data on your own computer. There are no monthly fees, and a bad connection doesn't stop your work.",
  secondary: {
    href: "/al-aliah-case-study/",
    label: "See a real desktop app",
  },
};

const reasons = [
  {
    title: "You need to work offline",
    desc: "The app and its data are on your computer, so you don't depend on a connection.",
  },
  {
    title: "Your records are private",
    desc: "They stay in your office instead of on someone else's server.",
  },
  {
    title: "You don't want another subscription",
    desc: "There's no hosting and no monthly fee to keep it running.",
  },
  {
    title: "The work happens in one place",
    desc: "One office, one main computer, and the people who use it there.",
  },
];

const features = [
  {
    title: "Alerts when you open it",
    desc: "Late payments, contracts about to end and anything else you shouldn't forget.",
  },
  {
    title: "Documents ready to print",
    desc: "Contracts, invoices, receipts and letters, filled in from your records.",
  },
  {
    title: "Search instead of folders",
    desc: "Type a name and open the right record, with its history.",
  },
  {
    title: "A clear dashboard",
    desc: "See your totals and today's problems on one screen.",
  },
  {
    title: "Backup and restore",
    desc: "Save all your data to one file, and load it on the same computer or a new one.",
  },
  {
    title: "Password protection",
    desc: "Lock the app, so only the right people can open your records.",
  },
];

const questions = [
  {
    q: "Does it really work with no internet?",
    a: (
      <>
        Yes. <a href="/al-aliah-case-study/">Al Aliah's property system</a>{" "}
        runs fully offline. You only need a connection for features that use
        the internet, such as sending an email.
      </>
    ),
  },
  {
    q: "What happens if my computer breaks?",
    a: "Your data is on that computer, so backups matter. I can add a button that saves everything to one file. Keep a copy somewhere else, and you can restore it on a new computer.",
  },
  {
    q: "Can several people use a desktop app?",
    a: (
      <>
        Yes, on the same computer. If people need to work at the same time from
        different devices, a <a href="/web-apps/">web app</a> is the better
        choice.
      </>
    ),
  },
  {
    q: "Can you change it after it's finished?",
    a: "Yes. After launch, Al Aliah needed room for more units, and I added it. Small changes and fixes are free for the first month after delivery.",
  },
];

const DesktopApps = () => {
  return (
    <Page hero={hero}>
      <Section
        title="When a desktop app is the better choice."
        intro={
          <>
            If your team works from different places or needs its data on
            phones, a <a href="/web-apps/">web app</a> suits you better.
          </>
        }
      >
        <Cards items={reasons} on="white" />
      </Section>

      <Section
        title="What your app can do."
        intro="All of these are in the desktop app I built for Al Aliah."
        tone="grey"
      >
        <Cards items={features} columns={3} />
      </Section>

      <Section title="Built with Electron." split>
        <Prose>
          <p>
            I build desktop apps with Electron, the technology behind VS Code,
            Slack and Discord. It runs on Windows, Mac and Linux.
          </p>
          <p>
            Your data goes into SQLite, a small database that lives in a file
            on your computer. That's why the app works offline, and why a
            backup can be a single file.
          </p>
        </Prose>
      </Section>

      <Section title="A desktop app I built for a client." tone="grey">
        <CaseCard name="alAliah" />
      </Section>

      <Faq items={questions} />

      <Section title="Other things I build." tone="grey">
        <ServiceLinks exclude="/desktop-apps/" />
      </Section>
    </Page>
  );
};

export default DesktopApps;
