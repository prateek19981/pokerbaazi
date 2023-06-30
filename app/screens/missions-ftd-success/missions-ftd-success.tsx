import React from 'react'
import {
  CustomView,
  CustomText,
  CustomLottieView,
  CustomImageBackground,
  CustomPressable, Icon, ScreenHeader
} from '@components'
import { makeStyles } from './missions-ftd-success.styles'
import { useTheme } from '@theme'
import MissionGreenTick from './assets/mission-success.json'
import FtdConfetti from './assets/ftd-confetti.json'
import { translate } from '@translate'
import { images } from '@utils'
import { FtdTips } from './components/ftd-tips/ftd-tips'
import { GAME_LIST_TYPE, RCBTips } from '@constants'
import { FtdPrizeItem } from './components/ftd-prize-item/ftd-prize-item'
import { useNavigation } from '@react-navigation/native'

export const MissionsFtdSuccess = ({ amount, maxBonus, maxBonusAmount, bonusAmount }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const navigateToHome = () => {
    navigation.navigate('Home')
  }

  const onPlayCashGamePress = () => {
    navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
  }
  return (
    <CustomView style={styles.Container}>
      <ScreenHeader showBackButton={false} onBackButtonPress={navigateToHome} title={translate(`missions.paymentSuccess`)} titleColor={isDark ? colors.palette.white : colors.palette.black} backButtonColor={isDark ? colors.palette.white : colors.palette.black} containerStyle={styles.Header} />
      <CustomView style={styles.TopContainer}>
        <CustomView style={styles.Confetti}>
          <CustomLottieView source={FtdConfetti} loop={false} autoPlay={true} />
        </CustomView>
        <CustomView style={styles.AmountContainer}>
          <CustomView style={styles.GreenTick}>
            <CustomLottieView source={MissionGreenTick} autoPlay={true} loop={false} />
          </CustomView>
          <CustomText style={styles.Amount}>{`\u20B9${amount || 0}`}</CustomText>
        </CustomView>
        <CustomText style={styles.CreditText}>{translate(`missions.creditedTo`)}</CustomText>
      </CustomView>
        <CustomImageBackground resizeMode={'stretch'} style={styles.Background} source={isDark ? images['image_missions_ftd_bg-dark'] : images['image_missions_ftd_bg']}>
          <FtdPrizeItem maxBonus={maxBonus} maxBonusAmount={maxBonusAmount} bonusAmount={bonusAmount} />
          <CustomText style={styles.Heading}>{translate(`missions.howToUseRCB`)}</CustomText>
          <FtdTips tips={RCBTips} />
          <CustomPressable onPress={navigateToHome}>
            <CustomText style={styles.BackToLobbyText}>{translate(`missions.backToLobby`)}</CustomText>
          </CustomPressable>
          <CustomPressable onPress={onPlayCashGamePress} style={styles.Button}>
            <CustomText style={styles.ButtonText}>{translate(`missions.playCashGames`)}</CustomText>
            <Icon style={styles.ArrowIcon} name={'table-arrow-up'} size={12} color={colors.palette.white}/>
          </CustomPressable>
        </CustomImageBackground>
    </CustomView>
  )
}
