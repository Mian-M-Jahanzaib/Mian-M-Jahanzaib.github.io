import React from "react";
import Cards from "../components/Cards";
import CaseCard from "../components/CaseCard";
import Faq from "../components/Faq";
import Page from "../components/Page";
import Prose from "../components/Prose";
import Section from "../components/Section";
import ServiceLinks from "../components/ServiceLinks";

const hero = {
  eyebrow: "Web apps",
  title: "Web apps your team can open anywhere.",
  lead: "CRMs, admin panels, client portals and first versions for startups. They open in any browser and can be installed on a phone like an app.",
  secondary: { href: "/law-firm-case-study/", label: "See a real web app" },
};

const types = [
  {
    title: "Business systems",
    desc: "CRMs, inventory, admin panels and dashboards your team uses every day.",
  },
  {
    title: "Client portals",
    desc: "A private place where your clients log in and see their files, payments or progress.",
  },
  {
    title: "First versions for startups",
    desc: "An MVP with the few features that matter, so real people can start using it.",
  },
  {
    title: "Online stores",
    desc: "A shop with its own admin area for orders, stock and products.",
  },
  {
    title: "Websites",
    desc: "Landing pages and content sites coded from scratch, without templates.",
  },
  {
    title: "Apps you already have",
    desc: "Bug fixes, new features and connections to other software.",
  },
];

const benefits = [
  {
    title: "It fits every screen",
    desc: "The same app works on phones, tablets and computers.",
  },
  {
    title: "It installs without an app store",
    desc: "People add it to their home screen and open it with one tap.",
  },
  {
    title: "Each person has a login",
    desc: "Roles decide what someone can see and change.",
  },
  {
    title: "It can use hosting you already have",
    desc: "If your website's hosting can run it, there's no new server to pay for.",
  },
];

const questions = [
  {
    q: "Does a web app work on phones?",
    a: "Yes. I build it to fit phones, tablets and computers. It can also be installed as a PWA, which puts an icon on the home screen without going through an app store.",
  },
  {
    q: "Does it work without internet?",
    a: (
      <>
        A web app needs a connection. If you have to work offline, a{" "}
        <a href="/desktop-apps/">desktop app</a> is the better choice.
      </>
    ),
  },
  {
    q: "Do I need new hosting?",
    a: "Not always. If your current hosting can run the app, it can live there on its own address, like the law firm's does. If not, I'll tell you what you need.",
  },
  {
    q: "Can you build a first version of my startup idea?",
    a: "Yes. We pick the few features your first users need, and I build those first. A small version takes one to two weeks, and a bigger one about a month to six weeks.",
  },
];

const WebApps = () => {
  return (
    <Page hero={hero}>
      <Section title="What I build for the web.">
        <Cards items={types} columns={3} on="white" />
      </Section>

      <Section title="Why a web app works well for a team." tone="grey">
        <Cards items={benefits} />
      </Section>

      <Section title="The technology I use." split>
        <Prose>
          <p>
            I work with React and Next.js for the screens, Node.js or PHP for
            the server, and PostgreSQL or MySQL for the data.
          </p>
          <p>
            The choice depends on what you already have. The law firm had
            ordinary web hosting, so I used PHP and MySQL, and the app runs
            there today.
          </p>
          <p>
            You don't need to know any of this to start. Tell me what the app
            should do, and I'll explain the options in plain words.
          </p>
        </Prose>
      </Section>

      <Section
        title="Web apps I've built."
        intro={
          <>
            One for a client is below. My own projects include{" "}
            <a
              href="https://jahanzaib-store.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              an online store
            </a>{" "}
            with an admin area, and{" "}
            <a
              href="https://digisphere.iblogger.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              DigiSphere
            </a>
            , a blog platform I wrote from scratch.
          </>
        }
        tone="grey"
      >
        <CaseCard name="lawFirm" />
      </Section>

      <Faq items={questions} />

      <Section title="Other things I build." tone="grey">
        <ServiceLinks exclude="/web-apps/" />
      </Section>
    </Page>
  );
};

export default WebApps;
