import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, Divider } from '@components'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'

import Cash from './assets/cash.svg'
import Coin from './assets/coin.svg'
import GreenCouponTag from './assets/green-coupon-tag.svg'
import OrangeCouponTag from './assets/orange-coupon-tag.svg'
import ConfettiLottie from '../../../cashier-payment-status/assets/confetti-lottie.json'

import { makeStyles } from './offer-list-item-new-v2.styles'

interface OfferListItemNewProps {
  code: string
  minDeposit: number
  description: string
  coinCriteria: number
  tournamentName: string
  couponTag: string
  applyForCoupon?: FunctionType
  shouldNavigateToAddCash?: boolean
  containerStyle?: any
  maxBonus?: string
  tournamentStartDate?: string
  showLottie: boolean
  appliedDepositCode: string
}

export const OfferListItemNew: React.FunctionComponent<OfferListItemNewProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()
  const {
    code,
    minDeposit = 0,
    description,
    coinCriteria = 0,
    tournamentName,
    couponTag,
    maxBonus,
    tournamentStartDate,
    shouldNavigateToAddCash = true,
    containerStyle = {},
    showLottie = false,
    appliedDepositCode
  } = props || {}
  const showTag = ['FEATURED', 'SPECIAL', 'MY OFFER'].includes(couponTag)
  const isExclusive = couponTag === 'MY OFFER'

  const [showConfettiLottie, setShowConfettiLotiie] = useState(false)

  useEffect(() => {
    if (appliedDepositCode === code) {
      setShowConfettiLotiie(true)
    }
  }, [appliedDepositCode])

  const applyForCoupon = async ({ code = '', minDeposit = 0 }) => {
    trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_CODE_APPLIED, store.AuthStore, {
      clicked_item_text: 'Apply',
      deposit_code: code,
    })
    if (code) {
      // store.PaymentStore.updateAppliedDepositCode(code, minDeposit)
      const result = await store.PromoCardStore.checkPromoCard(code)
      const { code: couponCode, min_deposit: couponMinDeposit } = result || {}
      couponCode && trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_CODE_SUCCESS, store.AuthStore, {
        clicked_item_text: 'Apply',
        deposit_code: couponCode
      })
      if (couponCode) {
        if (shouldNavigateToAddCash) {
          navigation.navigate('CashierAddCash', { couponApplied: couponCode, couponMinDeposit })
        } else {
          store.PaymentStore.updateAppliedDepositCode(couponCode, couponMinDeposit)
        }
      }
    }
  }

  const removeCoupon = () => {
    store.PaymentStore.updateAppliedDepositCode('', 0)
  }

  const CouponCutOff = ({ position }: { position: string }) => {
    const positionStyle = position === 'top' ? styles.TopCutOff : styles.BottomCutOff
    const translateStyle = position === 'top' ? styles.TranslateTopCutOff : styles.TranslateBottomCutOff
    return (
      <CustomView style={[styles.CutOffsContainer, positionStyle]}>
        {[1].map((item) => (
          <CustomView key={item} style={[styles.CutOffContainer, translateStyle]}>
            <CustomView style={styles.CutOffBorder} />
            <CustomView style={styles.CutOff} />
          </CustomView>
        ))}
      </CustomView>
    )
  }

  const VerticalStripes = () => {
    return <View style={styles.DashedContainer}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((item) => <CustomText key={item} style={styles.DashedText}> - </CustomText>)}
    </View>
  }

  return (
    <CustomView style={[styles.CarouselCard, containerStyle]}>
      <CouponCutOff position="top" />
      <CouponCutOff position="bottom" />

      {showLottie && appliedDepositCode === code && showConfettiLottie && <CustomLottieView source={ConfettiLottie} style={styles.ConfettiLottie} autoPlay={true} loop={false} onAnimationFinish={() => setShowConfettiLotiie(false)} /> }

      <CustomView style={styles.TicketInfoContainer}>
        <CustomView style={styles.RowContainer}>
          {!tournamentName && maxBonus ? (
            <CustomView style={styles.FreeBonusContainer}>
              <CustomText style={styles.FreeBonusText}>FREE BONUS</CustomText>
            </CustomView>
          ) : (
            <CustomView style={styles.FreeTicketContainer}>
              <CustomText style={styles.FreeTicketText}>FREE TICKET</CustomText>
            </CustomView>
          )}
        </CustomView>

        <CustomText numberOfLines={1} style={styles.PromoDescriptionText}>
          {description}
        </CustomText>

        {tournamentName ? <CustomView style={styles.DateContainer}>
            <CustomText style={styles.PromoInfoTitleText}>Starts on:</CustomText>
            <CustomText style={styles.TimeText}>{formatDate(tournamentStartDate, DATE_FORMAT.DD_MMM_YYYY)}</CustomText>
            <CustomView style={styles.TimeContainer}>
              <CustomText style={styles.TimeText}>{formatDate(tournamentStartDate, DATE_FORMAT.HH_mm)}</CustomText>
            </CustomView>
          </CustomView> : null }

        {!tournamentName && maxBonus ? (
          <CustomView style={styles.BonusContainer}>
            <CustomText style={styles.PromoInfoTitleText}>
              upto <CustomText style={styles.PromoInfoInfoText}>{maxBonus}</CustomText>
            </CustomText>
          </CustomView>
        ) : null}

        <CustomView style={styles.CriteriaContainer}>
         {coinCriteria ? <CustomView style={styles.RowContainer}>
            <Cash height={14} width={14} />
            <CustomText style={styles.PromoInfoInfoText}>
              {'\u20B9'}
              {convertNumberToCommasKLC(minDeposit, false, true)}
              <CustomText style={styles.PromoInfoTitleText}>{'\n'}Min Deposit</CustomText>
            </CustomText>
          </CustomView> : <CustomView style={styles.CenteredRowContainer}>
            <Cash height={14} width={18} />
            <CustomText style={[styles.PromoInfoTitleText2, styles.Flex]}>Minimum Deposit</CustomText>
            <CustomText style={styles.PromoInfoInfoText2}>
              {'\u20B9'}
              {convertNumberToCommasKLC(minDeposit, false, true)}
            </CustomText>
          </CustomView>
}
          {coinCriteria ? <Divider style={styles.Divider}/> : null}
          {coinCriteria ? (
            <CustomView style={styles.RowContainer}>
              <Coin height={14} width={14} />
              <CustomText style={styles.PromoInfoInfoText}>
                {'\u20B9'}
                {convertNumberToCommasKLC(coinCriteria, false, true)}
                <CustomText style={styles.PromoInfoTitleText}>{'\n'}Coin Criteria</CustomText>
              </CustomText>
            </CustomView>
          ) : null}
        </CustomView>
      </CustomView>
      {showTag ? (
        <View style={styles.GameTypeBadge}>
          {isExclusive ? <GreenCouponTag /> : <OrangeCouponTag />}
          <CustomText style={styles.GameTypeBadgeText}>{isExclusive ? 'ONLY FOR YOU' : 'FEATURED'}</CustomText>
        </View>
      ) : null}

      <View style={styles.ApplyButtonWrapper}>
        <VerticalStripes />
        <View style={styles.PromoCodeWrapper}>
          <CustomText style={styles.CodeText}>{code.length > 14 ? code.substr(0, 12) + '...' : code}</CustomText>
        </View>
        <CustomTouchableOpacity
          style={[styles.ApplyButton, appliedDepositCode === code && styles.AppliedButton]}
          onPress={() => {
            appliedDepositCode === code ? removeCoupon() : applyForCoupon({ code, minDeposit })
          }}
        >
          <CustomText style={[styles.ApplyButtonText, appliedDepositCode === code && styles.AppliedButtonText]}>
            {appliedDepositCode === code ? 'Remove' : 'Apply'}
          </CustomText>
          {/* {appliedDepositCode === code ? <Icon name={'header-cross-filled'} size={14} color={colors.palette.white} /> : null} */}
        </CustomTouchableOpacity>
      </View>
    </CustomView>
  )
}
