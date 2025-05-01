import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef } from 'react'

import { CustomButton, CustomImage, CustomImageBackground, CustomLottieView, CustomText, CustomView } from '@components'
import { useStores } from '@models'

import { getImage, Lotties } from '@assets'
import { useTheme } from '@theme'
import { makeStyles } from './aic-congratulations-screen.styles'
import { DATE_FORMAT, getFormattedDate } from '@services'

export interface AicCongratulationsScreenProps {
  route: {
    params: {
      expiryDate?: string
      isRenew: boolean
    }
  }
}

export const AicCongratulationsScreen: React.FC<AicCongratulationsScreenProps> = observer((props: AicCongratulationsScreenProps) => {
  const { colors, isDark } = useTheme()
  const store = useStores()
  const styles = makeStyles(colors, isDark)
  const { expiryDate, isRenew = false } = props.route.params || {}

  const { userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  const { firstName, lastName } = personalInformation
  const fullName = firstName ? firstName + ' ' + lastName : userNickname

  const navigation = useNavigation()

  const goldenLottieRef1 = useRef(null)
  const goldenLottieRef2 = useRef(null)

  useEffect(() => {
    setTimeout(() => {
      goldenLottieRef1.current?.play()
      goldenLottieRef2.current?.play()
    }, 500)
  }, [])

  return (
    <CustomView style={styles.OuterContainer}>
      <CustomImage source={getImage('image_aic_lines_bg')} style={styles.LinesHeaderBg} resizeMode="cover" />
      <CustomView style={styles.TopContainer}>
        <CustomText style={styles.CongratsUser}>Congratulations!</CustomText>
        <CustomText style={styles.OfficiallyMember}>{ isRenew ? 'You’ve successfully renewed your\nALL-IN CLUB membership' : 'You’ve successfully purchased ALL-IN CLUB membership'}</CustomText>
        <CustomLottieView ref={goldenLottieRef1} source={Lotties.GoldenConfetti} autoPlay={false} loop={false} style={styles.Lottie1} />
        <CustomLottieView ref={goldenLottieRef2} source={Lotties.GoldenConfetti} autoPlay={false} loop={false} style={styles.Lottie2} />
      </CustomView>
      <CustomImage source={getImage('image_aic_invitation_bg')} style={styles.GradientBg} resizeMode="cover" />

      <CustomImageBackground source={getImage('image_aic_circular_gradient')} style={styles.CircularBg} resizeMode={'cover'}>
        <CustomView style={styles.MiddleContainer}>
          <CustomView style={styles.MembershipCardText}>
            <CustomText>🌟</CustomText>
            <CustomText style={styles.MembershipGradient}>Here’s Your Membership Card</CustomText>
            <CustomText>🌟 </CustomText>
          </CustomView>

          <CustomView style={styles.AICCard}>
            <CustomImage source={getImage('image_aic_card_member')} style={styles.AICCardIcon} resizeMode={'stretch'} />
            <CustomView style={styles.AicLogoContainer}>
              <CustomImage source={getImage('image_aic_logo')} style={styles.AicLogoIcon} />
            </CustomView>
            <CustomView style={styles.MemberCardDetails}>
              <CustomView>
                <CustomText style={styles.MemberCardTitle}>{'Name'}</CustomText>
                <CustomText style={styles.MemberCardValue}>{fullName}</CustomText>
              </CustomView>
              <CustomView style={styles.Flex1} />
              <CustomView>
                <CustomText style={styles.MemberCardExpiryText}>{'Expires on'}</CustomText>
                <CustomText style={styles.MemberCardValue}>
                  {getFormattedDate(expiryDate, DATE_FORMAT.DD_MM_yyyy)}
                </CustomText>
              </CustomView>
            </CustomView>
          </CustomView>

          <CustomView style={styles.ValidityContainer}>
            <CustomText style={styles.ValidUntil}>Your membership is valid until </CustomText>
            <CustomText style={styles.ValidDate}>
              {getFormattedDate(expiryDate, DATE_FORMAT.DD_MM_yyyy)}
            </CustomText>
          </CustomView>
        </CustomView>
      </CustomImageBackground>

      <CustomView style={styles.BottomContainer}>
        <CustomText style={styles.TapBelowText}>{'Tap below to explore your benefits and dive into the \nALL-IN CLUB world'}</CustomText>
        <CustomButton
          title={'View Dashboard'}
          type="solid"
          style={styles.ButtonStyle}
          titleStyle={styles.ButtonTextStyle}
          onPress={() => {
            navigation.dispatch(StackActions.popToTop())
            navigation.navigate('AICDashboard')
          }}
        />
      </CustomView>
    </CustomView>
  )
})
