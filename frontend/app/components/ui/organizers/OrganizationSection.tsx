import OrganizationLogo from "./OrganizationLogo";
import RepresentativeCard from "./RepresentativeCard";
import type { Organization } from "./organizerData";
import styles from "./organizers.module.css";

export default function OrganizationSection({ organization }: { organization: Organization }) {
  const people = organization.representatives;
  return (
    <section id={organization.id} data-organization={organization.id} className={styles.organization} aria-labelledby={`${organization.id}-heading`}>
      <div className={`card ${styles.overview}`}>
        <OrganizationLogo organization={organization} />
        <div className={styles.details}>
          <h2 id={`${organization.id}-heading`} className={styles.heading}>{organization.name}</h2>
          <p className={styles.description}>{organization.description || "More information about this organization is coming soon."}</p>
          {organization.socials.length > 0 && (
            <ul className={styles.socials}>
              {organization.socials.map(({ label, url }) => (
                <li key={url}><a href={url} className={styles.socialLink} aria-label={`${organization.name} — ${label}`}>{label}</a></li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <h3 className={styles.subheading}>Meet the representatives</h3>
      <div className={styles.peopleGrid}>
        {people.map((person) => <RepresentativeCard key={person.id} person={person} />)}
        {Array.from({ length: Math.max(0, 3 - people.length) }, (_, index) => <RepresentativeCard key={`pending-${index}`} />)}
      </div>
    </section>
  );
}
