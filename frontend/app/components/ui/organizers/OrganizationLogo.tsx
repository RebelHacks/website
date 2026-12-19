import Image from "next/image";
import type { Organization } from "./organizerData";
import styles from "./organizers.module.css";

export default function OrganizationLogo({ organization }: { organization: Organization }) {
  return (
    <div className={styles.logo}
      data-organization={organization.id}
      aria-hidden="true"
    >
      {organization.logo ? (
        <Image src={organization.logo} alt="" fill sizes="160px" className={styles.logoImage} />
      ) : (
        <span className={styles.initials}>{organization.acronym}</span>
      )}
    </div>
  );
}
