import React, { FC } from 'react'
import { styles } from './aic-discount-chip.styles'
import { CustomFastText, CustomImage, CustomImageBackground, CustomPressable, CustomView, Icon } from '@components'
import { getImage } from '@assets'
import { convertNumberToCommasKLC } from '@services'

interface AicDiscountChipProps {
  buyIn: number
  membershipPrice: number
  onPress: () => void
  title: string
  isAicMember: boolean
}

export const AicDiscountChip: FC<AicDiscountChipProps> = (props) => {
  const { isAicMember, title, buyIn, membershipPrice, onPress } = props
  const backgroundImage = isAicMember ? 'aic_discount_chip_bg_with_pattern' : 'aic_discount_chip_bg'
  const discount = convertNumberToCommasKLC((buyIn - membershipPrice), true, false, true)
  const discountedPrice = convertNumberToCommasKLC((membershipPrice), true, false, true)
  return (
    <CustomPressable onPress={onPress}>
      <CustomImageBackground source={getImage(backgroundImage)}  resizeMode={'stretch'} style={isAicMember ? styles.DiscountChipContainer : styles.NonAicDiscountChipContainer}>
        <CustomView style={styles.DiscountTextContainer}>
          <CustomView style={styles.DiscountContainerLeft}>
            <CustomImage source={getImage('aic_member_icon')} style={styles.MemberIcon} resizeMode={'contain'} />
            <CustomFastText style={styles.DiscountChipText}>{title}</CustomFastText>
            {!isAicMember ? <Icon name={'info-icon-big'} size={12} style={styles.InfoIcon} /> : null}
          </CustomView>
          <CustomView style={styles.DiscountContainerRight}>
            {isAicMember ? <CustomFastText style={styles.SaveText}>Save</CustomFastText> : null}
            <CustomFastText style={styles.DiscountAmount}>{`₹${isAicMember ? discount : discountedPrice}`} </CustomFastText>
          </CustomView>

        </CustomView>
      </CustomImageBackground>
    </CustomPressable>
  )
}
