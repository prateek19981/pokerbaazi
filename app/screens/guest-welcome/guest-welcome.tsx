import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { styles } from './guest-welcome.styles'
import { Device, images } from '@utils'
import { StatusBar, ScreenHeader } from '../../components'
import { colors, Icon } from '@theme'
import { config } from '@config'
import { CustomImage, CustomImageBackground } from '@components'
import FastImage from 'react-native-fast-image'

const playerIcon = images['image_player_icon']
const pokerBaaziLogo = images['image_pokerbaazi_logo']
const welcomeBackground = images['image_welcome_background']
const welcomeBanner = images['welcome_banner']

export interface LoginWelcomeScreenProps {
}

const testID = 'StartScreen'

const BUTTON_ACTIVE_OPACITY = 0.6

export const GuestWelcome: React.FunctionComponent<LoginWelcomeScreenProps> = () => {
  const navigation = useNavigation()

  return (
    <CustomImageBackground style={styles.BackgroundImageContainer} source={welcomeBackground}>
      <SafeAreaView
        accessibilityLabel={testID}
        testID={testID}
        style={styles.Container}
        edges={Device.isIOS ? ['bottom'] : []}
      >
        {!Device.isRelease && <ScreenHeader title={'Register'} showBackButton={true} />}
        <StatusBar barStyle={'light-content'} translucent={true}/>
        <View style={styles.Container}>
          <View style={styles.UserInfoContainer}>
            <View style={styles.TopContainer}>
              <View style={styles.LogoContainer}>
                <CustomImage style={styles.PokerBaaziImage} source={pokerBaaziLogo}/>
                <Icon name={'pokerbaazi-text'} size={18} color={colors.palette.white} />
              </View>
              <Text style={styles.IndiaKhelgaText}>#RaiseYourGame</Text>
            </View>
            <View style={styles.MiddleContainer}>
              <CustomImage resizeMode={FastImage.resizeMode.contain} style={styles.PlayerIcon} source={welcomeBanner}/>
            </View>
            <View style={styles.BottomContainer}>
              <TouchableOpacity
                activeOpacity={BUTTON_ACTIVE_OPACITY}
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
    </CustomImageBackground>
  )
}
