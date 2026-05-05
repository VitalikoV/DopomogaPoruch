import styles from '../CreateOrganizationForm.module.scss'
import { Label } from '../../../types'

interface CategoriesGridProps {
  categories: Label[]
  selectedLabels: number[]
  onToggle: (labelId: number) => void
}

export const CategoriesGrid = ({ categories, selectedLabels, onToggle }: CategoriesGridProps) => {
  return (
    <div className={styles.formGroup}>
      <label>Категорії</label>
      <div className={styles.labelsGrid}>
        {categories.map((category) => (
          <label key={category.id} className={styles.labelCheckbox}>
            <input
              type="checkbox"
              checked={selectedLabels.includes(category.id)}
              onChange={() => onToggle(category.id)}
            />
            <span>{category.name}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
