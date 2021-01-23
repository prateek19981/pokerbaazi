import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { styles } from './guest-welcome.styles'
import { Device } from '@utils'
import { StatusBar, ScreenHeader } from '../../components'
import { colors, Icon } from '@theme'
import { config } from '@config'
import { CustomImage } from '../../components/custom-image/custom-image'

const playerIcon = require('./assets/player-icon.png')
const pokerBaaziLogo = require('./assets/pokerbaazi-logo.png')

export interface LoginWelcomeScreenProps {
}

const testID = 'StartScreen'

const BUTTON_ACTIVE_OPACITY = 0.6

export const GuestWelcome: React.FunctionComponent<LoginWelcomeScreenProps> = () => {
  const navigation = useNavigation()

  return (
    <SafeAreaView
      accessibilityLabel={testID}
      testID={testID}
      style={styles.Container}
      edges={Device.isIOS ? ['bottom'] : []}
    >
      <ScreenHeader title={'Register'} showBackButton={Device.isExpo} />
      {/* <StatusBar barStyle={'light-content'} translucent={true}/> */}
      <View style={styles.Container}>
        <View style={styles.UserInfoContainer}>
          <View style={styles.TopContainer}>
            <View style={styles.LogoContainer}>
              <CustomImage style={styles.PokerBaaziImage} source={pokerBaaziLogo}/>
              <Icon name={'pokerbaazi-text'} size={18} color={colors.palette.grey47} />
            </View>
            <Text style={styles.IndiaKhelgaText}>"Ab India Khelega Poker"</Text>
          </View>
          <View style={styles.MiddleContainer}>
            <CustomImage style={styles.PlayerIcon} source={playerIcon}/>
          </View>
          <View style={styles.BottomContainer}>
            <TouchableOpacity
              activeOpacity={1}
              style={styles.ButtonStyle}
              onPress={() => navigation.navigate('GuestRegister')}
            >
              <Text style={styles.RegisterText}>REGISTER</Text>
            </TouchableOpacity>
            <View style={styles.LoginContainer}>
              <TouchableOpacity
                hitSlop={styles.HitSlop}
                activeOpacity={BUTTON_ACTIVE_OPACITY}
                onPress={() => navigation.navigate('GuestRegisterInvite')}
              >
                <Text style={styles.LoginTextOne}>Invited by a friend?</Text>
                <Text style={styles.LoginTextTwo}>Enter Code</Text>
              </TouchableOpacity>
              <TouchableOpacity
                hitSlop={styles.HitSlop}
                activeOpacity={BUTTON_ACTIVE_OPACITY}
                onPress={() => navigation.navigate('GuestLoginMobileNumber')}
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
