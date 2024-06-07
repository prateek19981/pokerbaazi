import React, { useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, Keyboard, View } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import {
  CustomFastText,
  CustomImage,
  CustomKeyboardAvoidingView,
  CustomPressable,
  CustomTextInput,
  CustomTouchableOpacity,
  ScreenHeader,
} from '@components'
import { useIsFocused } from '@react-navigation/native'
import { countryCode, validate } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { useActivateLegacyUserHook } from './guest-activate-legacy-user-hook'
import { ActivateLegacy } from '../../../services/firebase-oauth/types/legacy-user/acitvate-legacy'

import { styles } from './guest-activate-legacy-user.styles'
import { translate } from '@translate'
import { getImage } from '@assets'

const MAX_LENGTH = 10

export interface ActivateLegacyUserProps {
  navigation: any
  route: {
    params: {
      activateCreds: ActivateLegacy
    }
  }
}

const signInConstraints = {
  mobile: {
    presence: true,
    length: {
      minimum: 10,
      maximum: 10,
      message: '^Invalid mobile number',
    },
  },
}

export const GuestActivateLegacyUser: React.FunctionComponent<ActivateLegacyUserProps> = ({ route, navigation }) => {
  const store = useStores()
  const isFocused = useIsFocused()

  const { activateCreds } = route.params
  const { isLoading, submitDetails, initActivateLegacyUser, userInfo } = useActivateLegacyUserHook(activateCreds)
  const [mobile, setMobile] = useState<string>('')
  const [errorMsgForMobile, setErrorMsgForMobile] = useState('')
  const Container = isFocused ? CustomKeyboardAvoidingView : View
  const keyboardStatus = useSharedValue(0, true)

  useEffect(() => {
    // initializing activate legacy user transaction
    initActivateLegacyUser(activateCreds)
  }, [activateCreds])

  useEffect(() => {
    // Populating mobile number input with, legacy user's mobile number
    // if (userInfo?.phno?.number) {
    //   setMobile(String(userInfo.phno.number))
    // }
  }, [userInfo])

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(signInConstraints, { mobile })
    if (error?.mobile) {
      setErrorMsgForMobile(error.mobile[0])
    } else {
      store.OtpStore.startListeningForOTP()
      submitDetails(mobile)
    }
  }

  const handleTextChange = (text) => {
    if (/^\d*$/.test(text)) {
      setMobile(text)
    }
    setErrorMsgForMobile('')
  }

  const imageStyle = useAnimatedStyle(() => {
    return { opacity: 1 - keyboardStatus.value }
  })

  const imageLogoStyle = useAnimatedStyle(() => {
    return { opacity: 1 - keyboardStatus.value }
  })

  const SubmitComponent = useMemo(() => {
    return (
      <CustomPressable style={[styles.StartButtonContainer, mobile.length !== 10 && styles.DisabledButton]} onPress={onSubmit} debounceDelay={2000} disabled={isLoading || mobile.length !== 10}>
        {
          isLoading
            ? <ActivityIndicator color={colors.palette.white} />
            : <CustomFastText style={styles.NextText}>{translate("auth.verifyWithOTP")}</CustomFastText>
        }
      </CustomPressable>
    )
  }, [isLoading, onSubmit, mobile])

  const HelperComponent = useMemo(() => {
    return (
      <View style={styles.ReceiveOTPContainer}>
        <CustomFastText style={[styles.HelperText, styles.DescriptiveText]}>{translate('auth.youWillReceiveOtp')}</CustomFastText>
        {errorMsgForMobile ? <CustomFastText style={[styles.HelperText, styles.ErrorText]}>{errorMsgForMobile}</CustomFastText> : null}
      </View>
    )
  }, [errorMsgForMobile])

  const PhoneComponent = useMemo(() => {
    return (
      <View style={styles.NumberInputContainer}>
        <CustomTextInput
          placeholder={'Enter Mobile number'}
          placeholderTextColor={colors.palette.grey86}
          keyboardType={'number-pad'}
          value={mobile}
          onChangeText={handleTextChange}
          style={styles.NumberInput}
          maxLength={MAX_LENGTH}
          autoFocus={false}
          autoCorrect={false}
        />
        <View style={styles.CountryCodeContainer}>
          <CustomFastText style={styles.CountryCode}>{countryCode}</CustomFastText>
        </View>
      </View>
    )
  }, [mobile])

  return (
    <View style={styles.BackgroundImageContainer}>
      {/* {!loadingInit && <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>} */}
      <Container style={styles.KeyboardContainer} behavior={'padding'}>
        <ScreenHeader containerStyle={styles.ScreenHeader} centerComponent={<></>}/>
        <CustomImage resizeMode={'contain'} source={getImage('login_infographic_bg')} style={styles.Infographic} />
        <CustomImage resizeMode={'contain'} source={getImage('login_infographic_left')} style={styles.InfographicLeft} />
        <CustomImage resizeMode={'contain'} source={getImage('login_infographic_right')} style={styles.InfographicRight} />
        <View style={styles.Container}>
          <CustomTouchableOpacity style={styles.BgImageContainer} activeOpacity={1} onPress={() => Keyboard.dismiss()}>
            <Reanimated.View style={[styles.BrandLogoContainer, imageStyle]}>
              <CustomImage resizeMode={'contain'} source={getImage('mobile_otp_infographic')} style={styles.TitleImage} />
              <Reanimated.View style={[styles.TitleContainer, imageLogoStyle]}>
                <CustomFastText style={styles.TitleText}>Add Mobile Number</CustomFastText>
                <CustomFastText numberOfLines={2} style={styles.SubTitleText}>Fast, secure login and enhanced data safety</CustomFastText>
              </Reanimated.View>
            </Reanimated.View>
          </CustomTouchableOpacity>

          <View style={styles.LoginContainer}>
            <View>
              {PhoneComponent}
              {HelperComponent}
              {SubmitComponent}
            </View>
          </View>
        </View>
      </Container>
    </View>
  )
}
