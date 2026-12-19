import Link from "next/link";
import OrganizationLogo from "./OrganizationLogo";
import { organizations } from "./organizerData";
import styles from "./organizers.module.css";

export default function OrganizersPreview() {
  return (
    <Link href="/organizers" className={`card full ${styles.preview}`} aria-labelledby="organizers-preview-heading">
      <div className={styles.previewHeader}>
        <div>
          <h3 id="organizers-preview-heading" className={styles.heading}>Meet the organizers</h3>
          <p className={styles.description}>Get to know the student organizations behind RebelHacks.</p>
        </div>
        <span aria-hidden="true" className={styles.arrow}>→</span>
      </div>
      <ul className={styles.logoGrid}>
        {organizations.map((organization) => (
          <li key={organization.id} className={styles.logoItem}>
            <OrganizationLogo organization={organization} />
            <span>{organization.name}</span>
          </li>
        ))}
      </ul>
      <span className={styles.cta}>Meet the clubs and their representatives <span aria-hidden="true">→</span></span>
    </Link>
  );
}
