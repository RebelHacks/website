import type { Metadata } from "next";
import Link from "next/link";
import HexGrid from "../components/ui/hexgrid/HexGrid";
import Header from "../components/ui/header/Header";
import Footer from "../components/ui/footer/Footer";
import OrganizationSection from "../components/ui/organizers/OrganizationSection";
import { organizations } from "../components/ui/organizers/organizerData";
import styles from "./organizers.module.css";

export const metadata: Metadata = {
  title: "Meet the Organizers - RebelHacks 2027",
  description: "Meet the student organizations and representatives behind RebelHacks.",
};

export default function OrganizersPage() {
  return (
    <>
      <HexGrid quiet />
      <Header />
      <main id="main" className={styles.page}>
        <header className={styles.intro}>
          <Link href="/#about" className={styles.back}>← Back to RebelHacks</Link>
          <h1 className={styles.title}>Meet the organizers</h1>
          <p className={styles.lead}>Get to know the organizations and people making RebelHacks possible.</p>
          <nav aria-label="Participating organizations" className={styles.nav}>
            {organizations.map(({ id, acronym }) => <a key={id} href={`#${id}`} className={styles.navLink}>{acronym}</a>)}
          </nav>
        </header>
        {organizations.map((organization) => <OrganizationSection key={organization.id} organization={organization} />)}
      </main>
      <Footer />
    </>
  );
}
