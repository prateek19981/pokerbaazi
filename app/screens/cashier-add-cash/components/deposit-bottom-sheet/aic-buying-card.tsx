import React, { useState } from 'react'
import { makeStyles } from './aic-buying-card.style'
import { colors } from '@theme'
import {
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon
} from '@components'
import { getImage } from '@assets'

export const AicBuyingCard: React.FC = () => {
  const styles = makeStyles(colors)
  const [selectedPackage, setSelectedPackage] = useState(0)

  const MembershipCard = (props) => {
    const {
      discountPercent,
      numberOfMonths,
      amountWithoutDiscount,
      amountWithDiscount,
      selected = false,
      recommended = false
    } = props
    const gradientColor = [colors.palette.whiteT56, colors.palette.white54]
    const recommendedGradientColor = [colors.palette.goldAE, colors.palette.yellowB8]
    return (
      <CustomImageBackground source={selected ? getImage( 'image_aic_membership_select_bg') : null} style={styles.CardContainer} contentFit={'fill'}>
        <CustomView style={styles.CardSubContainer}>
          <CustomView style={styles.LeftContainer}>
            <CustomLinearGradient colors={gradientColor} style={styles.DiscountContainer} angle={94} useAngle={true}>
              <CustomText style={styles.DiscountText}>{'SAVE 14%'}</CustomText>
            </CustomLinearGradient>
            <CustomText style={styles.MonthsText}>3 Months</CustomText>
          </CustomView>
          <Icon
            name={selected ? 'radio-checked' : 'radio-unchecked'}
            size={24}
            color={selected ? colors.palette.yellowB5 : colors.palette.grey373}
          />
        </CustomView>
        <CustomView style={styles.CardSubContainer}>
          <CustomView style={styles.PriceContainer}>
            <CustomText style={styles.PriceText}>
              <CustomText style={styles.StrikeValue}>{'₹3000 '}</CustomText>₹1999
            </CustomText>
          </CustomView>
          <CustomView>
            <CustomText style={styles.ValidText}>{'Valid till 7th Jan 2025'}</CustomText>
          </CustomView>
        </CustomView>
        {recommended && (
          <CustomLinearGradient
            colors={recommendedGradientColor}
            style={styles.RecommededContainer}
            useAngle={true}
            angle={150}
            locations={[0.4886, 0.9908]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <CustomText style={styles.RecommendText}>RECOMMENDED</CustomText>
          </CustomLinearGradient>
        )}
      </CustomImageBackground>
    )
  }
  return (
    <CustomView style={styles.Container}>
      <CustomImage source={getImage('image_aic_logo')} style={styles.Logo} />
      <CustomText style={styles.HeaderPrimaryText}>Join ALL-IN CLUB</CustomText>
      <CustomText style={styles.HeaderSecondaryText}>Unlock exclusive perks & savings!</CustomText>
      <CustomText style={styles.JoinText}>{'💰 Boost your game with exclusive savings💰\n & benefits!'}</CustomText>
      <CustomTouchableOpacity onPress={() => setSelectedPackage(0)}>
        <MembershipCard selected={selectedPackage === 0} recommended />
      </CustomTouchableOpacity>
      <CustomTouchableOpacity onPress={() => setSelectedPackage(1)}>
        <MembershipCard selected={selectedPackage === 1} />
      </CustomTouchableOpacity>
    </CustomView>
  )
}
