import styles from '../DropdownCheckbox.module.scss'
import Checkbox from '../../UI/Checkbox'
import { Label } from '../../../types'

interface DropdownItemProps {
  option: Label
  isSelected: boolean
  onClick: () => void
}

export const DropdownItem = ({ option, isSelected, onClick }: DropdownItemProps) => {
  const Icon = option.icon
  
  return (
    <li className={styles.item} onClick={onClick}>
      <Icon className={styles.icon} />
      <div className={styles.listWrapper}>
        <span>{option.name}</span>
        <Checkbox isChecked={isSelected} onChange={() => undefined} />
      </div>
    </li>
  )
}
