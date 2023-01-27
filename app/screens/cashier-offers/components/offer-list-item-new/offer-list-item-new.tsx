import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'

import Ticket from '../../../cashier-add-cash/assets/ticket.svg'
import Coin from '../../../cashier-add-cash/assets/coin.svg'

import { makeStyles } from './offer-list-item-new.styles'

interface OfferListItemNewProps {
  code: string
  minDeposit: number
  description: string
  coinCriteria: number
  expireOn: any
  tournamentName: string
  couponTag: string
  applyForCoupon?: FunctionType
  shouldNavigateToAddCash?: boolean
  containerStyle?: any
}

export const OfferListItemNew: React.FunctionComponent<OfferListItemNewProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()
  const { code, minDeposit = 0, description, coinCriteria = 0, expireOn, tournamentName, couponTag, shouldNavigateToAddCash = true, containerStyle = {} } = props || {}
  const showTag = ['FEATURED', 'SPECIAL', 'MY OFFER'].includes(couponTag)
  const isExclusive = couponTag === 'MY OFFER'
  const { appliedDepositCode } = store.PaymentStore

  const applyForCoupon = ({ code = '', minDeposit = 0 }) => {
    trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_CODE_APPLIED, store.AuthStore,
      {
        clicked_item_text: 'Apply',
        deposit_code: code
      }
    )
    if (code) {
      store.PaymentStore.updateAppliedDepositCode(code, minDeposit)
      if (shouldNavigateToAddCash) {
        navigation.navigate('CashierAddCash', { couponApplied: code, couponMinDeposit: minDeposit })
      }
    }
  }

  const removeCoupon = () => {
    store.PaymentStore.updateAppliedDepositCode('', 0)
  }

  return (
    <CardView style={[styles.CarouselCard, containerStyle]}>
      {showTag
        ? (
          <View style={styles.GameTypeBadge}>
            <View style={styles.RibbonLower} />
            <CustomImage source={images[isExclusive ? 'image_exclusive_ribbon_icon' : 'image_ribbon_upper']} style={styles.RibbonUpper}/>
            <CustomText style={[styles.Ribbon, styles.FeaturedText]}>{ isExclusive ? 'EXCLUSIVE' : 'FEATURED'}</CustomText>
          </View>
          )
        : null}
      <View style={styles.ApplyButtonWrapper}>
        <View style={styles.PromoCodeWrapper}>
          <CustomText style={styles.CodeText}>{code}</CustomText>
        </View>
        <CustomTouchableOpacity style={[styles.ApplyButton, appliedDepositCode === code && styles.AppliedButton]} onPress={() => {
          appliedDepositCode === code
            ? removeCoupon()
            : applyForCoupon({ code, minDeposit })
        }}>
          <CustomText style={styles.ApplyButtonText}>{appliedDepositCode === code ? 'Applied' : 'Apply'}</CustomText>
          {appliedDepositCode === code
            ? <Icon name={'header-cross-filled'} size={14} color={colors.palette.white} />
            : null
          }
        </CustomTouchableOpacity>
      </View>
      <View style={styles.MinDepositContainer}>
        <CustomText style={styles.PromoInfoTitleText}>Min Deposit: </CustomText>
        <CustomText style={styles.PromoInfoTitleText}>{'\u20B9'}{convertNumberToCommasKLC(minDeposit, false, true)}</CustomText>
      </View>
      <View style={styles.PromoDescriptionContainer}>
        {tournamentName ? <Ticket/> : <Coin/> }
        <CustomText numberOfLines={2} style={styles.PromoDescriptionText}>{description}</CustomText>
      </View>
      <View style={styles.PromoCardBottomContainer}>
        <View style={styles.PromoCardBottomValueContainer}>
          {
            coinCriteria ? (
              <>
                <CustomText style={styles.PromoInfoTitleText}>Coin Criteria: </CustomText>
                <CustomText style={styles.PromoInfoInfoText}>{'\u20B9'}{convertNumberToCommasKLC(coinCriteria, false, true)}</CustomText>
              </>
            ) : null
          }
        </View>
        <View style={styles.PromoCardBottomValueContainer}>
          <CustomText style={styles.PromoInfoTitleText}>Expiry: </CustomText>
          <CustomText style={styles.PromoExpiryText}>
            {formatDate(expireOn, DATE_FORMAT.MMM_D_yyyy_hh_mm_A)}
          </CustomText>
        </View>
      </View>
    </CardView>
  )
}
