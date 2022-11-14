import React, { useCallback, useRef } from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'

import { styles } from './guest-welcome.styles'
import { Device, images } from '@utils'
import Video from 'react-native-video'
import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { translate } from '@translate'
import { config } from '@config'
import { colors, Icon } from '@theme'
import { BlurView } from '@react-native-community/blur'

const signUpVideo = require('./assets/guest-video.mp4')

export interface GuestWelcomeProps { }

export const GuestWelcome: React.FunctionComponent<GuestWelcomeProps> = () => {
  const navigation = useNavigation()
  const videoRef = useRef(null)
  const isFocused = useIsFocused()

  const CustomBlurView = Device.isIOS ? BlurView : View

  const onStartPlaying = useRef(() => {
    navigation.navigate('GuestLoginMobileNumber')
  }).current

  const goToContactUs = useRef(() => {
    navigation.navigate('GuestBrowserView', {
      uri: Device.isFull ? config.SUPPORT : config.SUPPORT_FREE,
      title: translate("auth.contactUs"),
    })
  }).current

  const BackgroundComponent = useCallback(() => {
    return isFocused ? (
      <Video
        source={signUpVideo}
        ref={videoRef}
        style={styles.VideoStyle}
        paused={false}
        muted={true}
        repeat={true}
        resizeMode={'cover'}
        controls={false}
      />
    ) : null
  }, [isFocused])

  return (
    <View style={styles.Wrapper}>
      <BackgroundComponent />
      <View style={styles.VideoOverlay} />
      <View style={styles.LogoContainer}>
        <View style={styles.MainLogo}>
          <CustomImage source={images['logo_pb']} style={styles.LogoImage} />
          <Icon name={'pokerbaazi-text'} size={22} style={styles.LogoText} color={colors.palette.white} />
        </View>
        <CustomText style={styles.SubLogoText}>India's Biggest Poker Platform</CustomText>
      </View>
      <CustomBlurView style={styles.BottomContainer} blurAmount={0} blurType={'dark'}>
        <CustomTouchableOpacity style={styles.StartButtonContainer} onPress={onStartPlaying}>
          <CustomText style={styles.NextText}>Start Playing Now</CustomText>
        </CustomTouchableOpacity>
        <View style={styles.BottomActionContainer}>
          <CustomTouchableOpacity style={styles.LeftActionContainer} onPress={goToContactUs}>
            <CustomText style={[styles.ContactTextOne, styles.LeftAlign]}>{translate('auth.needHelp')}</CustomText>
            <CustomText style={[styles.ContactTextTwo, styles.LeftAlign]}>{translate("auth.contactUs")}</CustomText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.RightActionContainer} onPress={() => navigation.navigate('GuestLoginCredentials')}>
            <CustomText style={[styles.ContactTextOne, styles.RightAlign]}>{translate("auth.loginUsing")}</CustomText>
            <CustomText style={[styles.ContactTextTwo, styles.RightAlign]}>{translate("auth.password")}</CustomText>
          </CustomTouchableOpacity>
        </View>
      </CustomBlurView>
    </View>
  )
}
