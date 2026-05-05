/* eslint-disable camelcase */
import { SimplePoint } from '../../types'

export type FormDataType = {
  organization_name: string
  formatted_address: string
  lat: number
  lng: number
  is_open: boolean
  labels: number[]
}

export type FormErrors = Record<string, string>

export const validateForm = (formData: FormDataType): FormErrors => {
  const errors: FormErrors = {}

  if (!formData.organization_name.trim()) {
    errors.organization_name = "Назва організації обов'язкова"
  }

  if (!formData.formatted_address.trim()) {
    errors.formatted_address = 'Адреса обов\'язкова'
  }

  if (formData.lat === 0 && formData.lng === 0) {
    errors.coordinates = 'Координати обов\'язкові'
  }

  if (isNaN(formData.lat) || isNaN(formData.lng)) {
    errors.coordinates = 'Координати повинні бути числами'
  }

  return errors
}

export const createSimplePoint = (formData: FormDataType): SimplePoint => {
  return {
    id: Math.floor(Math.random() * 10000),
    administrative_area_id: 0,
    ...formData,
    tz: 'Europe/Kyiv',
    next_state: {
      weekday: 2,
      time: '18:00',
    },
  }
}
