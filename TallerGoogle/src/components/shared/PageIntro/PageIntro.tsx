import styles from './PageIntro.module.css'

export function PageIntro({
  label,
  title,
  description,
}: {
  label: string
  title: string
  description: string
}) {
  return (
    <header className={'shell ' + styles.intro}>
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p className={styles.description}>{description}</p>
    </header>
  )
}
