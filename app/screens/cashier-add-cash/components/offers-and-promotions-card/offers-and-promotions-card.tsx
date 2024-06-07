import React from 'react'

import { useTheme } from '@theme'

import { CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { makeStyles } from './offers-and-promotions-card.styles'
import { useNavigation } from '@react-navigation/native'
import { SVGS } from '@assets'

export const OffersAndPromotionsCard = () => {
  const navigation = useNavigation()

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  return (
    <CustomTouchableOpacity style={styles.SmallCardView} onPress={() => navigation.navigate('CashierOffers')}>
      <CustomView style={styles.Row}>
            <SVGS.OfferIconNew />
          <CustomView style={styles.ButtonTextContainer}>
            <CustomText style={styles.CouponAndOffersText}>Coupons & Offers</CustomText>
          </CustomView>
        <CustomView style={styles.ArrowContainer}>
          <CustomView style={styles.Arrow} />
        </CustomView>
      </CustomView>
    </CustomTouchableOpacity>
  )
}
