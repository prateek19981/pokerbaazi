import { RefObject } from 'react'

export interface ModalCommonProps {
  /**
   * Array of buttons.
   */
  showButtons?: Array<string>

  /**
   * Function for text and button handler with label.
   */
  // showCommonPopup: RefObject<{ buttons: { label: string; handler: () => void }[]; header: string; description: string }>
  showCommonPopup: any

  /**
   * Close modal callback.
   */
  onCloseModal?: () => void

  /**
   * Table index of the pop up.
   */
  // tableIndex: number
  table?: any
}
