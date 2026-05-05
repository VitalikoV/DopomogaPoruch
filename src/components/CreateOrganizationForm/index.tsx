import styles from './CreateOrganizationForm.module.scss'
import { useState } from 'react'
import { SimplePoint } from '../../types'
import { labels as categories } from '../../content/labels'
import { FormInput } from './components/FormInput'
import { CoordinateInputs } from './components/CoordinateInputs'
import { CategoriesGrid } from './components/CategoriesGrid'
import { FormActions } from './components/FormActions'
import { validateForm, createSimplePoint, FormDataType, FormErrors } from './utils'

/* eslint-disable camelcase */
type CreateOrganizationFormProps = {
  onSubmit: (point: SimplePoint) => Promise<void>
  onCancel: () => void
}

const INITIAL_FORM_DATA: FormDataType = {
  organization_name: '',
  formatted_address: '',
  lat: 0,
  lng: 0,
  is_open: true,
  labels: [],
}

const CreateOrganizationForm = ({ onSubmit, onCancel }: CreateOrganizationFormProps) => {
  const [formData, setFormData] = useState<FormDataType>(INITIAL_FORM_DATA)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'number' ? Number(value) : value,
    }))
  }

  const handleLabelToggle = (labelId: number) => {
    setFormData((prev) => ({
      ...prev,
      labels: prev.labels.includes(labelId)
        ? prev.labels.filter((id) => id !== labelId)
        : [...prev.labels, labelId],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const formErrors = validateForm(formData)
    setErrors(formErrors)

    if (Object.keys(formErrors).length > 0) return

    try {
      setIsSubmitting(true)
      const newPoint = createSimplePoint(formData)
      await onSubmit(newPoint)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Створити нову організацію</h2>

      <FormInput
        id="organization_name"
        name="organization_name"
        label="Назва організації"
        value={formData.organization_name}
        onChange={handleChange}
        error={errors.organization_name}
        placeholder="Введіть назву організації"
        required
      />

      <FormInput
        id="formatted_address"
        name="formatted_address"
        label="Адреса"
        value={formData.formatted_address}
        onChange={handleChange}
        error={errors.formatted_address}
        placeholder="Введіть адресу"
        required
      />

      <CoordinateInputs
        lat={formData.lat}
        lng={formData.lng}
        onChange={handleChange}
        errors={errors}
      />

      <div className={styles.formGroup}>
        <label htmlFor="is_open">
          <input
            id="is_open"
            name="is_open"
            type="checkbox"
            checked={formData.is_open}
            onChange={handleChange}
          />
          <span>Організація відкрита</span>
        </label>
      </div>

      <CategoriesGrid
        categories={categories}
        selectedLabels={formData.labels}
        onToggle={handleLabelToggle}
      />

      <FormActions onCancel={onCancel} isSubmitting={isSubmitting} />
    </form>
  )
}

export default CreateOrganizationForm
