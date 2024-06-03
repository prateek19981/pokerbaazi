import * as React from 'react'
import { CustomImageBackground, CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, GradientText } from '@components'

import { makeStyles } from './gst-free-popup.styles'
import { colors, useTheme } from '@theme'

import { SVGS, getImage, Lotties } from '@assets'
interface GstFreePopupProps {
  isAllGstRefunded: boolean
  refundRate: string
  toBeRefundedAmountInKLC: string | number
  totalRequestedAmountInKLC: string | number
  rate: number | string
  visible: boolean
  onClose: () => void
  amount: number
}

export const GstFreePopup = (props: GstFreePopupProps) => {
  const { isDark } = useTheme()
  const styles = makeStyles(isDark)
  const { visible, isAllGstRefunded, refundRate, toBeRefundedAmountInKLC, rate, onClose, amount } = props

  if (!visible) return null
  return (
    <CustomView style={styles.ModalContainer} >
      <CustomLottieView style={styles.CircularFlash} source={Lotties.CircularFlash} autoPlay loop />
      <CustomImageBackground source={getImage('gst_free_backdrop')} style={styles.ContentContainer} resizeMode="contain">
        <CustomImageBackground source={isDark ? getImage('gst_free_dark_top_backdrop') : getImage('gst_free_light_top_backdrop')} style={styles.TopContainer} resizeMode="contain">
          <CustomView style={styles.PositionCenter}>
            <CustomText style={styles.GstFreeSubText}>{'You get'}</CustomText>
            <CustomView style={styles.RowCenter}>
              <SVGS.GstFreeIcon fill={isDark ? colors.palette.white : '#833E1D'}/>
              <CustomText style={styles.GstFreeText}>{isAllGstRefunded ? 'GST FREE DEPOSITS' : `${refundRate}% Off on GST`}</CustomText>
              <SVGS.GstFreeIcon fill={isDark ? colors.palette.white : '#833E1D'} style={styles.GstFreeIcon} />
            </CustomView>
          </CustomView>
        </CustomImageBackground>

        <CustomLottieView style={styles.ConfettiStyle} source={Lotties.GstConfetti} autoPlay loop={false}/>
        <CustomImageBackground source={getImage('gst_free_bottom_backdrop')} style={styles.BottomContainer} resizeMode="stretch">
          <CustomView style={styles.GstAmountContainer}>
            <CustomText style={styles.GstAmountText}>{`You will get full ₹${amount} as Deposit Balance`}</CustomText>
          </CustomView>
          <CustomView style={styles.SavingsContainer}>
            <GradientText gradientColors={['#ED9A18', '#FCF409']} style={styles.SavingsText}>{`SAVINGS : ₹${toBeRefundedAmountInKLC}`}</GradientText>
          </CustomView>
          <CustomView style={styles.GstNoteContainer}>
            <CustomText style={styles.GstNoteText}>{`${rate}% GST will be paid by PokerBaazi on your behalf`}</CustomText>
          </CustomView>
          <CustomTouchableOpacity onPress={onClose} style={styles.ContinueButtonContainer}>
            <CustomText style={styles.ContinueButtonText}>Continue To Deposit</CustomText>
          </CustomTouchableOpacity>
        </CustomImageBackground>
      </CustomImageBackground>
    </CustomView>
  )
}
