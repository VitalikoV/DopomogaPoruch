import styles from './CreateOrganizationForm.module.scss'
import { useState } from 'react'
import { SimplePoint } from '../../types'
import { labels as categories } from '../../content/labels'

/* eslint-disable camelcase */
type CreateOrganizationFormProps = {
  onSubmit: (point: SimplePoint) => void
  onCancel: () => void
}

const CreateOrganizationForm = ({ onSubmit, onCancel }: CreateOrganizationFormProps) => {
  const [formData, setFormData] = useState({
    organization_name: '',
    formatted_address: '',
    lat: 0,
    lng: 0,
    is_open: true,
    labels: [] as number[],
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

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

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.organization_name.trim()) {
      newErrors.organization_name = 'Назва організації обов\'язкова'
    }
    if (!formData.formatted_address.trim()) {
      newErrors.formatted_address = 'Адреса обов\'язкова'
    }
    if (formData.lat === 0 && formData.lng === 0) {
      newErrors.coordinates = 'Координати обов\'язкові'
    }
    if (isNaN(formData.lat) || isNaN(formData.lng)) {
      newErrors.coordinates = 'Координати повинні бути числами'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    const newPoint: SimplePoint = {
      id: Math.floor(Math.random() * 10000),
      administrative_area_id: 0,
      ...formData,
      tz: 'Europe/Kyiv',
      next_state: {
        weekday: 2,
        time: '18:00',
      },
    }

    onSubmit(newPoint)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Створити нову організацію</h2>

      <div className={styles.formGroup}>
        <label htmlFor="organization_name">Назва організації *</label>
        <input
          id="organization_name"
          name="organization_name"
          type="text"
          value={formData.organization_name}
          onChange={handleChange}
          placeholder="Введіть назву організації"
        />
        {errors.organization_name && <span className={styles.error}>{errors.organization_name}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="formatted_address">Адреса *</label>
        <input
          id="formatted_address"
          name="formatted_address"
          type="text"
          value={formData.formatted_address}
          onChange={handleChange}
          placeholder="Введіть адресу"
        />
        {errors.formatted_address && <span className={styles.error}>{errors.formatted_address}</span>}
      </div>

      <div className={styles.coordinatesGroup}>
        <div className={styles.formGroup}>
          <label htmlFor="lat">Широта (lat) *</label>
          <input
            id="lat"
            name="lat"
            type="number"
            step="0.0001"
            value={formData.lat}
            onChange={handleChange}
            placeholder="Напр: 49.8342148"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="lng">Довгота (lng) *</label>
          <input
            id="lng"
            name="lng"
            type="number"
            step="0.0001"
            value={formData.lng}
            onChange={handleChange}
            placeholder="Напр: 24.0158855"
          />
        </div>
      </div>

      {errors.coordinates && <span className={styles.error}>{errors.coordinates}</span>}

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

      <div className={styles.formGroup}>
        <label>Категорії</label>
        <div className={styles.labelsGrid}>
          {categories.map((category) => (
            <label key={category.id} className={styles.labelCheckbox}>
              <input
                type="checkbox"
                checked={formData.labels.includes(category.id)}
                onChange={() => handleLabelToggle(category.id)}
              />
              <span>{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.cancelBtn} onClick={onCancel}>
          Скасувати
        </button>
        <button type="submit" className={styles.submitBtn}>
          Створити організацію
        </button>
      </div>
    </form>
  )
}

export default CreateOrganizationForm
