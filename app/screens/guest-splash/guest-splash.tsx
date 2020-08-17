import * as React from 'react'
import { useEffect } from 'react'
import { Image, Text, View } from 'react-native'

import CertifiedRNGIcon from './assets/certified_rng.svg'
import FastWithdrawalIcon from './assets/fast_withdrawals.svg'
import CleanGamePlayIcon from './assets/clean_gameplay.svg'
import SecureAppIcon from './assets/secure_app.svg'

import { useNavigation } from '@react-navigation/native'

import { styles } from './guest-splash.styles'
import { ScreenHeader } from '../../components'

const logo = require('./assets/logo.png')
const bgImage = require('./assets/bg.png')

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
  }, [])
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Splash screen'}/>
      <View style={styles.LogoContainer}>
        <View>
          <Image style={styles.Logo} source={logo}/>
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
        <Image style={styles.BgImage} source={bgImage}/>
      </View>
      <View style={styles.FooterContainer}>
        <View
          style={styles.CertifiedLogoContainer}>
          <View
            style={styles.CertifiedLogoChildContainer}>
            <CertifiedRNGIcon/>
          </View>
          <View style={styles.CertifiedTextContainer}>
            <Text style={styles.FooterText}>Certified RNG</Text>
          </View>
        </View>
        <View
          style={styles.FastWithdrawelIconContainer}>
          <View
            style={styles.FastWithdrawelIconChildContainer}>
            <FastWithdrawalIcon/>
          </View>
          <View style={styles.FastWithdrawelTextContainer}>
            <Text style={styles.FooterText}>Fast Withdrawals</Text>
          </View>
        </View>
        <View style={styles.SecureAppIconContainer}>
          <View
            style={styles.SecureAppIconChildContainer}>
            <SecureAppIcon/>
          </View>
          <View style={styles.SecureAppTextContainer}>
            <Text style={styles.FooterText}>Secure App</Text>
          </View>
        </View>
        <View style={styles.CleanGameplayIconContainer}>
          <View
            style={styles.CleanGameplayIconChildContainer}>
            <CleanGamePlayIcon/>
          </View>
          <View style={styles.CleanGameplayTextContainer}>
            <Text style={styles.FooterText}>Clean Gameplay</Text>
          </View>
        </View>
      </View>
    </View>
  )
}
