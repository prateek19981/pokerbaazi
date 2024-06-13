import React from 'react'
import { CustomImage, CustomShadowedView, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { getImage } from '@assets'
import { View } from 'react-native'
import { translate } from '@translate'
import { observer } from 'mobx-react-lite'
import { useTheme } from '@theme'
import { makeStyles } from './tds-applicable-item.styles'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

export const TDSApplicableItem = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const navigation = useNavigation()

  const { fyTdsSettlementSummary } = store.CashierStore

  const { amountToBeDeducted, isDeducted } = fyTdsSettlementSummary || {}

  if (!(!isDeducted && amountToBeDeducted)) return null

  const handleTdsPress = () => navigation.navigate('TaxLedgerReset')
  return (
    <CustomShadowedView>
      <CustomTouchableOpacity onPress={handleTdsPress} style={styles.TDSAlertRow}>
        <CustomImage source={getImage('image_tds_applicable')} style={styles.CardIconOffset} />
        <View style={styles.ButtonTextContainer}>
          <CustomText style={styles.OtherGreyStaticText}>{translate('cashier.cashierTdsApplicableTitle')}</CustomText>
          <CustomText style={styles.OtherGreySubText}>
            {'As per Govt. mandate, TDS applicable on net winnings will be deducted as on 31st March 2024.'}
          </CustomText>
        </View>

        <Icon name={'ios-arrow-forward'} color={colors.palette.grey646} size={16} />
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
})
