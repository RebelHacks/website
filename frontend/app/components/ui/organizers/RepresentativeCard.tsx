import Image from "next/image";
import type { Representative } from "./organizerData";
import styles from "./organizers.module.css";

export default function RepresentativeCard({ person }: { person?: Representative }) {
  const initials = person?.name.trim().split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  return (
    <article className={`card ${styles.person}`}>
      {person?.image ? (
        <Image src={person.image} alt="" width={240} height={240} className={styles.portrait} />
      ) : (
        <div className={`${styles.portrait} ${styles.initials}`} aria-hidden="true">{initials || "?"}</div>
      )}
      <h4 className={styles.personName}>{person?.name || "Representative"}</h4>
      <p className={styles.role}>{person?.role || "To be announced"}</p>
      {person?.bio && <p className={styles.description}>{person.bio}</p>}
      {person?.personalStatement && <blockquote className={styles.statement}>&ldquo;{person.personalStatement}&rdquo;</blockquote>}
      {!!person?.socials?.length && (
        <ul className={styles.socials}>
          {person.socials.map(({ label, url }) => (
            <li key={url}><a className={styles.socialLink} href={url} aria-label={`${person.name} — ${label}`}>{label}</a></li>
          ))}
        </ul>
      )}
    </article>
  );
}
