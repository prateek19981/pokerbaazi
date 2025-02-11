import { getImage } from '@assets'
import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import React, { useState } from 'react'
import { makeStyles } from './aic-membership-card.style'
import { colors } from '@theme'

export const AicMembershipCard: React.FC = () => {
  const styles = makeStyles(colors)
  const [selectedPackage, setSelectedPackage] = useState(1)
  const onCardPress = (value: number): void => {
    setSelectedPackage(value)
  }

  return (
    <CustomImageBackground source={getImage('image_aic_card_low_lines_bg')} style={styles.Container}>
      <CustomView style={styles.TopContainer}>
        <CustomView style={styles.TextContainer}>
          <CustomText style={styles.PrimaryText}>Your membership will expire in 6 Days!</CustomText>
          <CustomView style={styles.TickContainer}>
            <CustomText style={styles.SecondaryText}>
              Add <CustomText style={styles.BoldText}>ALL-IN CLUB</CustomText> Membership
            </CustomText>
          </CustomView>
        </CustomView>
        <CustomView style={styles.ImageContainer}>
          <CustomImage source={getImage('image_aic_icon')} style={styles.ImageIcon} />
        </CustomView>
      </CustomView>
      <CustomView style={styles.BottomContainer}>
        <CustomImageBackground source={selectedPackage === 0 ? getImage('image_aic_highlight_border') : null} style={styles.MembershipContainer}>
          <CustomTouchableOpacity style={styles.MembershipTouchableContainer} onPress={() => onCardPress(0)}>
            <CustomText style={styles.MonthText}>1 Month</CustomText>
            <CustomView style={styles.PriceContainer}>
              <CustomText style={styles.PriceText}><CustomText style={styles.StrikeValue}>
                {'₹3000 '}</CustomText>₹1999
              </CustomText>
              <Icon name={selectedPackage === 0 ? 'radio-checked' : 'radio-unchecked'} size={16} color={colors.palette.yellowB5} />
            </CustomView>
          </CustomTouchableOpacity>
        </CustomImageBackground>
        <CustomImageBackground source={selectedPackage === 1 ? getImage('image_aic_highlight_border') : null} style={[styles.MembershipContainer, styles.MarginLeft]}>
          <CustomTouchableOpacity style={styles.MembershipTouchableContainer} onPress={() => onCardPress(1)}>
            <CustomText style={styles.MonthText}>1 Month</CustomText>
            <CustomView style={styles.PriceContainer}>
              <CustomText style={styles.PriceText}><CustomText style={styles.StrikeValue}>
                {'₹3000 '}</CustomText>₹1999
              </CustomText>
              <Icon name={selectedPackage === 1 ? 'radio-checked' : 'radio-unchecked'} size={16} color={colors.palette.yellowB5} />
            </CustomView>
          </CustomTouchableOpacity>
        </CustomImageBackground>
      </CustomView>
    </CustomImageBackground>
  )
}
