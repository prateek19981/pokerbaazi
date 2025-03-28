import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchable, CustomView, Icon } from '@components'
import { colors } from '@theme'
import React, { useEffect } from 'react'
import { makeStyles } from './tds-promotion-progress.style'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@services'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

interface TdsPromotionPopUpModalProps {
  withdrawCount: number
  witdrawLeft: number
  currentWithdrawAmount: number
  maxWithdrawAmount: number
  onInfoPress: FunctionType
  validTill: string
}

interface ProgressBarPorps {
  maxValue: number
  currentValue: number
}

const ProgressBar: React.FC<ProgressBarPorps> = (props: ProgressBarPorps) => {
  const styles = makeStyles(colors)
  const { maxValue, currentValue } = props

  const progress = useSharedValue((currentValue / maxValue) * 100, true)

  const progressStyle = useAnimatedStyle(() => ({
    width: `${Math.min(98, Math.max(progress.value, 1 + progress.value / 2))}%`,
    height: `${Math.min(100, Math.max(progress.value * 150, 70))}%`
  }))

  const progressValueStyle = useAnimatedStyle(() => ({
    left: `${Math.min(Math.max(progress.value, 1 + progress.value / 2), 98)}%`
  }))

  useEffect(() => {
    progress.value = withTiming((currentValue / maxValue) * 100, {
      duration: 500 // adjust timing to make animation faster or slower
    })
  }, [currentValue, maxValue])

  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.ProgressBarContainer}>
        <Animated.View style={[styles.ProgressBar, progressStyle]} />
        <Animated.View style={[styles.CircleContainer, progressValueStyle]}>
          <CustomView style={styles.Circle} />
        </Animated.View>
      </CustomView>
    </CustomView>
  )
}

export const TdsPromotionProgress: React.FC<TdsPromotionPopUpModalProps> = observer((props: TdsPromotionPopUpModalProps) => {
  const styles = makeStyles(colors)
  const { withdrawCount, witdrawLeft, currentWithdrawAmount, maxWithdrawAmount, onInfoPress, validTill } = props
  const store = useStores()
  const { tdsProgressTile } = store.AppStaticConfigStore.cashierConfig
  const { header, subHeader } = tdsProgressTile
  const hitSlop = {
    top: 5,
    right: 5,
    bottom: 5,
    left: 5
  }

  return (
    <CustomView style={styles.MainContainer}>
      <CustomView style={styles.RowCenterBetween}>
        <CustomView style={styles.HeaderTitleContainer}>
          <CustomView style={styles.RowCenter}>
            <CustomText style={styles.HeaderPrimaryText}>{header}</CustomText>
            <CustomTouchable onPress={onInfoPress} hitSlop={hitSlop}>
              <Icon name={'info-icon-small'} color={colors.palette.gre7A7} style={styles.InfoIcon} size={16} />
            </CustomTouchable>
          </CustomView>
          <CustomText
            style={styles.HeaderSecondaryText}
          >{subHeader?.replace('__MAX_WINNING__', convertNumberToCommasKLC(maxWithdrawAmount)?.toString())?.replace('__WITHDRAW_COUNT__', withdrawCount?.toString())}</CustomText>
        </CustomView>
        <CustomImage source={getImage('tds_promotion_icon_glow')} style={styles.TdsLogo} resizeMode='stretch'/>
      </CustomView>
      <CustomText style={styles.AmountText}><CustomText style={styles.BlueAmountText}>{`₹${convertNumberToCommasKLC(currentWithdrawAmount)}`}</CustomText>{`/₹${convertNumberToCommasKLC(maxWithdrawAmount)}`}</CustomText>
      <ProgressBar maxValue={maxWithdrawAmount} currentValue={currentWithdrawAmount} />
      <CustomView style={styles.RowCenterBetween}>
        <CustomText style={styles.ValidText}>{`Valid till ${getFormattedDate(validTill, DATE_FORMAT.Do_MMM_yyyy)}`}</CustomText>
        <CustomView style={styles.RowCenter}>
          {Array.from({ length: withdrawCount }, (_, index) => (
            <CustomView
              key={`withdrawCoin${index}`}
              style={[styles.WithdrawCountUsed, index >= withdrawCount - witdrawLeft && styles.WithdrawCount]}
            />
          ))}
          <CustomText style={styles.WithdrawLeftText}>{`${witdrawLeft}/${withdrawCount} Withdrawals left`}</CustomText>
        </CustomView>
      </CustomView>
      <CustomImage source={getImage('tds_progress_bg')} style={styles.BgImage} resizeMode='stretch' />
    </CustomView>
  )
})
