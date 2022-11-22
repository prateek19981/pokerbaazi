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

export interface GuestWelcomeProps { }

export const GuestWelcome: React.FunctionComponent<GuestWelcomeProps> = () => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const videoRef = useRef(null)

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
    return isFocused
      ? <>
          <Video
            ref={videoRef}
            source={require('./assets/guest-video.mp4')}
            style={styles.VideoStyle}
            paused={false}
            muted={true}
            repeat={true}
            resizeMode={'cover'}
            controls={false}
            playInBackground={true}
          />
          <View style={styles.VideoOverlay} />
        </>
      : null
  }, [isFocused])

  return (
    <View style={styles.Wrapper}>
      <BackgroundComponent />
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
        <CustomTouchableOpacity style={styles.BottomActionContainer} onPress={goToContactUs}>
          <CustomText style={styles.ContactTextOne}>{translate('auth.needHelp')}</CustomText>
          <CustomText style={styles.ContactTextTwo}>{translate("auth.contactUs")}</CustomText>
        </CustomTouchableOpacity>
      </CustomBlurView>
    </View>
  )
}
