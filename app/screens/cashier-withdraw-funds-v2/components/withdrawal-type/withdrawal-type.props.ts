export type WithdrawTypeModalProps = {
  isVisible: boolean
  taxBreakup: Array<{ [info: string]: string | number | boolean }>
  onConfirm: FunctionType
  onClose: FunctionType
  selectedMethod: string
  instantAvailableCount: number
  instantMaxCount: number
  isInstantWithdrawLimitExhausted: boolean
  normalWithdraw: ObjectType
  instantWithdraw: ObjectType
  taxes: number
  isInstantWithdrawLimitUnavailable: boolean
  withdrawalCountLimits: any
  isOpenedFromFTW?: boolean
  withdrawalAmount?: string
  isInstantUsed: boolean
  isInstantWithdrawDisabled: boolean
  tdsPercentage: number
}
