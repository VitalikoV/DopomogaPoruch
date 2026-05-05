import styles from '../CreateOrganizationForm.module.scss'

interface CoordinateInputsProps {
  lat: number
  lng: number
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  errors: Record<string, string>
}

export const CoordinateInputs = ({ lat, lng, onChange, errors }: CoordinateInputsProps) => {
  return (
    <>
      <div className={styles.coordinatesGroup}>
        <div className={styles.formGroup}>
          <label htmlFor="lat">Широта (lat) *</label>
          <input
            id="lat"
            name="lat"
            type="number"
            step="0.0001"
            value={lat}
            onChange={onChange}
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
            value={lng}
            onChange={onChange}
            placeholder="Напр: 24.0158855"
          />
        </div>
      </div>

      {errors.coordinates && <span className={styles.error}>{errors.coordinates}</span>}
    </>
  )
}
