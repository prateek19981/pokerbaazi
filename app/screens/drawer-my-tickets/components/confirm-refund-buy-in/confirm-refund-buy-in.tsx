import { CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './confirm-refund-buy-in.styles'

export interface IConfirmRefundBuyIn {
  containerStyle?: ObjectType
  refundableAmount: number
}
const ConfirmRefundBuyIn: React.FunctionComponent<IConfirmRefundBuyIn> = (props) => {
  const { colors } = useTheme()

  const styles = makeStyles(colors)
  const { containerStyle, refundableAmount } = props
  return (
    <CustomView style={[styles.ConfirmRefund, containerStyle]}>
      <CustomView style={styles.ConfirmRefundSub1Container}>
        <CustomText style={styles.ConfirmRefundTitle}>Ticket Buyin</CustomText>
        <CustomText style={styles.ConfirmRefundTicketBuyInAmount}>+₹{refundableAmount}</CustomText>
      </CustomView>
    </CustomView>
  )
}

export default ConfirmRefundBuyIn
