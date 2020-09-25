import { Ref } from 'react'

export interface ModalTablePlayerActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  tableIndex: number
  onRaisePress: () => void
}
