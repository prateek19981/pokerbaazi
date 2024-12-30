import React, { useRef, useState } from 'react'

import { CustomButton, CustomImage, CustomLinearGradient, CustomLottieView, CustomLottieViewRef, CustomText, CustomView } from '@components'

import { Lotties, getImage } from '@assets'
import { makeStyles } from './pt-claim-screen.styles'
import { colors } from '@theme'

interface PtClaimScreenProps {
  amount: string
  continueAction: FunctionType
  ticketCount: string
}
export const PtClaimScreen: React.FunctionComponent<PtClaimScreenProps> = (props) => {
  const styles = makeStyles(colors)
  const { amount = '', continueAction, ticketCount = '' } = props.route.params || {}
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
      <CustomImage source={getImage('image_congrats_bg')} style={styles.Background} resizeMode={'cover'} />
      <CustomView style={styles.HeaderTextContainer}>
        <CustomText style={styles.HeadingText}>Congratulations!</CustomText>
        <CustomText style={styles.SubHeadingText}>You unlocked</CustomText>
      </CustomView>
      <CustomView style={styles.RewardContainer}>
        {ticketCount != '' && (
          <CustomView style={styles.RewardSubContainer}>
            <CustomImage source={getImage('image_tickets_icon')} style={styles.Ticket} />
            <CustomLinearGradient colors={[colors.palette.grey001, colors.palette.brown010]} style={styles.CreditedContainer}>
              <CustomView style={styles.CreditedTextContainer}>
                <CustomText style={styles.CreditedText}>Ticket</CustomText>
                <CustomText style={styles.CreditedValueText}>{`${ticketCount} Ticket${ticketCount > 1 ? 's' : ''}`}</CustomText>
              </CustomView>
            </CustomLinearGradient>
          </CustomView>
        )}
        {amount != '' && (
          <CustomView style={styles.RewardSubContainer}>
            <CustomImage source={getImage('image_cash_money_icon')} style={styles.Cash} />
            <CustomLinearGradient colors={[colors.palette.grey001, colors.palette.brown010]} style={styles.CreditedContainer}>
              <CustomView style={styles.CreditedTextContainer}>
                <CustomText style={styles.CreditedText}>Cashback</CustomText>
                <CustomText style={styles.CreditedValueText}>{`+ ₹${amount}`}</CustomText>
              </CustomView>
            </CustomLinearGradient>
          </CustomView>
        )}
      </CustomView>

      <CustomView style={styles.ButtonWrapper}>
        <CustomButton title={'Continue'} containerStyle={styles.ButtonContainer} titleStyle={styles.ButtonTitle} onPress={continueAction} />
      </CustomView>
    </CustomView>
  )
}
