import { RefObject } from 'react'

export interface ModalCommonProps {
  /**
   * Common popup object
   */
  showCommonPopup: any

  /**
   * Close modal callback.
   */
  onCloseModal?: () => void

  /**
   * Table id of the pop up.
   */
  tableId?: string|number
}
