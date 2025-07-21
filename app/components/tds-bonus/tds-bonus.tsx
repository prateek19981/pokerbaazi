import { CustomLinearGradient, CustomText, CustomView } from '@components'
import React from 'react'
import { makeStyles } from './tds-bonus.style'
import { colors } from '@theme'
import { ViewStyle, TextStyle } from 'react-native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

interface TdsBonusProps{
  containerStyle?: ViewStyle
  bonusAmount?: number
  isStandardWithdraw: boolean
  amountStyle?: TextStyle
  primaryTextStyle?: TextStyle
  isSuccess?: boolean
  isTdsCalculated?: boolean
}

export const TdsBonus: React.FC<TdsBonusProps> = observer((props: TdsBonusProps) => {
  const styles = makeStyles(colors)
  const store = useStores()
  const { isNewWithdrawApi } = store.AppStaticConfigStore.cashierConfig || {}
  const { containerStyle = {}, bonusAmount = 0, isStandardWithdraw, amountStyle = {}, isSuccess = false, primaryTextStyle = {}, isTdsCalculated =  false } = props
  const gradientColors = [colors.palette.greenT10, colors.palette.greenT16]

  return (
    <CustomLinearGradient colors={gradientColors} useAngle={true} angle={180} style={[styles.Container, containerStyle]}>
      <CustomView style={styles.Row}>
        <CustomText style={[styles.PrimaryText, primaryTextStyle]}>TDS Refund</CustomText>
        <CustomText style={[isStandardWithdraw ? styles.StandardText : styles.Amount, amountStyle]}>{isStandardWithdraw && !isTdsCalculated && !isNewWithdrawApi ? 'To be calculated' : `₹${bonusAmount}`}</CustomText>
      </CustomView>
      <CustomText style={styles.SecondaryText}>{isSuccess ? 'Amount credited in PB wallet ' : 'Amount will be credited in PB wallet'}</CustomText>
    </CustomLinearGradient>
  )
})
