import { atom } from 'recoil'
import { useRecoilState } from 'recoil'

export const activeModalState = atom<string | null>({
  key: 'activeModalState',
  default: null,
})

export const useModalManager = () => {
  const [activeModal, setActiveModal] = useRecoilState(activeModalState)

  const openModal = (modalId: string) => {
    setActiveModal(modalId)
  }

  const closeModal = () => {
    setActiveModal(null)
  }

  const isModalOpen = (modalId: string) => {
    return activeModal === modalId
  }

  const handleModal = (modalId: string) => {
    isModalOpen(modalId) ? closeModal() : openModal(modalId)
  }

  return {
    openModal,
    closeModal,
    isModalOpen,
    activeModal,
    handleModal,
  }
}
