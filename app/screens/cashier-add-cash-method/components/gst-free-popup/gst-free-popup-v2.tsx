import * as React from 'react'
import { CustomImage, CustomImageBackground, CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, GradientText } from '@components'

import { makeStyles } from './gst-free-popup.styles'
import { colors, useTheme } from '@theme'

import GstFreeIcon from './assets/gst-free-icon.svg'
import CofettiLottie from './assets/confetti.json'
import CircularFlash from './assets/circular-flash.json'
import { images } from '@utils'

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
      <CustomLottieView style={styles.CircularFlash} source={CircularFlash} autoPlay loop />
      <CustomImageBackground source={images.gst_free_backdrop} style={styles.ContentContainer} contentFit={'contain'}>
        <CustomImageBackground source={isDark ? images.gst_free_dark_top_backdrop : images.gst_free_light_top_backdrop} style={styles.TopContainer} contentFit={'contain'}>
          <CustomView style={styles.PositionCenter}>
            <CustomText style={styles.GstFreeSubText}>{'You get'}</CustomText>
            <CustomView style={styles.RowCenter}>
              <GstFreeIcon fill={isDark ? colors.palette.white : '#833E1D'}/>
              <CustomText style={styles.GstFreeText}>{isAllGstRefunded ? 'GST FREE DEPOSITS' : `${refundRate}% Off on GST`}</CustomText>
              <GstFreeIcon fill={isDark ? colors.palette.white : '#833E1D'} style={styles.GstFreeIcon} />
            </CustomView>
          </CustomView>
        </CustomImageBackground>

        <CustomLottieView style={styles.ConfettiStyle} source={CofettiLottie} autoPlay loop={false}/>
        <CustomImageBackground source={images.gst_free_bottom_backdrop} style={styles.BottomContainer} contentFit={'fill'}>
          <CustomView style={styles.GstAmountContainer}>
            <CustomText style={styles.GstAmountText}>{`You will get full ₹${amount} as Deposit Balance`}</CustomText>
            {/* <CustomText style={styles.GstAmountSubText}>{`on your deposit request of ₹${totalRequestedAmountInKLC}`}</CustomText> */}
          </CustomView>
          <CustomView style={styles.SavingsContainer}>
            <GradientText gradientColors={['#ED9A18', '#FCF409']} style={styles.SavingsText}>{`SAVINGS : ₹${toBeRefundedAmountInKLC}`}</GradientText>
            {/* <CustomText style={styles.SavingsText}>
              {`SAVINGS : ₹${toBeRefundedAmountInKLC}`}
            </CustomText> */}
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
