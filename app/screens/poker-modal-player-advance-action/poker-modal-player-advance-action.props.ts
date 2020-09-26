import { Ref } from 'react'

export interface ModalTablePlayerAdvanceActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  tableIndex: number
  onCloseModal: () => void
}
