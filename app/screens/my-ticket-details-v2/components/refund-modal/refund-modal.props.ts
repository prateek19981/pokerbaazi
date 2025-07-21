import { ILazyLoadedModalChildProps } from '@components'
import { MyTicketsRefundModalParams, MyTicketsResponseType } from '@constants'

export interface UpdateParams {
  code: MyTicketsResponseType | string
  numberOfTickets: number
  totalAmount: number | string
  showViewPastBtn: boolean
}

export interface RefundModalProps extends ILazyLoadedModalChildProps {
  ticketData: MyTicketsRefundModalParams
  onUpdate: ({
    code,
    numberOfTickets,
    totalAmount,
    showViewPastBtn
  }: UpdateParams) => void
}
export interface IRefundModal extends RefundModalProps {
  hide: () => void
  visible: boolean
}

export enum TicketOperation {
  INCREMENT = 1,
  DECREMENT = -1
}

export interface RefundDataConfig {
  noOfTickets: number
  refundAmount: number | string
  processingFee: number | string
  totalTicketAmount: number | string
}

export interface TicketCounterProps {
  onIncrement: () => void
  onDecrement: () => void
  currentTickets: number
  totalTickets: number
}