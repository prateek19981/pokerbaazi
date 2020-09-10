import { Ref } from 'react'

export interface ModalTablePlayerActionProps {
  ref?: Ref<{ start: any, setData: any }>
  tableIndex: number
  onRaisePress: () => void
}
