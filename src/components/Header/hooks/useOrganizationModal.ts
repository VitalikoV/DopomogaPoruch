import { useState } from 'react'
import { SimplePoint } from '../../../types'
import { addPoint } from '../../../lib/requests'

export const useOrganizationModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleOpenModal = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleCreateOrganization = async (newPoint: SimplePoint) => {
    await addPoint(newPoint)
    setIsModalOpen(false)
    window.location.reload()
  }

  return {
    isModalOpen,
    handleOpenModal,
    handleCloseModal,
    handleCreateOrganization,
  }
}
