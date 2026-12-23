import React from "react";
import CaseCard from "../components/CaseCard";
import Cards from "../components/Cards";
import ClientQuote from "../components/ClientQuote";
import Facts from "../components/Facts";
import Page from "../components/Page";
import Prose from "../components/Prose";
import Screenshot from "../components/Screenshot";
import Section from "../components/Section";
import { AL_ALIAH_REPO } from "../links";
import backupLarge from "../assets/al-aliah/backup-1600.webp";
import backupSmall from "../assets/al-aliah/backup-800.webp";
import contractsLarge from "../assets/al-aliah/contracts-1600.webp";
import contractsSmall from "../assets/al-aliah/contracts-800.webp";
import dashboardLarge from "../assets/al-aliah/dashboard-1600.webp";
import dashboardSmall from "../assets/al-aliah/dashboard-800.webp";
import unitsLarge from "../assets/al-aliah/units-1600.webp";
import unitsSmall from "../assets/al-aliah/units-800.webp";

const hero = {
  eyebrow: "Client case study",
  title: "From one Excel sheet to a full property management system.",
  lead: "Al Aliah International manages a mixed-use building with 30+ units in Abu Dhabi. I built them an offline desktop app that keeps tenants, contracts, payments and paperwork in one place.",
  secondary: { href: "#result", label: "See the result" },
};

const facts = [
  ["Client", "Al Aliah International, Abu Dhabi"],
  ["My role", "Only developer, from the first idea to delivery"],
  ["Built", "March to May 2026"],
  ["Type", "Offline desktop app"],
  ["Technology", "Electron.js, React, TypeScript, SQLite"],
  ["Result", "70–80% less manual work, as reported by the client"],
];

const features = [
  {
    title: "Alerts on opening",
    desc: "Missed payments, bounced cheques, expiring leases and pending refunds show up as soon as the app opens.",
  },
  {
    title: "Units and tenants",
    desc: "Apartments, offices and shops, with each tenant's details, family members and history.",
  },
  {
    title: "Contracts",
    desc: "Create, renew and close leases, and see how many days each one has left.",
  },
  {
    title: "Payments",
    desc: "A ledger for every unit, with rent schedules, cheques and refunds.",
  },
  {
    title: "Documents in a few clicks",
    desc: "Contracts, offer letters, tax invoices, receipts and legal notices, filled in from saved data and ready to print.",
  },
  {
    title: "Backup and password",
    desc: "All the data can be saved to one file and restored later. A password protects the app.",
  },
];

const halfWidth = "(min-width: 1280px) 532px, (min-width: 1024px) 42vw, 90vw";

const AlAliahCaseStudy = () => {
  return (
    <Page hero={hero}>
      <Section title="At a glance.">
        <Facts items={facts} />
        <Screenshot
          small={dashboardSmall}
          large={dashboardLarge}
          height="765"
          alt="Al Aliah dashboard with unit totals, expiring leases, bounced cheques and pending refunds (demo data)"
          caption="The dashboard. All names and numbers in these screenshots are demo data."
          eager
        />
      </Section>

      <Section title="The problem." tone="grey" split>
        <Prose>
          <p>
            The building's records were kept in one Excel sheet that had to be
            updated by hand. Photos and videos of documents sat in drives with
            no clear order, so finding one meant digging through folders.
          </p>
          <p>
            Nothing warned the team when a payment was missed or a contract was
            about to end. Someone had to remember.
          </p>
        </Prose>
      </Section>

      <Section
        title="What I built."
        intro="Two things were clear from the start: it had to work offline, and it had to run on a PC. This is what the finished app does."
      >
        <Cards items={features} columns={3} on="white" />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-6">
          <div className="lg:col-span-2">
            <Screenshot
              small={contractsSmall}
              large={contractsLarge}
              height="765"
              alt="Contracts screen showing the days remaining on each lease (demo data)"
              caption="Active contracts, with the days left on each one."
            />
          </div>
          <Screenshot
            small={unitsSmall}
            large={unitsLarge}
            height="765"
            sizes={halfWidth}
            alt="Units screen with occupancy totals, search and a table of apartments (demo data)"
            caption="Every unit, who lives there and whether it's vacant."
          />
          <Screenshot
            small={backupSmall}
            large={backupLarge}
            height="765"
            sizes={halfWidth}
            alt="Settings screen with one button to export a backup and one to restore it"
            caption="One button saves a backup, another restores it."
          />
        </div>
      </Section>

      <Section title="The hardest part." tone="grey" split>
        <Prose>
          <p>
            It wasn't the code. It was understanding what they really needed.
            The details weren't clear at first, and they asked for new modules
            all through development. I kept talking to them and improving the
            app until it fit the way they work.
          </p>
          <p>
            The company was also careful about hiring a developer from another
            country. They tested the app in their own work, and they still use
            it today.
          </p>
        </Prose>
      </Section>

      <Section
        id="result"
        title="The result."
        intro={
          <>
            The client says the app cut their manual work by 70–80%. After
            launch they needed room for more units, and I added it. The
            technical details are on{" "}
            <a href={AL_ALIAH_REPO} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            .
          </>
        }
      >
        <ClientQuote on="white" />
      </Section>

      <Section title="Another client project." tone="grey">
        <CaseCard name="lawFirm" />
      </Section>
    </Page>
  );
};

export default AlAliahCaseStudy;
