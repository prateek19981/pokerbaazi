import React from 'react'
import { CustomImageBackground, CustomText, CustomTouchable, CustomView, Icon } from '@components'
import { makeStyles } from './aic-withdraw-count.style'
import { colors } from '@theme'
import { getImage } from '@assets'

interface AicWithdrawCount {
  totalWithdrawCount: number
  availableWithdrawCount: number
  onInfoPress: FunctionType
}

export const AicWithdrawCount: React.FC<AicWithdrawCount> = (props: AicWithdrawCount) => {
  const styles = makeStyles(colors)
  const { totalWithdrawCount, availableWithdrawCount, onInfoPress } = props

  const primaryText = availableWithdrawCount ? 'Avail FREE Withdrawals' : 'FREE Withdrawals Exhausted'
  const secondaryText = availableWithdrawCount
    ? 'Free withdrawals available for the month'
    : `You’ve availed all ${totalWithdrawCount} free withdrawals for the month`

  return (
    <CustomImageBackground style={styles.Container} source={getImage('image_aic_card_bottom_star_bg')} resizeMode={'stretch'}>
      <CustomView style={styles.LeftContainer}>
        <CustomView style={styles.Row}>
          <CustomText style={styles.PrimaryText}>{primaryText}</CustomText>
          <CustomTouchable onPress={onInfoPress} hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}>
            <Icon name={'info-icon-cashier'} style={styles.InfoIcon} color={colors.palette.gre7A7} size={16} />
          </CustomTouchable>
        </CustomView>
        <CustomText style={styles.SecondaryText}>
          {secondaryText}
        </CustomText>
      </CustomView>
      <CustomView style={styles.RightContainer}>
        <CustomImageBackground style={styles.CountContainer} source={getImage('image_aic_count_circle')} resizeMode={'contain'}>
          <CustomText
            style={[styles.CountText, !availableWithdrawCount && styles.RedText, totalWithdrawCount > 9 && styles.SmallCountText]}
          >{`${availableWithdrawCount}/${totalWithdrawCount}`}</CustomText>
        </CustomImageBackground>
        <CustomView style={styles.LeftTextContainer}>
          <CustomText style={styles.LeftText}>Left</CustomText>
        </CustomView>
      </CustomView>
    </CustomImageBackground>
  )
}
