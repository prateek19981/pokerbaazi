import { CustomShadowedView, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { makeStyles } from './tds-deduction-nudge.styles'
import { useStores } from '@models'

import InfoIcon from '../../asset/info-icon.svg'
import ChevronRight from '../../asset/chevron-right.svg'
import { useNavigation } from '@react-navigation/core'
import { addCommasToNumber } from '@utils'

export const TdsDeductionNudge = observer((props: { carousalVisible }) => {
  const { carousalVisible } = props || {}

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark, carousalVisible)

  const store = useStores()
  const navigation = useNavigation()

  const { fyTdsSettlementSummary, tdsDeductionNudge } = store.CashierStore
  const { userId } = store.AuthStore
  const { homeScreenFocused } = store.AppStateStore

  const { amountToBeDeducted, isDeducted } = fyTdsSettlementSummary || {}

  const onCloseNudge = () => {
    store.CashierStore.updateTdsDeductionNudge(userId, 'pre')
  }

  const onPressNudge = () => {
    navigation.navigate('TaxLedgerReset')
    // onCloseNudge()
  }

  if (!homeScreenFocused || !amountToBeDeducted || isDeducted || (tdsDeductionNudge.get(userId) && tdsDeductionNudge.get(userId).get('pre'))) return null

  return (
    <CustomView style={styles.CarousalContainer}>
      <CustomShadowedView style={styles.ShadowStyle}>
        <CustomTouchableOpacity style={styles.NudgeContainer} onPress={onPressNudge} activeOpacity={1}>
          <CustomView style={styles.NudgeWrapper}>
            <CustomView style={styles.NudgeIcon}>
              <InfoIcon />
            </CustomView>

            <CustomView style={styles.NudgeTextContainer}>
              <CustomView style={styles.NudgeTitleContainer}>
                <CustomText style={styles.PaymentNudgeTitle}>{'TDS Applicable'}</CustomText>
                <ChevronRight />
              </CustomView>
              <CustomText style={styles.PaymentNudgeDesc}>
                <CustomText style={styles.NudgeAmount}>{'₹'}{addCommasToNumber(amountToBeDeducted)}</CustomText>
                {' due till 31st March'}
              </CustomText>
            </CustomView>
            <CustomView style={styles.CenteredRow}>
              <CustomTouchableOpacity
                style={styles.CloseIcon}
                onPress={onCloseNudge}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Icon name={'header-cross'} size={14} color={colors.palette.white} />
              </CustomTouchableOpacity>
            </CustomView>
          </CustomView>
        </CustomTouchableOpacity>
      </CustomShadowedView>
    </CustomView>
  )
})
