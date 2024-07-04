import { observer } from 'mobx-react-lite'
import React from 'react'

import { CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useTheme } from '@theme'
import { DATE_FORMAT, TRACK_EVENTS, addCommasToNumber, formatDate, trackEventCleverTap } from '@utils'

import { getImage } from '@assets'
import { useStores } from '@models'
import { ofcRewardStakesConfig } from '../../../../ofc-all-cash-rewards/ofc-all-cash-rewards'
import { makeStyles } from './ofc-auto-claim-modal.styles'

export interface AutoClaimData {
  category: string
  blinds: string
  date: string
  amount: number
  lastAutoClaimDate: string
  type: string
  cashbackCoins: string
  cashbackPercentage: string
}
interface OfcAutoClaimModalProps {
  item: AutoClaimData
  continueAction: FunctionType
  onModalHide: FunctionType
}

export const OfcAutoClaimModal: React.FunctionComponent<OfcAutoClaimModalProps> = observer((props) => {
  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { item, continueAction, onModalHide } = props

  const itemStakeConfig = ofcRewardStakesConfig['micro']
  const stakeTextStyle = {
    color: itemStakeConfig.textColor,
  }
  const stakeContainerStyle = {
    backgroundColor: itemStakeConfig.backgroundColor,
  }
  const onPressHandle = () => {
    trackEventCleverTap(TRACK_EVENTS.OFCM_HOMESCRN_BS_VIEW_CLICKED, store.AuthStore, {
      mode: 'manual',
      date_of_mission: item.date,
      cb_value: item.amount,
      coins_used: item.cashbackCoins,
      cb_percent: item.cashbackPercentage,
    })
    continueAction()
  }
  return (
    <CustomTouchableOpacity onPress={onModalHide} activeOpacity={1} style={styles.parentView}>
      <CustomView style={styles.MainContainer}>
        <CustomView style={styles.Header}>
          <CustomView style={styles.Nudge} />
        </CustomView>
        <CustomView style={styles.HeaderTextContainer}>
          <CustomText style={styles.HeadingText}>Congratulations!</CustomText>
          <CustomText style={styles.SubHeadingText}>Auto-redeemed OFP cashback in your wallet</CustomText>
        </CustomView>
        <CustomView style={styles.row}>
          <CustomView style={styles.CreditedContainer}>
            <CustomImage source={getImage('image_cash_money_rupee')} style={styles.Icon} />

            <CustomView style={styles.CreditedTextContainer}>
              <CustomText style={styles.CreditedText}>Credited</CustomText>
              <CustomText style={styles.CreditedValueText}>{'+' + addCommasToNumber(item.amount) + ' Cashback'}</CustomText>
            </CustomView>
            <CustomView style={styles.ItemDetailsContainer}>
              <CustomView style={styles.RowCenter}>
                <CustomView style={[styles.StakeContainer, stakeContainerStyle]}>
                  <CustomText style={[styles.OfcRewardsStakeText, stakeTextStyle]}>{item.category}</CustomText>
                </CustomView>
                <CustomView style={styles.RowCenter}>
                  <CustomImage source={getImage('blinds_icon')} style={styles.BlindsIcon} />
                  <CustomText style={styles.BlindsText}>{item.blinds}</CustomText>
                </CustomView>
              </CustomView>
              <CustomText style={styles.BlindsText}>{formatDate(item.date, DATE_FORMAT.Do_MMM_YYYY)}</CustomText>
            </CustomView>
          </CustomView>
        </CustomView>

        <CustomView style={styles.ButtonWrapper}>
          <CustomButton title={'View'} containerStyle={styles.ButtonContainer} titleStyle={styles.ButtonTitle} onPress={onPressHandle } />
        </CustomView>
      </CustomView>
    </CustomTouchableOpacity>
  )
})
