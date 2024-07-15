import React, { useRef, useState } from 'react'

import { CustomButton, CustomImage, CustomLottieView, CustomLottieViewRef, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'

import { Lotties, getImage } from '@assets'
import { makeStyles } from './ofc-claim-reward-popup.styles'

interface OfcClaimRewardPopupProps {
  amount: string
  continueAction: FunctionType
}
export const OfcClaimRewardPopup: React.FunctionComponent<OfcClaimRewardPopupProps> = (props: route) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { amount, continueAction } = props.route.params || {}
  const [showLottie, setShowLottie] = useState(true)

  const lottieRef = useRef<CustomLottieViewRef>(null)
  return (
    <CustomView style={styles.MainContainer}>
      {showLottie && (
        <CustomLottieView
          ref={lottieRef}
          style={styles.CustomLottieView}
          source={Lotties.OfcConfettie}
          loop={false}
          autoPlay={true}
          resizeMode={'cover'}
          onAnimationFinish={() => setShowLottie(false)}
        />
      )}
      <CustomView style={styles.HeaderTextContainer}>
        <CustomText style={styles.HeadingText}>Congratulations!</CustomText>
      </CustomView>
      <CustomView style={styles.row}>
        <CustomView style={styles.CreditedContainer}>
          <CustomImage source={getImage('image_cash_money_rupee')} style={styles.Icon} />

          <CustomView style={styles.CreditedTextContainer}>
            <CustomText style={styles.CreditedText}>Credited</CustomText>
            <CustomText style={styles.CreditedValueText}>{'₹' + amount + ' Cashback'}</CustomText>
            <CustomText style={styles.CreditedText}>In Your Wallet</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>

      <CustomView style={styles.ButtonWrapper}>
        <CustomButton
          title={'Continue'}
          containerStyle={[styles.ButtonContainer, !showLottie && styles.BgBlue]}
          titleStyle={[styles.ButtonTitle, !showLottie && styles.WhiteText]}
          onPress={continueAction}
        />
      </CustomView>
    </CustomView>
  )
}
