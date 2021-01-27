import * as React from 'react'
import { useEffect } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { styles } from './guest-splash.styles'
import { ScreenHeader } from '../../components'
import { colors, Icon } from '@theme'
import { CustomImage } from '../../components/custom-image/custom-image'
import { images } from '@utils'

const logo = images['image_logo']
const bgImage = images['image_bg']

export interface SplashScreenProps {
}

export const GuestSplash: React.FunctionComponent<SplashScreenProps> = () => {
  const navigation = useNavigation()

  useEffect(() => {
    // const interval = setInterval(() => {
    //   clearInterval(interval)
    // }, 2000)
    setTimeout(() => {
      return navigation.navigate('GuestWelcome')
    }, 2000)
  }, [navigation])
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Splash screen'}/>
      <View style={styles.LogoContainer}>
        <View>
          <CustomImage style={styles.Logo} source={logo}/>
        </View>
        <View style={styles.LogoTextContainer}>
          <View style={styles.LogoTextChildContainer}>
            <Text style={styles.LogoText}>PokerBaazi.com</Text>
            <Text style={styles.LogoSuperscriptText}>TM</Text>
          </View>
        </View>
      </View>
      <View style={styles.PokerTextContainer}>
        <View style={styles.FlexDirectionRow}>
          <Text style={styles.PokerDarkerText}>"</Text>
          <Text style={styles.PokerText}>Ab India Khelega Poker</Text>
          <Text style={styles.PokerDarkerText}>"</Text>
        </View>
      </View>
      <View style={styles.MiddleContainer}>
        <CustomImage style={styles.BgImage} source={bgImage}/>
      </View>
      <View style={styles.FooterContainer}>
        <View
          style={styles.CertifiedLogoContainer}>
          <View
            style={styles.CertifiedLogoChildContainer}>
            <Icon name={'certified-rng'} size={24} color={colors.palette.grey47}/>
          </View>
          <View style={styles.CertifiedTextContainer}>
            <Text style={styles.FooterText}>Certified RNG</Text>
          </View>
        </View>
        <View
          style={styles.FastWithdrawelIconContainer}>
          <View
            style={styles.FastWithdrawelIconChildContainer}>
            <Icon name={'fast-withdrawals'} size={24} color={colors.palette.grey47}/>
          </View>
          <View style={styles.FastWithdrawelTextContainer}>
            <Text style={styles.FooterText}>Fast Withdrawals</Text>
          </View>
        </View>
        <View style={styles.SecureAppIconContainer}>
          <View
            style={styles.SecureAppIconChildContainer}>
            <Icon name={'secure-app'} size={24} color={colors.palette.grey47}/>
          </View>
          <View style={styles.SecureAppTextContainer}>
            <Text style={styles.FooterText}>Secure App</Text>
          </View>
        </View>
        <View style={styles.CleanGameplayIconContainer}>
          <View
            style={styles.CleanGameplayIconChildContainer}>
            <Icon name={'clean-gameplay'} size={24} color={colors.palette.grey47}/>
          </View>
          <View style={styles.CleanGameplayTextContainer}>
            <Text style={styles.FooterText}>Clean Gameplay</Text>
          </View>
        </View>
      </View>
    </View>
  )
}
