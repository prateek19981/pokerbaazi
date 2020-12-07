export interface ModalCommonProps {
  /**
   * Common popup object
   */
  modalData: any

  /**
   * Close modal callback.
   */
  onCloseModal?: () => void

  /**
   * Table for the pop up.
   */
  table?: any
}
