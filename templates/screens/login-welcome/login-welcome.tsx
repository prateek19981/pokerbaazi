import * as React from 'react'
import { Image, Platform, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import styles from './login-welcome-styles'

import PokerBaaziText from './assets/pokerbaazi-text.svg'
import images from './assets'

export interface LoginWelcomeScreenProps {
}

const BUTTON_ACTIVE_OPACITY = 0.6

export const LoginWelcome: React.FunctionComponent<LoginWelcomeScreenProps> = () => {
  return (
    <SafeAreaView style={styles.Root} edges={Platform.OS === 'ios' ? ['bottom'] : []}>
      <View style={styles.Root}>
        <StatusBar barStyle={'light-content'} translucent={false}/>
        <View style={styles.UserInfoContainer}>
          <View style={styles.TopContainer}>
            <View style={styles.LogoContainer}>
              <Image style={styles.PokerBaaziImage} source={images.pokerbaazi_logo}/>
              <PokerBaaziText/>
            </View>
            <Text style={styles.IndiaKhelgaText}>"Ab India Khelega Poker"</Text>
          </View>
          <View style={styles.MiddleContainer}>
            <Image style={styles.PlayerIcon} source={images.player_icon}/>
          </View>
          <View style={styles.BottomContainer}>
            <TouchableOpacity
              activeOpacity={1}
              style={styles.ButtonStyle}
              onPress={() => console.warn('navigateToRegistration')}
            >
              <Text style={styles.RegisterText}>REGISTER</Text>
            </TouchableOpacity>
            <View style={styles.LoginContainer}>
              <TouchableOpacity
                hitSlop={styles.HitSlop}
                activeOpacity={BUTTON_ACTIVE_OPACITY}
                onPress={() => console.warn('navigateToRegistrationWithInvite')}
              >
                <Text style={styles.LoginTextOne}>Invited by a friend?</Text>
                <Text style={styles.LoginTextTwo}>Enter Code</Text>
              </TouchableOpacity>
              <TouchableOpacity
                hitSlop={styles.HitSlop}
                activeOpacity={BUTTON_ACTIVE_OPACITY}
                onPress={() => console.warn('navigateToLoginCred')}
              >
                <Text style={styles.LoginTextOne}>Already a user?</Text>
                <Text style={[styles.LoginTextTwo, styles.LoginTextPosition]}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  )
}
