import styles from '../DropdownCheckbox.module.scss'

interface DropdownActionsProps {
  onClear: () => void
  onSubmit: () => void
}

export const DropdownActions = ({ onClear, onSubmit }: DropdownActionsProps) => {
  return (
    <>
      <div className={styles.separator} />
      <div className={styles.options}>
        <button className={styles.clear} onClick={onClear}>
          Очистити
        </button>
        <button className={styles.show} onClick={onSubmit}>
          Показати
        </button>
      </div>
    </>
  )
}
