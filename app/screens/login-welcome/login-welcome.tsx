import * as React from 'react'
import {Image, Platform, StatusBar, Text, TouchableOpacity, View} from 'react-native'
import styles from './login-welcome-styles'
import PokerBaaziText from './assets/pokerbaazi-text.svg'
import images from './assets'
import {TouchableFont} from '../../../components/'
import {SafeAreaView} from 'react-native-safe-area-context'

export interface LoginWelcomeScreenProps {
}

const buttonActiveOpacity = 0.6

export const LoginWelcome: React.FunctionComponent<LoginWelcomeScreenProps> = props => {
  return (
    <SafeAreaView style={styles.Root} edges={Platform.OS === 'ios' ? ['bottom'] : []}>
      <View style={styles.Root}>
        <StatusBar barStyle={'light-content'} translucent={false}/>
        <View style={styles.ParentContainer}>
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
            <TouchableFont
              onPressRelease={() => console.warn('navigateToRegistration')}
              buttonStyle={styles.ButtonStyle}
              text={'REGISTER'}
              textStyle={styles.RegisterText}
            />
            <View style={styles.LoginContainer}>
              <TouchableOpacity
                hitSlop={styles.hitSlop}
                activeOpacity={buttonActiveOpacity}
                onPress={() => console.warn('navigateToRegistrationWithInvite')}
              >
                <Text style={styles.LoginTextOne}>Invited by a friend?</Text>
                <Text style={styles.LoginTextTwo}>Enter Code</Text>
              </TouchableOpacity>
              <TouchableOpacity
                hitSlop={styles.hitSlop}
                activeOpacity={buttonActiveOpacity}
                onPress={() => console.warn('navigateToLoginCred')}
              >
                <Text style={styles.LoginTextOne}>Already a user?</Text>
                <Text style={[styles.LoginTextTwo, {textAlign: 'right'}]}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  )
}
