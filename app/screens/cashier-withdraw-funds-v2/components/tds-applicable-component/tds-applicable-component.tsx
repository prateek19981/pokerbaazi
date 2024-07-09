import { CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { getImage } from '@assets'
import { View } from 'react-native'
import { translate } from '@translate'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './tds-applicable-component.styles'

export const TdsApplicableComponent = () => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const store = useStores()
  const { fyTdsSettlementSummary } = store.CashierStore

  const { amountToBeDeducted, isDeducted } = fyTdsSettlementSummary || {}

  if (!amountToBeDeducted || isDeducted) return null
  return (
    <CustomTouchableOpacity onPress={() => navigation.navigate('TaxLedgerReset')} style={styles.TDSAlertRow}>
      <CustomImage source={getImage('image_tds_applicable')} style={styles.CardIconOffset} />
      <View style={styles.TdsButtonTextContainer}>
        <CustomText style={styles.TdsOtherGreyStaticText}>{translate('cashier.cashierTdsApplicableTitle')}</CustomText>
        <CustomText style={styles.TdsOtherGreySubText}>
          {'As per Govt. mandate, TDS applicable on net winnings will be deducted as on 31st March 2024.'}
        </CustomText>
      </View>

      <Icon name={'ios-arrow-forward'} color={colors.palette.grey646} size={16} />
    </CustomTouchableOpacity>
  )
}
