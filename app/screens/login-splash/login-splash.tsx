import * as React from 'react'
import {useEffect} from 'react'
// import { observer } from 'mobx-react-lite'
import {Image, Text, View} from 'react-native'
import styles from './login-splash.styles'
import CertifiedRNGIcon from './assets/certified_rng.svg'
import FastWithdrawalIcon from './assets/fast_withdrawals.svg'
import CleanGamePlayIcon from './assets/clean_gameplay.svg'
import SecureAppIcon from './assets/secure_app.svg'
import {useNavigation} from '@react-navigation/native'

const logo = require('./assets/logo.png')
const bgImage = require('./assets/bg.png')

export interface SplashScreenProps {
}

export const LoginSplash: React.FunctionComponent<SplashScreenProps> = (props) => {
  const navigation = useNavigation()
  const nextScreen = () => navigation.navigate('welcome')
  useEffect(() => {
    const interval = setInterval(() => {
      nextScreen()
      clearInterval(interval)
    }, 2000)
  }, [])
  return (
    <View style={styles.Wrapper}>
      <View style={styles.LogoContainer}>
        <View>
          <Image style={styles.logo} source={logo}/>
        </View>
        <View style={styles.logoTextContainer}>
          <View style={styles.logoTextChildContainer}>
            <Text style={styles.logoText}>PokerBaazi.com</Text>
            <Text style={styles.logoSuperscriptText}>TM</Text>
          </View>
        </View>
      </View>
      <View style={styles.pokerTextContainer}>
        <View style={styles.flexDirectionRow}>
          <Text style={styles.PokerDarkerText}>"</Text>
          <Text style={styles.PokerText}>Ab India Khelega Poker</Text>
          <Text style={styles.PokerDarkerText}>"</Text>
        </View>
      </View>
      <View style={styles.MiddleContainer}>
        <Image style={styles.bgImage} source={bgImage}/>
      </View>
      <View style={styles.FooterContainer}>
        <View
          style={styles.certifiedLogoContainer}>
          <View
            style={styles.certifiedLogoChildContainer}>
            <CertifiedRNGIcon/>
          </View>
          <View style={styles.certifiedTextContainer}>
            <Text style={styles.FooterText}>Certified RNG</Text>
          </View>
        </View>
        <View
          style={styles.fastWithdrawelIconContainer}>
          <View
            style={styles.fastWithdrawelIconChildContainer}>
            <FastWithdrawalIcon/>
          </View>
          <View style={styles.fastWithdrawelTextContainer}>
            <Text style={styles.FooterText}>Fast Withdrawals</Text>
          </View>
        </View>
        <View style={styles.secureAppIconContainer}>
          <View
            style={styles.secureAppIconChildContainer}>
            <SecureAppIcon/>
          </View>
          <View style={styles.secureAppTextContainer}>
            <Text style={styles.FooterText}>Secure App</Text>
          </View>
        </View>
        <View style={styles.cleanGameplayIconContainer}>
          <View
            style={styles.cleanGameplayIconChildContainer}>
            <CleanGamePlayIcon/>
          </View>
          <View style={styles.cleanGameplayTextContainer}>
            <Text style={styles.FooterText}>Clean Gameplay</Text>
          </View>
        </View>
      </View>
    </View>
  )
}
