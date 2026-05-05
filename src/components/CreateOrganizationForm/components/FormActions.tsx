import styles from '../CreateOrganizationForm.module.scss'

interface FormActionsProps {
  onCancel: () => void
  isSubmitting?: boolean
}

export const FormActions = ({ onCancel, isSubmitting = false }: FormActionsProps) => {
  return (
    <div className={styles.actions}>
      <button 
        type="button" 
        className={styles.cancelBtn} 
        onClick={onCancel}
        disabled={isSubmitting}
      >
        Скасувати
      </button>
      <button 
        type="submit" 
        className={styles.submitBtn}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Створення...' : 'Створити організацію'}
      </button>
    </div>
  )
}
