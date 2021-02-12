import * as React from 'react'
import { useCallback, useEffect, useState } from 'react'
import { Button } from 'react-native-elements'
import {
  InteractionManager,
  Keyboard, KeyboardAvoidingView, Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { styles } from './cashier-verify-account.styles'
import { BetterInput, CardView, LoadProgress, OtpModal, ScreenHeader, useToaster } from '@components'
import { colors, Icon } from '@theme'

import MobileLogo from './components/account/assets/mobile-logo.svg'
import Envelope from './components/account/assets/envelope-logo.svg'
import Facebook from './components/account/assets/facebook-logo.svg'
import Google from './components/account/assets/google-logo.svg'

import { observer } from 'mobx-react-lite'
import { validate } from '@utils'
import isEmpty from 'lodash/isEmpty'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

const emailConstraints = {
  email: {
    presence: true,
    length: {
      minimum: 10,
      maximum: 50,
      message: '^Invalid email length',
    }
  }
}

const ScreenID = 'VerifyAccount'

export interface CashierVerifyAccountScreenProps {
}

export const CashierVerifyAccount: React.FunctionComponent<CashierVerifyAccountScreenProps> = observer(props => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  // Pull in navigation via hook
  const navigation = useNavigation()

  const {
    personalInformation,
    getProfileDetails,
    postKycVerifyEmailOtp,
    otpError
  } = rootStore.UserStore

  const {
    requestOtp
  } = rootStore.WithDrawStore

  const [email, setEmail] = useState(personalInformation.email)
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserStore)
  useToaster(ScreenID, rootStore.WithDrawStore)

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        if (String(personalInformation.mobile).length !== 10) {
          setIsLoadingProfileDetails(true)
          await getProfileDetails(ScreenID, ['personal_info'])
          setIsLoadingProfileDetails(false)
        }
        setIsLoadingProfileDetails(false)
      })()
    })

    return () => {
      task.cancel()
    }

  }, [])

  const onChangeText = (text) => {
    setEmail(text)
    setErrorMsgForEmail('')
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
      setIsLoading(true)
      await requestOtp(ScreenID)
      setIsLoading(false)
      setIsDialogOpen(true)
    }
  }

  const navigationHandler = () => {
    navigation.navigate('DrawerKyc')
  }

  const onOTPSubmit = async (otp) => {
    // API Call
    setIsLoading(true)
    otp && await postKycVerifyEmailOtp(ScreenID, otp)
    setIsDialogOpen(false)
    setIsLoading(false)
  }

  const onResendHandler = async () => {
    setIsDialogOpen(true)
    await requestOtp(ScreenID)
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
          { !personalInformation?.emailVerified ? <CardView style={styles.VerifyEmailWrapper}>
            <View style={styles.VerifyEmailEnvelopeLogoWrapper}>
              <View style={styles.VerifyEmailEnvelopeLogoContainer}>
                <Envelope/>
              </View>
              <Text style={styles.VerifyEmailVerificationText}>Verify your email address</Text>
            </View>
            {/* <View style={styles.LoginButtonContainer}> */}
            {/*  <CardView disabled style={styles.FBCardViewContainer}> */}
            {/*    <TouchableOpacity */}
            {/*      activeOpacity={0.6} */}
            {/*      style={styles.GoogleButtonContainer} */}
            {/*      onPress={() => { */}
            {/*      }} */}
            {/*    > */}
            {/*      <Facebook/> */}
            {/*      <Text style={styles.FacebookText}>Facebook</Text> */}
            {/*    </TouchableOpacity> */}
            {/*  </CardView> */}
            {/*  <CardView disabled style={styles.GoogleCardViewContainer}> */}
            {/*    <TouchableOpacity */}
            {/*      activeOpacity={0.6} */}
            {/*      style={styles.GoogleButtonContainer} */}
            {/*      onPress={() => { */}
            {/*      }} */}
            {/*    > */}
            {/*      <Google/> */}
            {/*      <Text style={styles.GoogleText}>Google</Text> */}
            {/*    </TouchableOpacity> */}
            {/*  </CardView> */}
            {/* </View> */}
            {/* <View> */}
            {/*  <Text style={styles.OptionDivider}>or</Text> */}
            {/* </View> */}
            <View style={styles.EmailInputWrapper}>
              <View style={styles.EmailInputInputWrapper}>
                <BetterInput
                  placeholder={'Email'}
                  value={email}
                  returnKeyType={'done'}
                  keyboardType={'number-pad'}
                  descriptiveText="No spam, we promise!"
                  isError={errorMsgForEmail}
                  errorText={errorMsgForEmail}
                  onChangeText={onChangeText}
                  autoFocus
                  onSubmitEditing={() => Keyboard.dismiss()}
                />
              </View>
              <TouchableOpacity
                activeOpacity={0.6}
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
              <Text style={styles.MobileVerificationMobileNumber}>{personalInformation?.email.length >= 10 ? personalInformation?.email : ''}</Text>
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
              onPress={navigationHandler}
              containerStyle={styles.ButtonRadius}
            />
            <Text style={styles.NoteContainer}><Text style={styles.NoteText}>Note: </Text>To change your email address details, kindly contact us at support@pokerbaazi.com</Text>
          </View></>)}
        </ScrollView>
        <OtpModal
          enabled={isDialogOpen}
          phoneNo={String(personalInformation.mobile)}
          email={email}
          onOTPSubmit={(value) => onOTPSubmit(value)}
          onResend={onResendHandler}
          onClose={() => setIsDialogOpen(false)}
          isIncorrectOtp={otpError}
        /></>)}
    </View>
  )
})
