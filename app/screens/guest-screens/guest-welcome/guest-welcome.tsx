import { ResizeMode } from 'expo-av'
import React, { useCallback, useEffect, useRef } from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { BlurView } from '@react-native-community/blur'

import { useStores } from '@models'
import { AppLogo, CustomText, CustomTouchableOpacity, CustomVideo } from '@components'
import { Device, initBranch, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { translate } from '@translate'
import { config } from '@config'

import { styles } from './guest-welcome.styles'
import { useLinking } from '../../../utils/custom-hooks/useLinking'
import { observer } from 'mobx-react-lite'

export type GuestWelcomeProps = object

export const GuestWelcome: React.FunctionComponent<GuestWelcomeProps> = observer(() => {
  const store = useStores()

  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const videoRef = useRef(null)
  const branchUnsubscribe = useRef<(() => void) | null>(null)

  const CustomBlurView = Device.isIOS ? BlurView : View

  const onStartPlaying = useRef(() => {
    navigation.navigate('GuestLoginMobileNumber')
  }).current

  const goToContactUs = useRef(() => {
    trackCustomEventFirebase(TRACK_EVENTS.PRE_LOGIN_FAQ_CLICKED, store.AuthStore)
    navigation.navigate('GuestBrowserView', {
      uri: Device.isFull ? config.SUPPORT_PRE_LOGIN : config.SUPPORT_FREE,
      title: translate('auth.contactUs'),
      showHeader: true,
      avoidKeyboard: Device.isAndroid
    })
  }).current

  useLinking()

  useEffect(() => {

    (async (): Promise<void> => {
      branchUnsubscribe.current = await initBranch()
    })()

    return (): void => {
      branchUnsubscribe.current?.()
    }
  }, [])

  const BackgroundComponent = useCallback(() => isFocused
    ? (
      <>
        <CustomVideo
          ref={videoRef}
          source={require('./assets/guest-video.mp4')}
          style={styles.VideoStyle}
          resizeMode={ResizeMode.COVER}
          shouldPlay={true}
          isMuted={true}
          isLooping={true}
          useNativeControls={false}
          name="Guest Welcome Screen"
        />
        <View style={styles.VideoOverlay} />
      </>
    )
    : null, [isFocused])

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
          <CustomText style={styles.ContactTextTwo}>{translate('auth.contactUs')}</CustomText>
        </CustomTouchableOpacity>
      </CustomBlurView>
    </View>
  )
})
