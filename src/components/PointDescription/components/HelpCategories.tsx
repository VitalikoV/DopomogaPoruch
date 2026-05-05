import styles from '../PointDescription.module.scss'
import { labels } from '../../../content/labels'
import { Point } from '../../../types'

interface HelpCategoriesProps {
  point: Point
}

export const HelpCategories = ({ point }: HelpCategoriesProps) => {
  const options = labels.filter((label) => point.labels.includes(label.id))

  return (
    <>
      <div className={styles.line} />
      <div className={styles.subtitle}>Допомога:</div>
      {options.map((option) => {
        const Icon = option.icon
        return (
          <div className={styles.subsection} key={option.id}>
            <Icon className={styles.icon} />
            <span className={styles.text}>{option.name}</span>
          </div>
        )
      })}
    </>
  )
}
