import { CustomShadowedView, CustomText, CustomTouchableOpacity, CustomView, Icon, Nudge, SwipeModal } from '@components'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useState } from 'react'
import { makeStyles } from './tds-deduction-modal.styles'
import { useStores } from '@models'

import InfoIcon from '../../asset/info-icon.svg'
import ChevronRight from '../../asset/chevron-right.svg'
import { useNavigation } from '@react-navigation/core'
import { addCommasToNumber } from '@utils'

export const TdsDeductionModal = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { fyTdsSettlementSummary, tdsDeductionNudge } = store.CashierStore
  const { userId } = store.AuthStore
  const { homeScreenFocused } = store.AppStateStore

  const { amountToBeDeducted, balanceToBeCarryforwardNt, isDeducted } = fyTdsSettlementSummary || {}

  const [isVisible, setIsVisible] = useState(true)

  const onModalClose = () => {
    setIsVisible(false)
    setTimeout(() => {
      store.CashierStore.updateTdsDeductionNudge(userId, 'post')
    }, 250)
  }

  const onPressLearnMore = () => {
    navigation.navigate('TaxLedgerReset')
    setIsVisible(false)
  }

  // console.log({ tdsDeductionNudge: tdsDeductionNudge.get(userId) })

  if (!homeScreenFocused || !amountToBeDeducted || !isDeducted || (tdsDeductionNudge.get(userId) && tdsDeductionNudge.get(userId).get('post'))) return null

  return (<>
    {homeScreenFocused &&
      <SwipeModal
        tag={'CashierTdsDeductionModal'}
        isVisible={isVisible}
        onBackdropPress={onModalClose}
        onModalHide={onModalClose}
        slideDirection={'bottom'}
        animationOffset={-500}
        showHeader={false}
        containerStyle={styles.ModalContainer}
      >
        <CustomView style={styles.TdsModal}>
          <CustomView style={styles.Dragger} />
          <CustomView style={styles.TdsDeductionDetailContainer}>
            <CustomView style={styles.TdsDeductionDetailItem}>
              <CustomText style={styles.TdsDeductionAmount}>{'₹'}{addCommasToNumber(amountToBeDeducted)}</CustomText>
              <CustomText style={styles.TdsDeductionText}>{'TDS deducted on 31st March 2024'}</CustomText>
            </CustomView>
            <CustomView style={styles.Separator} />
            <CustomView style={styles.TdsDeductionDetailItem}>
              <CustomText style={styles.TdsCarriedForwardAmount}>{'₹'}{addCommasToNumber(balanceToBeCarryforwardNt)}</CustomText>
              <CustomText style={styles.TdsDeductionText}>{`Non-taxable amount carried forward in FY'24`}</CustomText>
            </CustomView>
          </CustomView>
          <CustomText style={styles.TdsText}>{'TDS Deducted on Net Winnings on 31st March 2024 '}</CustomText>
          <CustomText style={styles.TdsSubText}>{'As per Section 194 BA of Income Tax Act, TDS applicable on net winnings balance was deducted from your balance as on 31st March 2024 as per Govt. mandate.\n\nRemaining balance has been carried forward in next financial year as your Deposit Balance, which is non-taxable.'}</CustomText>
          <CustomView style={styles.BottomCtaContainer}>
            <CustomTouchableOpacity onPress={() => setIsVisible(false)} style={styles.SkipButton}>
              <CustomText style={styles.SkipText}>{'Skip'}</CustomText>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity onPress={onPressLearnMore} style={styles.OkButton}>
              <CustomText style={styles.OkText}>{'Learn More'}</CustomText>
            </CustomTouchableOpacity>
          </CustomView>
        </CustomView>
      </SwipeModal>
    }
  </>)
})
