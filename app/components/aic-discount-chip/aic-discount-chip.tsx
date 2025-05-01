import React, { FC } from 'react'
import { styles } from './aic-discount-chip.styles'
import { CustomFastText, CustomImage, CustomImageBackground, CustomPressable, CustomView, Icon } from '@components'
import { getImage } from '@assets'
import { convertNumberToCommasKLC } from '@services'

interface AicDiscountChipProps {
  buyIn: number
  membershipPrice: number
  onPress?: () => void
  title: string
  isAicMember: boolean
  reverseBg?: boolean
}

export const AicDiscountChip: FC<AicDiscountChipProps> = (props) => {
  const { isAicMember, title, buyIn, membershipPrice, onPress, reverseBg = false } = props
  const backgroundImage = reverseBg ? 'aic_discount_chip_bg_reverse' : 'aic_discount_chip_bg_with_pattern'
  const discount = convertNumberToCommasKLC((buyIn - membershipPrice), true, false, true)
  const discountedPrice = convertNumberToCommasKLC((membershipPrice), true, false, true)
  const Container = onPress ? CustomPressable : CustomView
  return (
    <Container onPress={onPress}>
      <CustomImageBackground source={getImage(backgroundImage)}  resizeMode={'stretch'} style={styles.DiscountChipContainer}>
        <CustomView style={isAicMember && reverseBg ? styles.DiscountTextContainerReverse : styles.DiscountTextContainer}>
          <CustomView style={styles.DiscountContainerLeft}>
            <CustomImage source={getImage('aic_member_icon')} style={styles.MemberIcon} resizeMode={'contain'} />
            <CustomFastText style={styles.DiscountChipText}>{title}</CustomFastText>
            {!isAicMember ? <Icon name={'info-circle'} size={12} style={styles.InfoIcon} /> : null}
          </CustomView>
          <CustomView style={styles.DiscountContainerRight}>
            {isAicMember ? <CustomFastText style={styles.SaveText}>Save</CustomFastText> : null}
            <CustomFastText style={styles.DiscountAmount}>{`₹${isAicMember ? discount : discountedPrice}`} </CustomFastText>
          </CustomView>

        </CustomView>
      </CustomImageBackground>
    </Container>
  )
}
