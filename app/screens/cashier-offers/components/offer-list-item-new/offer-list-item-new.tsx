import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { makeStyles } from './offer-list-item-new.styles'
import moment from 'moment'
import { CardView, CustomImage } from '@components'
import { colors, Icon, useTheme } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'
import { config } from '@config'
import Ticket from '../../../cashier-add-cash/assets/ticket.svg'
import Coin from '../../../cashier-add-cash/assets/coin.svg'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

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
    if (code) {
      store.PaymentStore.updateAppliedDepositCode(code, minDeposit)
      if (shouldNavigateToAddCash) {
        navigation.navigate('CashierAddCash')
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
            <Text style={[styles.Ribbon, styles.FeaturedText]}>{ isExclusive ? 'EXCLUSIVE' : 'FEATURED'}</Text>
          </View>
          )
        : null}
      <View style={styles.ApplyButtonWrapper}>
        <View style={styles.PromoCodeWrapper}>
          <Text style={styles.CodeText}>{code}</Text>
        </View>
        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} style={[styles.ApplyButton, appliedDepositCode === code && styles.AppliedButton]} onPress={() => {
          appliedDepositCode === code
            ? removeCoupon()
            : applyForCoupon({ code, minDeposit })
        }}>
          <Text style={styles.ApplyButtonText}>{appliedDepositCode === code ? 'Applied' : 'Apply'}</Text>
          {appliedDepositCode === code
            ? <Icon name={'header-cross-filled'} size={14} color={colors.palette.white} />
            : null
          }
        </TouchableOpacity>
      </View>
      <View style={styles.MinDepositContainer}>
        <Text style={styles.PromoInfoTitleText}>Min Deposit: </Text>
        <Text style={styles.PromoInfoTitleText}>{'\u20B9'}{convertNumberToCommasKLC(minDeposit, false, true)}</Text>
      </View>
      <View style={styles.PromoDescriptionContainer}>
        {tournamentName ? <Ticket/> : <Coin/> }
        <Text numberOfLines={2} style={styles.PromoDescriptionText}>{description}</Text>
      </View>
      <View style={styles.PromoCardBottomContainer}>
        <View style={styles.PromoCardBottomValueContainer}>
          <Text style={styles.PromoInfoTitleText}>Coin Criteria: </Text>
          <Text style={styles.PromoInfoInfoText}>{'\u20B9'}{convertNumberToCommasKLC(coinCriteria, false, true)}</Text>
        </View>
        <View style={styles.PromoCardBottomValueContainer}>
          <Text style={styles.PromoInfoTitleText}>Expiry: </Text>
          <Text style={styles.PromoExpiryText}>
            {moment(expireOn).format('MMM D, yyyy hh:mm A')}
          </Text>
        </View>
      </View>
    </CardView>
  )
}
