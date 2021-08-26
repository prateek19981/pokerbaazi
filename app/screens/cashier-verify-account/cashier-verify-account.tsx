import React, { FunctionComponent as Component, useEffect, useState } from 'react'
import { InteractionManager, Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import isEmpty from 'lodash/isEmpty'

import { BetterInput, CardView, LoadProgress, OtpModal, ScreenHeader, SwipeModal, Button } from '@components'
import { colors, Icon } from '@theme'
import { validate } from '@utils'
import { useStores } from '@models'
import { config } from '@config'

import MobileLogo from './assets/mobile-logo.svg'
import Envelope from './assets/envelope-logo.svg'
import OrangeInfoIcon from '../../components/toaster/assets/orange-info-icon.svg'

import { styles } from './cashier-verify-account.styles'

const emailConstraints = {
  email: {
    presence: true,
    email: {
      message: '^Invalid email',
    }
  }
}

const screenId = 'VerifyAccount'
const OTP_PAYLOAD = { 'send_to': 'email', 'send_for': 'email-verify' }

export interface CashierVerifyAccountScreenProps {
  route?: any
}

export const CashierVerifyAccount: React.FunctionComponent<CashierVerifyAccountScreenProps> = observer((props) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  // Pull in navigation via hook
  const navigation = useNavigation()
  const { releaseDocument } = props.route.params || {}
  const {
    personalInformation,
    getProfileDetails,
    postKycVerifyEmailOtp,
    getKycRemainingSteps,
    kycRemainingSteps,
    updateEmail,
  } = rootStore.UserStore

  const { requestOtp, toggleOTPDialog, isOTPDialogOpen, otpError } = rootStore.OtpStore

  const [email, setEmail] = useState(personalInformation.email || '')
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [emailFocus, setEmailFocus] = useState(false)
  const [confirmDialogVisible, setConfirmDialogVisible] = useState(false)

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        if (String(personalInformation.mobile).length !== 10) {
          setIsLoadingProfileDetails(true)
          await getKycRemainingSteps(screenId)
          await getProfileDetails(screenId, ['personal_info'])
          setIsLoadingProfileDetails(false)
        }
        setIsLoadingProfileDetails(false)
      })()
    })

    return () => {
      task.cancel()
    }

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
      updateStatus = await updateEmail(screenId, email)
    }
    if (updateStatus) await requestOtp(screenId, OTP_PAYLOAD)
    setIsLoading(false)
  }

  const onVerifyHandler = async () => {
    const error = validate(emailConstraints, { email })
    if (!isEmpty(error)) {
      if (error.email) {
        setErrorMsgForEmail(error.email[0])
      }
    } else if (!(/^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/.test(email))) {
      setErrorMsgForEmail('Invalid email id')
    } else {
      // API Call
      Keyboard.dismiss()
      setConfirmDialogVisible(true)
    }
  }

  const onNavigationHandler = () => {
    if (kycRemainingSteps.activeMethod === 'invoid') {
      navigation.navigate('DrawerKyc')
    } else if (kycRemainingSteps.activeMethod === 'manual') {
      navigation.navigate('DrawerKycPb')
    } else if (kycRemainingSteps.activeMethod === 'invoid-stepwise') {
      navigation.navigate('DrawerKycStepwise', { releaseDocument })
    }
  }

  const onOtpSubmitHandler = async (otp) => {
    // API Call
    setIsLoading(true)
    otp && await postKycVerifyEmailOtp(screenId, otp, () => {
      toggleOTPDialog(screenId, false)
      setIsDialogOpen(false)
    })
    setIsLoading(false)
  }

  const onResendHandler = () => {
    requestOtp(screenId, OTP_PAYLOAD)
  }

  const onCloseHandler = () => {
    toggleOTPDialog(screenId, false)
    setIsDialogOpen(false)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Verify Account'} />
      {isLoading ? <View style={[styles.Loader, { zIndex: 13 }]}><LoadProgress visible={true} /></View> : null}
      {isLoadingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : (<><ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.MobileVerificationWrapper}>
            <MobileLogo/>
            <View style={styles.MobileVerficationContainer}>
              <Text style={styles.MobileVerificationText}>
              Your mobile number is verified
              </Text>
              <Text style={styles.MobileVerificationMobileNumber}>+91 {personalInformation.mobile}</Text>
            </View>
            <View style={styles.MobileVerificationVerificationMark}>
              <Icon name={'checkbox-checked'} size={30} color={colors.palette.green22} style={styles.MobileVerificationVerificationLogo}/>
            </View>
          </View>
          { kycRemainingSteps.kycRemainingStep === 4 ? <CardView style={styles.VerifyEmailWrapper}>
            <View style={styles.VerifyEmailEnvelopeLogoWrapper}>
              <View style={styles.VerifyEmailEnvelopeLogoContainer}>
                <Envelope/>
              </View>
              <Text style={styles.VerifyEmailVerificationText}>Verify your email address</Text>
            </View>
            <View style={styles.EmailInputWrapper}>
              <View style={styles.EmailInputInputWrapper}>
                <BetterInput
                  placeholder={'Email'}
                  value={email}
                  returnKeyType={'done'}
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
              <TouchableOpacity
                activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                style={styles.EmailInputOtpButton}
                onPress={onVerifyHandler}
              >
                <Text style={styles.EmailInputOtpButtonText}>VERIFY</Text>
              </TouchableOpacity>
            </View>
          </CardView> : (<><View style={styles.MobileVerificationWrapper}>
            <Envelope/>
            <View style={styles.MobileVerficationContainer}>
              <Text style={styles.MobileVerificationText}>
                    Your email address is verified
              </Text>
              <Text style={styles.MobileVerificationMobileNumber}>{personalInformation?.email}</Text>
            </View>
            <View style={styles.MobileVerificationVerificationMark}>
              <Icon name={'checkbox-checked'} size={30} color={colors.palette.green22} style={styles.MobileVerificationVerificationLogo}/>
            </View>
          </View>
          <View style={styles.ChangeButtonContainer}>
            <Button
              title="CONTINUE WITH KYC"
              type="solid"
              raised={true}
              buttonStyle={styles.ChangeButton}
              titleStyle={styles.ChangeButtonText}
              onPress={onNavigationHandler}
              containerStyle={styles.ButtonRadius}
            />
          </View></>)}
          {/* <Text style={styles.NoteContainer}><Text style={styles.NoteText}>Note: </Text>To change your email address details, kindly contact us at support@pokerbaazi.com</Text> */}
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
          onSubmit={proceed} onEditEmail={() => {
            setEmailFocus(true)
            setConfirmDialogVisible(false)
          }}
          onModalClose={() => setConfirmDialogVisible(false)}
        /></>)}
    </View>
  )
})

interface ConfirmationModalProps {
  email: string;
  visible: boolean;
  onModalClose: () => any;
  onEditEmail: () => any;
  onSubmit: () => any;
}
export const ConfirmationModal: Component<ConfirmationModalProps> = props => {

  const { email, visible, onModalClose, onEditEmail, onSubmit } = props

  return (
    <SwipeModal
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
            <Text style={styles.Title}>Verify email!</Text>
            <Text style={styles.Desc}>Are you sure you want to update your email address to {email}</Text>
            <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={onEditEmail}>
              <Text style={styles.EditEmail}>EDIT EMAIL</Text>
            </TouchableOpacity>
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
