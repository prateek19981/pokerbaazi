export interface CashierWithdrawPaymentModeProps {
  navigation: any
  route: {
    params: {
      upiDisabled: boolean
    }
  }
}

export interface ModeTypeProps {
  testId?: string
  selected: boolean
  onPress: FunctionType
  onEditPress?: FunctionType
  onCancelPress?: FunctionType
  title: string
  subtitle: string
  editable?: boolean
  defaultMode?: boolean
  disabled?: boolean
  isUnderVerification?: boolean
  isLoading?: boolean
  showIntroducing?: boolean
  mode?: string
  borderColor?: string
}
