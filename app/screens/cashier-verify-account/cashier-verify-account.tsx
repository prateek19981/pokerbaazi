import React, { FunctionComponent, useEffect, useState } from 'react'
import { Keyboard, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, LoadProgress, OtpModal, ScreenHeader, SwipeModal, Button, CustomTouchableOpacity, CustomText } from '@components'
import { colors, Icon } from '@theme'
import { trackCustomEventFirebase, TRACK_EVENTS, validate, Device } from '@utils'
import { useStores } from '@models'

import MobileLogo from './assets/mobile-logo.svg'
import Envelope from './assets/envelope-logo.svg'
import OrangeInfoIcon from '../../components/toaster/assets/orange-info-icon.svg'

import { styles } from './cashier-verify-account.styles'

const emailConstraints = {
  email: {
    presence: true,
    email: {
      message: '^Invalid email',
    },
  },
}

const screenId = 'VerifyAccount'
const OTP_PAYLOAD = { send_to: 'email', send_for: 'email-verify' }

interface ConfirmationModalProps {
  email: string
  visible: boolean
  onModalClose: () => any
  onEditEmail: () => any
  onSubmit: () => any
}
export const ConfirmationModal: FunctionComponent<ConfirmationModalProps> = (props) => {
  const { email, visible, onModalClose, onEditEmail, onSubmit } = props

  return (
    <SwipeModal
      tag={'CashierVerifyAccountModal'}
      isVisible={visible}
      showHeader={false}
      contentContainerStyle={styles.SwipeContentStyle}
      containerStyle={styles.SwipeContainerStyle}
      enableSwipe={true}
      animationDuration={150}
      onModalClosing={onModalClose}
    >
      <View>
        <View style={styles.ContainerLock}>
          <OrangeInfoIcon height={70} width={70} />
        </View>
        <View style={styles.AlertInfoContainer}>
          <View style={styles.InfoContainer}>
            <CustomText style={styles.Title}>Verify email!</CustomText>
            <CustomText style={styles.Desc}>Are you sure you want to update your email address to {email}</CustomText>
            <CustomTouchableOpacity onPress={onEditEmail}>
              <CustomText style={styles.EditEmail}>EDIT EMAIL</CustomText>
            </CustomTouchableOpacity>
          </View>
          <View style={styles.ContainerSubmitButton}>
            <Button
              title="SUBMIT"
              type="solid"
              raised={true}
              buttonStyle={styles.ContainerButton}
              titleStyle={styles.ButtonText}
              onPress={onSubmit}
            />
          </View>
        </View>
      </View>
    </SwipeModal>
  )
}

export interface CashierVerifyAccountScreenProps {
  route?: any
}

