import React, { FC } from 'react'
import { useTheme } from '@theme'
import { makeStyles } from './aic-discount-chip.styles'
import { CustomFastText, CustomImage, CustomImageBackground, CustomPressable, CustomView, Icon } from '@components'
import { getImage } from '@assets'
import { convertNumberToCommasKLC } from '@services'

interface AicDiscountChipProps {
  buyIn: number
  membershipPrice: number
  onPress: () => void
}

export const AicDiscountChip: FC<AicDiscountChipProps> = (props) => {
  const { buyIn, membershipPrice, onPress } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomPressable onPress={onPress}>
      <CustomImageBackground source={getImage('aic_discount_chip_bg')}  resizeMode={'stretch'} style={styles.DiscountChipContainer}>
        <CustomImage style={styles.DiscountChipImage} source={getImage('aic_membership_chip_pattern')} resizeMode="contain" />
        <CustomView style={styles.DiscountContainerLeft}>
          <CustomImage source={getImage('aic_member_icon')} style={styles.MemberIcon} resizeMode={'contain'} />
          <CustomFastText style={styles.DiscountChipText}>Register for just</CustomFastText>
          <CustomFastText style={styles.discountAmount}>{`₹${convertNumberToCommasKLC(membershipPrice, true, false, true)}`} </CustomFastText>
          <CustomFastText style={styles.originalAmount}>{`₹${convertNumberToCommasKLC(buyIn, true, false, true)}`} </CustomFastText>
        </CustomView>
        <Icon name={'info-icon-big'} size={12} color={colors.palette.black} style={styles.infoIcon} />
      </CustomImageBackground>
    </CustomPressable>
  )
}
