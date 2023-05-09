import React, { useCallback, useEffect, useRef } from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { BlurView } from '@react-native-community/blur'
import Video from 'react-native-video'

import { useStores } from '@models'
import { AppLogo, CustomText, CustomTouchableOpacity } from '@components'
import { Device, initBranch } from '@utils'
import { translate } from '@translate'
import { config } from '@config'

import { styles } from './guest-welcome.styles'

export interface GuestWelcomeProps { }

export const GuestWelcome: React.FunctionComponent<GuestWelcomeProps> = () => {
  const store = useStores()

  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const videoRef = useRef(null)
  const branchUnsubscribe = useRef(null)

  const CustomBlurView = Device.isIOS ? BlurView : View

  const onStartPlaying = useRef(() => {
    navigation.navigate('GuestLoginMobileNumber')
  }).current

  const goToContactUs = useRef(() => {
    navigation.navigate('GuestBrowserView', {
      uri: Device.isFull ? config.SUPPORT_PRE_LOGIN : config.SUPPORT_FREE,
      title: translate("auth.contactUs"),
      showHeader: true,
      avoidKeyboard: Device.isAndroid
    })
  }).current

  useEffect(() => {

    (async () => {
      branchUnsubscribe.current = await initBranch(navigation, store)
    })()

    return () => {
      branchUnsubscribe.current?.()
    }
  }, [])

  const BackgroundComponent = useCallback(() => {
    return isFocused ? (
      <>
        <Video
          ref={videoRef}
          source={require('./assets/guest-video-old.mp4')}
          style={styles.VideoStyle}
          paused={false}
          muted={true}
          repeat={true}
          resizeMode={'cover'}
          controls={false}
          playInBackground={true}
          shouldPlay={true}
          isMuted={true}
          isLooping={true}
          useNativeControls={false}
        />
        <View style={styles.VideoOverlay} />
      </>
    ) : null
  }, [isFocused])

  return (
    <View style={styles.Wrapper}>
      <BackgroundComponent />
      <AppLogo containerStyle={styles.LogoContainer}/>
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