export const CashierVerifyAccount: React.FunctionComponent<CashierVerifyAccountScreenProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()

  const { releaseDocument } = props?.route?.params || {}

  const { personalInformation, kycRemainingSteps } = store.UserStore
  const { isOTPDialogOpen, otpError } = store.OtpStore

  const [email, setEmail] = useState(personalInformation.email || '')
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [emailFocus, setEmailFocus] = useState(false)
  const [confirmDialogVisible, setConfirmDialogVisible] = useState(false)

  useEffect(() => {
    (async () => {
      if (String(personalInformation.mobile).length !== 10) {
        setIsLoadingProfileDetails(true)
        await store.UserStore.getKycRemainingSteps()
        await store.UserStore.getProfileDetails(screenId, ['personal_info'])
        setIsLoadingProfileDetails(false)
      }
      setIsLoadingProfileDetails(false)
    })()
  }, [])

  useEffect(() => {
    if (isOTPDialogOpen[screenId]) {
      setIsDialogOpen(isOTPDialogOpen[screenId])
    }
  }, [isOTPDialogOpen[screenId]])

  const onChangeTextHandler = (text) => {
    setEmail(text)
    setErrorMsgForEmail('')
  }

  const proceed = async () => {
    setConfirmDialogVisible(false)
    setIsLoading(true)
    let updateStatus = true
    if (personalInformation.email !== email) {
      updateStatus = await store.UserStore.updateEmail(screenId, email)
    }
    if (updateStatus) await store.OtpStore.requestOtp(screenId, OTP_PAYLOAD)
    setIsLoading(false)
  }

  const onVerifyHandler = async () => {
    const error = validate(emailConstraints, { email })
    if (error?.email) {
      setErrorMsgForEmail(error.email[0])
    } else if (!/^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/.test(email)) {
      setErrorMsgForEmail('Invalid email id')
    } else {
      // API Call
      Keyboard.dismiss()
      trackCustomEventFirebase(TRACK_EVENTS.EMAIL_ADDRESS_VERIFIED, store.AuthStore,
        {
          clicked_item_text: 'VERIFY'
        }
      )
      setConfirmDialogVisible(true)
    }
  }

  const onNavigationHandler = () => {
    navigation.navigate('DrawerKycWrapper', { releaseDocument })
  }

  const onOtpSubmitHandler = async (otp) => {
    // API Call
    setIsLoading(true)
    otp &&
      (await store.UserStore.postKycVerifyEmailOtp(screenId, otp, () => {
        store.OtpStore.toggleOTPDialog(screenId, false)
        setIsDialogOpen(false)
      }))
    setIsLoading(false)
  }

  const onResendHandler = () => {
    store.OtpStore.requestOtp(screenId, OTP_PAYLOAD)
  }

  const onCloseHandler = () => {
    store.OtpStore.toggleOTPDialog(screenId, false)
    setIsDialogOpen(false)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Verify Account'} />
      {(isLoading || isLoadingProfileDetails) ? (
        <LoadProgress visible={true} containerStyle={styles.Loader}/>
      ) : null}
      {isLoadingProfileDetails ? null : (
        <>
          <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
            <View style={styles.MobileVerificationWrapper}>
              <MobileLogo />
              <View style={styles.MobileVerificationContainer}>
                <CustomText style={styles.MobileVerificationText}>Your mobile number is verified</CustomText>
                <CustomText style={styles.MobileVerificationMobileNumber}>+91 {personalInformation.mobile}</CustomText>
              </View>
              <View style={styles.MobileVerificationVerificationMark}>
                <Icon
                  name={'checkbox-checked'}
                  size={30}
                  color={colors.palette.green22}
                  style={styles.MobileVerificationVerificationLogo}
                />
              </View>
            </View>
            {kycRemainingSteps.kycRemainingStep === 4 ? (
              <CardView style={styles.VerifyEmailWrapper}>
                <View style={styles.VerifyEmailEnvelopeLogoWrapper}>
                  <View style={styles.VerifyEmailEnvelopeLogoContainer}>
                    <Envelope />
                  </View>
                  <CustomText style={styles.VerifyEmailVerificationText}>Verify your email address</CustomText>
                </View>
                <View style={styles.EmailInputWrapper}>
                  <View style={styles.EmailInputInputWrapper}>
                    <BetterInput
                      placeholder={'Email'}
                      value={email}
                      returnKeyType={'done'}
                      autoCapitalize={'none'}
                      keyboardType={'email-address'}
                      descriptiveText="No spam, we promise!"
                      isError={errorMsgForEmail}
                      errorText={errorMsgForEmail}
                      onChangeText={onChangeTextHandler}
                      autoFocus={!personalInformation.email}
                      onSubmitEditing={() => Keyboard.dismiss()}
                      focussed={emailFocus}
                      onBlur={() => setEmailFocus(false)}
                    />
                  </View>
                  <CustomTouchableOpacity style={styles.EmailInputOtpButton} onPress={onVerifyHandler}>
                    <CustomText style={styles.EmailInputOtpButtonText}>VERIFY</CustomText>
                  </CustomTouchableOpacity>
                </View>
              </CardView>
            ) : (
              <>
                <View style={styles.MobileVerificationWrapper}>
                  <Envelope />
                  <View style={styles.MobileVerificationContainer}>
                    <CustomText style={styles.MobileVerificationText}>Your email address is verified</CustomText>
                    <CustomText style={styles.MobileVerificationMobileNumber}>{personalInformation?.email}</CustomText>
                  </View>
                  <View style={styles.MobileVerificationVerificationMark}>
                    <Icon
                      name={'checkbox-checked'}
                      size={30}
                      color={colors.palette.green22}
                      style={styles.MobileVerificationVerificationLogo}
                    />
                  </View>
                </View>
                {Device.isFull && <View style={styles.ChangeButtonContainer}>
                  <Button
                    title="CONTINUE WITH KYC"
                    type="solid"
                    raised={true}
                    buttonStyle={styles.ChangeButton}
                    titleStyle={styles.ChangeButtonText}
                    onPress={onNavigationHandler}
                    containerStyle={styles.ButtonRadius}
                  />
                </View>}
              </>
            )}
          </ScrollView>
          <OtpModal
            enabled={isDialogOpen}
            phoneNo={''}
            email={email}
            onOTPSubmit={onOtpSubmitHandler}
            onResend={onResendHandler}
            onClose={onCloseHandler}
            isIncorrectOtp={otpError}
          />
          <ConfirmationModal
            email={email}
            visible={confirmDialogVisible}
            onSubmit={proceed}
            onEditEmail={() => {
              setEmailFocus(true)
              setConfirmDialogVisible(false)
            }}
            onModalClose={() => setConfirmDialogVisible(false)}
          />
        </>
      )}
    </View>
  )
})
