import { BetterInput, CustomButton, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { TRACK_EVENTS, trackEventCleverTap, validate } from '@utils'
import { GoogleSignin } from '@services'
import { ActivityIndicator, Keyboard } from 'react-native'
import GoogleIcon from './assets/g-icon.svg'
import React, { useEffect, useState } from 'react'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './email-step-1.styles'
import { config } from '@config'
import { observer } from 'mobx-react-lite'

const emailConstraints = {
  email: {
    presence: true,
    email: {
      message: '^Invalid email'
    }
  }
}

const screenId = 'kyc-email'
const OTP_PAYLOAD = { send_to: 'email', send_for: 'email-verify' }
const testEmail = (newEmail): boolean => /^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/.test(newEmail)
interface EmailStep1Props {
  setVerificationState: FunctionType
  successCallback: FunctionType
  placeHolders: ObjectType
  downloadStatementCallback?: () => Promise<void>
}
export const EmailStep1 = observer((props: EmailStep1Props) => {
  const rootStore = useStores()
  const { personalInformation, handleGetEmailFromGoogle, reKycStatus, reKycCount } = rootStore.UserStore
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { setVerificationState, successCallback, placeHolders, downloadStatementCallback } = props

  const [email, setEmail] = useState(personalInformation.email)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isEmailValid, setIsEmailValid] = useState(testEmail(personalInformation.email))
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const [showGoogleLoading, setShowGoogleLoading] = useState<boolean>(false)

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: config.GOOGLE_WEB_CLIENT_ID
    })
  }, [])

  const validateEmail = (newEmail = ''): boolean => {
    const error = validate(emailConstraints, { email: newEmail })
    if (error?.email) {
      return false
    } else {
      return testEmail(newEmail)
    }
  }
  const onSubmit = async (): Promise<void> => {
    const emailIsValid = validateEmail(email)
    if (emailIsValid) {
      trackEventCleverTap(TRACK_EVENTS.KYC_EMAIL_CTA_CLICKED, rootStore?.AuthStore, {
        button: 'otp',
        kyc_type: reKycStatus ? 'rekyc' : 'new',
        rekyc_count: reKycCount
      })
      Keyboard.dismiss()
      setIsLoading(true)
      let updateStatus = true
      if (personalInformation.email !== email) {
        updateStatus = await rootStore.UserStore.updateEmail(screenId, email)
      }
      if (updateStatus) {
        const status = await rootStore.OtpStore.requestOtp(screenId, OTP_PAYLOAD)
        status && setVerificationState(1)
      }
      setIsLoading(false)
    }
  }

  const handleEmailChange = (newEmail = ''): void => {
    setEmail(newEmail)
    setErrorMsgForEmail('')
    const emailIsValid = validateEmail(newEmail)
    setIsEmailValid(emailIsValid)
  }

  const handleGetEmail = async (): Promise<void> => {
    setShowGoogleLoading(true)
    const status = await handleGetEmailFromGoogle(rootStore?.NavigationState?.currentRouteName)
    setShowGoogleLoading(false)
    if (!status.error) {
      if (successCallback) {
        successCallback()
      }
      if (downloadStatementCallback) {
        await downloadStatementCallback()
      }
      setVerificationState(2)
    }
  }
  const handlePassword = (): void => {}

  return (
    <CustomView style={styles.DetailsContainer}>
      <CustomText style={styles.Heading}>{placeHolders ? placeHolders.heading : 'Before we proceed, one quick check'}</CustomText>
      <CustomText style={styles.SubHeading}>
        {placeHolders ? placeHolders.subHeading : 'Verify your email ID to get status updates of your KYC & receive exclusive offers.'}
      </CustomText>
      <BetterInput
        placeholder={'Enter Email ID'}
        keyboardType={'email-address'}
        value={email}
        returnKeyType={'done'}
        autoCapitalize={'none'}
        placeholderStyle={errorMsgForEmail ? styles.ErrorPlaceholderStyle : styles.PlaceholderStyle}
        containerStyle={errorMsgForEmail ? styles.ErrorInputContainer : styles.BetterInputContainer}
        errorTextStyle={styles.ErrorTextStyle}
        isError={errorMsgForEmail}
        errorText={errorMsgForEmail}
        onChangeText={handleEmailChange}
        onSubmitEditing={onSubmit}
        style={styles.InputStyle}
        isUnderline={false}
        autoFocus={false}
        editable={!isLoading}
      />
      <CustomView style={styles.HiddenInput}>
        <BetterInput
          value={''}
          secureTextEntry={true}
          onChangeText={handlePassword}
        />
      </CustomView>
      <CustomButton
        onPress={onSubmit}
        title={'Send OTP'}
        type="solid"
        isLoading={isLoading}
        style={styles.ActionButton}
        titleStyle={styles.ActionButtonText}
        loaderColor={colors.palette.white}
        disabled={isLoading || !isEmailValid}
        disabledContainerStyle={styles.ButtonDisabledContainer}
      />
      <CustomView style={[styles.Row, styles.MarginOrRow]}>
        <CustomView style={styles.OrLine} />
        <CustomText style={styles.OrText}>Or</CustomText>
        <CustomView style={styles.OrLine} />
      </CustomView>

      <CustomTouchableOpacity onPress={handleGetEmail} disabled={showGoogleLoading} style={styles.ContinueButton}>
        {showGoogleLoading
          ? (
            <ActivityIndicator size={'small'} color={colors.palette.black} />
          )
          : (
            <CustomView style={styles.Row}>
              <GoogleIcon height={24} width={24} style={styles.GoogleIcon} />
              <CustomText style={styles.ContinueButtonText}>{'Continue with Google'}</CustomText>
            </CustomView>
          )}
      </CustomTouchableOpacity>
    </CustomView>
  )
})
