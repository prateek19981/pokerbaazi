import { RefObject } from 'react'

export interface ModalCommonProps {
  /**
   * Array of buttons.
   */
  showButtons?: Array<string>

  /**
   * Function for text and button handler with label.
   */
  showCommonPopup: RefObject<{ buttons: { label: string; handler: () => void }[]; header: string; description: string }>

  /**
   * Close modal callback.
   */
  onCloseModal: () => void

  /**
   * Table id of the pop up.
   */
  tableId: number
}
