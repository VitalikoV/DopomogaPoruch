import styles from '../CreateOrganizationForm.module.scss'

interface FormInputProps {
  id: string
  name: string
  label: string
  type?: string
  step?: string
  placeholder?: string
  value: string | number
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
  required?: boolean
}

export const FormInput = ({
  id,
  name,
  label,
  type = 'text',
  step,
  placeholder,
  value,
  onChange,
  error,
  required = false,
}: FormInputProps) => {
  return (
    <div className={styles.formGroup}>
      <label htmlFor={id}>
        {label}
        {required && ' *'}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        step={step}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  )
}
