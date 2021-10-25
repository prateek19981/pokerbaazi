import React, { FunctionComponent as Component, memo, useEffect, useRef, useState } from 'react'
import { InteractionManager, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'

import { CardView, IconAvatar, CustomSafeAreaView, LoadProgress, ScreenHeader, Button, Otp } from '@components'
import { Device } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors, Icon } from '@theme'
import { config } from '@config'

import CardLockIcon from './assets/lock.svg'
import ActiveMaleIcon from './assets/active-male-icon.svg'
import ActiveFemaleIcon from './assets/active-female-icon.svg'
import InactiveMaleIcon from './assets/inactive-male-icon.svg'
import InactiveFemaleIcon from './assets/inactive-female-icon.svg'
import InactiveLgbtIcon from './assets/lgbt.svg'
import EditAvatarIcon from './assets/edit-avatar-icon.svg'
import EditIcon from './assets/edit-icon.svg'

import { styles } from './drawer-my-info.styles'
import { BonusReleaseDocType } from '../drawer-kyc-stepwise/kyc-constants'
import { translate } from '@translate'

const GENDERS = [
  {
    name: 'MALE',
    value: 'male',
    SVG: { Active: ActiveMaleIcon, Inactive: InactiveMaleIcon },
    color: colors.palette.blue6F3,
  },
  {
    name: 'FEMALE',
    value: 'female',
    SVG: { Active: ActiveFemaleIcon, Inactive: InactiveFemaleIcon },
    color: colors.palette.redD5,
  },
  {
    name: 'OTHER',
    value: 'other',
    SVG: { Active: InactiveLgbtIcon, Inactive: InactiveLgbtIcon },
    color: colors.palette.blue67,
  },
]

const screenId = 'MyProfile'
const arrow = <Icon size={16} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

interface FieldProps {
  label: string,
  value: string,
  onPress?: any,
  actionText?: string,
  actionCompleted?: boolean
  lowSpace?: boolean
  showEditOption?: boolean
  onEdit?: () => void
  isDialogOpen?: boolean
  showInputField?: boolean
  showResendButton?: boolean
}

const Field = memo((props: FieldProps) => {
  const {
    label = '',
    value = '',
    onPress = undefined,
    actionText = '',
    actionCompleted = false,
    lowSpace = false,
    showEditOption = false,
    onEdit,
    isDialogOpen = false,
    showInputField = false,
    showResendButton = false,
  } = props
  const [newMobile, setNewMobile] = useState(value)
  const onChangeMobile = useRef(mobile => {
    if (/^\d*$/.test(mobile)) {
      setNewMobile(mobile)
    }
    // setErrorMsgForMobile('')
  }).current
  return (
    <View style={[styles.PersonalInfoContainers, lowSpace && styles.AddressSpace]}>
      <View style={styles.FieldLabelContainer}>
        <Text style={styles.Label}>{label}</Text>
        {showEditOption && (<TouchableOpacity style={styles.EditButtonContainer} onPress={onEdit}>
            <Text style={styles.LabelEditText}>Edit</Text>
            <EditIcon />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.FieldActionContainer}>
        {!showInputField ? (<Text numberOfLines={1} style={styles.InfoText}>{value}</Text>)
          : (<TextInput numberOfLines={1}
            style={styles.InputText}
            keyboardType={'number-pad'}
            defaultValue={value}
            maxLength={10}
            onChangeText={onChangeMobile} />)
        }
        {onPress && (
          <TouchableOpacity onPress={() => onPress(newMobile)}>
            <Text style={[styles.VerifyText, isDialogOpen && !showResendButton ? styles.GreyText : actionCompleted && styles.GreenText]}>{actionText}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
})

export interface ComponentOtpProps {
  enabled: boolean
  onOTPSubmit: (value: any, value2: any) => any
  isIncorrectOtp?: boolean
  isLoading?: boolean
  resetTimer?: boolean
  showEmailOTPOption?: boolean
  showResendButton?: () => void

}

export const OtpComponent: Component<ComponentOtpProps> = memo(props => {
  const {
    enabled,
    onOTPSubmit,
    isIncorrectOtp,
    isLoading = false,
    resetTimer = false,
    showEmailOTPOption = false,
    showResendButton = () => {},
  } = props
  const [timerValue, setTimerValue] = useState(25)
  const [visible, setVisible] = useState(!!enabled)
  const [otp, setOTP] = useState('')
  const [emailOtp, setEmailOTP] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (resetTimer) setTimerValue(25)
  }, [resetTimer])
  let timerInterval
  useEffect(() => {
    if (timerValue > 0 && visible) {
      timerInterval = setTimeout(() => {
        setTimerValue(timerValue - 1)
      }, 1000)
    }
    if (timerValue <= 0) {
      showResendButton()
    }
    return () => {
      clearTimeout(timerInterval)
    }
  }, [timerValue, visible])

  useEffect(() => {
    if (enabled) {
      setOTP('')
      setEmailOTP('')
    }
    setVisible(!!enabled)
  }, [enabled])

  useEffect(() => {
    if (isIncorrectOtp) {
      setMessage('Incorrect OTP!')
    }
  }, [isIncorrectOtp])

  const onSubmit = () => {
    if (otp.length !== 6 || (showEmailOTPOption && emailOtp.length !== 6)) {
      setMessage('Please enter correct otp value')
      return
    }
    // timerInterval && clearTimeout(timerInterval)
    onOTPSubmit(otp, emailOtp)
    setMessage('')
  }

  const otpReceived = (otp) => {
    setOTP(otp)
    setMessage('')
  }
  const emailOtpReceived = (otp) => {
    setEmailOTP(otp)
    setMessage('')
  }

  return (
    <View>
      <View style={styles.OTPTextContainer}>
        {timerValue > 0 ? (
          <View style={styles.TimerContainer}>
            <Text style={styles.OtpText}>{translate('accountApi.otpTimerMsg')}</Text>
            <Text style={styles.TimerText}> {timerValue} Seconds.</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.OTPContainer}>
        <Text style={styles.OtpText}>{translate('accountApi.enterOtp')}Mobile</Text>
        <Otp isFocused={visible}
          onOTPFilled={otpReceived}
          message={message}
          resetOTP={false}
          isOpen={visible}
          autoFocussed={false} />
        {
          showEmailOTPOption ? (
            <View>
              <View style={styles.OtpPartition}/>
              <Text style={styles.OtpText}>{translate('accountApi.enterOtp')}Email</Text>
              <Otp isFocused={visible}
                onOTPFilled={emailOtpReceived}
                message={message}
                resetOTP={false}
                isOpen={visible}
                autoFocussed={false} />
            </View>
          ) : null
        }
      </View>
      <View style={styles.ContainerSubmitButton}>
        <Button
          title='Verify OTP'
          type='solid'
          raised={true}
          disabled={isLoading}
          buttonStyle={styles.ContainerButton}
          titleStyle={styles.ButtonText}
          onPress={onSubmit}
          loading={isLoading}
        />
      </View>
    </View>
  )
})

export interface DrawerMyInfoProps {
  route?: any
}

export const DrawerMyInfo: React.FunctionComponent<DrawerMyInfoProps> = observer(({ route }) => {
  const store = useStores()
  const authDetails = store.AuthStore

  const navigation = useNavigation()
  const [isResendButtonActive, setResendButtonActive] = useState(true)
  const [resetTimer, setTimer] = useState(false)
  const [newMobile, setNewMobile] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isUpdatingProfileDetails, setIsUpdatingProfileDetails] = useState(false)
  const [isUpdatingPhoneNumber, setIsUpdatingPhoneNumber] = useState(false)
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams

  const {
    personalInformation,
    addressProof,
    panCard,
    account,
    getProfileDetails,
    updateProfileDetails,
    getKycRemainingSteps,
    kycRemainingSteps,
  } = store.UserStore
  const { getPasswordStatus, resetData: changePasswordData, passwordStatus } = store.ChangePasswordStore
  const { isOTPDialogOpen, toggleOTPDialog, requestOtp, sendingOTP, otpError, showEmailOTPOption } = store.OtpStore

  const onBackButtonPress = () => {
    goBackRoute ? navigation.navigate(goBackRoute, goBackRouteParams) : navigation.goBack()
  }

  useEffect(() => {
    return () => {
      toggleOTPDialog(screenId, false)
    }
  }, [])
  /* useEffect(() => {
    console.log(isOTPDialogOpen[screenId], sendingOTP, isUpdatingPhoneNumber, showResendButton)
    if (!isOTPDialogOpen[screenId] && !sendingOTP) {
      setIsUpdatingPhoneNumber(false)
      setShowResendButton(true)
    }
    console.log(isUpdatingPhoneNumber)
  }, [sendingOTP]) */

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoadingProfileDetails(true)
        await getPasswordStatus(screenId)
        await getProfileDetails(screenId, ['personal_info', 'address_proof', 'pan_detail', 'account_detail'])
        await getKycRemainingSteps(screenId)
        setIsLoadingProfileDetails(false)
      })()
    })
    return () => {
      task.cancel()
      changePasswordData()
    }
  }, [])

  const updateGender = async (value) => {
    setIsUpdatingProfileDetails(true)
    await updateProfileDetails(screenId, { gender: value })
    setIsUpdatingProfileDetails(false)
  }

  const navigationHandler = () => {
    navigation.navigate('DrawerKycWrapper')
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={'My Info'} onBackButtonPress={onBackButtonPress} />
      {isUpdatingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>) : null}
      {sendingOTP ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>) : null}
      {isLoadingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          {passwordStatus ? <View style={styles.AccountSecurityView}>
            <TouchableOpacity style={styles.RowCenter}
              onPress={() => navigation.navigate('DrawerAccountSecurity', { passwordStatus: passwordStatus })}>
              <CardLockIcon height={18} width={18} />
              <Text style={styles.AccountSecurityText}>ACCOUNT SECURITY</Text>
              {arrow}
            </TouchableOpacity>
          </View> : null}
          <Text style={styles.HeadingText}>Personal Information</Text>
          <CardView style={[styles.Form, styles.FormPadding]}>
            <View style={styles.AvatarWrapper}>
              <TouchableOpacity onPress={() => navigation.navigate('DrawerMyInfoModal', { goBackRoute: null })}>
                <IconAvatar style={styles.AvatarImage} icon={authDetails.avatarImage} />
                <EditAvatarIcon style={styles.AvatarIcon} />
              </TouchableOpacity>
              <Field label={'Name'}
                value={`${personalInformation.firstName && (personalInformation.firstName.toLowerCase() !== 'none' && personalInformation.firstName.toLowerCase() !== 'null') ? personalInformation.firstName : ''} ${personalInformation.lastName && (personalInformation.lastName.toLowerCase() !== 'none' && personalInformation.lastName.toLowerCase() !== 'null') ? personalInformation.lastName : ''}`} />
            </View>
            {passwordStatus ? (
              <Field label={'Password'}
                value={'*********'}
                actionText={'CHANGE'}
                onPress={() => navigation.navigate('DrawerChangePassword')} />
            ) : null}
            <Field label={'Phone Number'}
              value={newMobile !== '' ? newMobile : (personalInformation.mobile ? String(personalInformation.mobile) : '')}
              actionText={isUpdatingPhoneNumber ? (isOTPDialogOpen[screenId] ? 'RESEND OTP' : 'GET OTP') : 'VERIFIED'}
              actionCompleted={!isUpdatingPhoneNumber}
              onPress={(text) => {
                if (isUpdatingPhoneNumber && (isOTPDialogOpen[screenId] ? isResendButtonActive : true)) {
                  if (String(text) !== String(personalInformation.mobile)) {
                    setErrorMsg('')
                    setNewMobile(text)
                    setResendButtonActive(false)
                    const payload = { 'send_to': 'both', 'mobile': text, 'send_for': 'mobile-update' }
                    requestOtp(screenId, payload)
                    setTimer(true)
                    isUpdatingPhoneNumber && toggleOTPDialog(screenId, true)
                    // setIsUpdatingPhoneNumber(false)
                  } else {
                    setErrorMsg(translate('accountApi.mobileErrorMsg'))
                    // setIsUpdatingPhoneNumber(false)
                    // setShowResendButton(true)
                  }
                }
              }}
              // TODO: To be enabled for next release
              // showEditOption={!isOTPDialogOpen[screenId] && !sendingOTP}
              showInputField={isUpdatingPhoneNumber}
              onEdit={() => setIsUpdatingPhoneNumber(true)}
              isDialogOpen={isOTPDialogOpen[screenId]}
              showResendButton={isResendButtonActive}
            />
            {errorMsg !== '' && <Text style={styles.ErrorText}>{errorMsg}</Text>}
            {isOTPDialogOpen[screenId] &&
            <OtpComponent enabled={isOTPDialogOpen[screenId]} showEmailOTPOption={showEmailOTPOption}
              showResendButton={() => {
                setResendButtonActive(true)
                setTimer(false)
              }}
              resetTimer={resetTimer}
              isIncorrectOtp={otpError}
              onOTPSubmit={async (otp, emailOtp) => {
                const resp = await store.UserStore.updateProfileDetails(screenId, {
                  'mobile': newMobile,
                  'otp': otp,
                  'email_otp': emailOtp,
                })
                if (resp !== null) {
                  toggleOTPDialog(screenId, false)
                  setIsUpdatingPhoneNumber(false)
                }
                // setIsDialogOpen(false)
              }} />}
            <Field label={'Email Address'}
              value={personalInformation.email}
              actionCompleted={kycRemainingSteps.kycRemainingStep !== 4}
              actionText={kycRemainingSteps.kycRemainingStep !== 4 ? 'VERIFIED' : (personalInformation.email ? 'VERIFY' : 'ADD EMAIL')}
              onPress={() => { kycRemainingSteps.kycRemainingStep === 4 && navigation.navigate('CashierVerifyAccount') }} />
            {
              !Device.isFree &&
              <Field
                label={'DATE OF BIRTH'}
                value={
                  personalInformation.dateOfBirth
                    ? (personalInformation.dateOfBirth !== '0000-00-00' ? moment(personalInformation.dateOfBirth).format('ll') : '')
                    : ''}
              />
            }
            <Text style={styles.Label}>Gender</Text>
            <View style={styles.GenderButtonContainer}>
              {GENDERS.map(({ name, value, SVG, color }) => {
                const theme = personalInformation.gender === value ? color : colors.palette.grey5C5
                const SVGIcon = personalInformation.gender === value ? SVG.Active : SVG.Inactive
                return (
                  <Button
                    key={value}
                    onPress={updateGender.bind(null, value)}
                    type={'outline'}
                    title={name}
                    icon={<SVGIcon />}
                    buttonStyle={[styles.GenderButton, { borderColor: theme }]}
                    titleStyle={[styles.GenderText, { color: theme }]}
                    disabled={personalInformation.gender === value}
                    disabledStyle={[styles.GenderButton, { borderColor: theme }]}
                    disabledTitleStyle={[styles.GenderText, { color: theme }]}
                  />
                )
              })}
            </View>
          </CardView>
          {
            !Device.isFree && !Device.isSchool &&
            <>
              <Text style={[styles.HeadingText, styles.TopMargin]}>KYC Information</Text>
              <CardView style={[styles.Form, styles.NoHorizontalPadding]}>
                {kycRemainingSteps.kycRemainingStep === 0 ? (
                  <>
                    <View style={styles.BankBlock}>
                      <Field
                        label={'Account'}
                        value={account.accountNumber}
                      />
                      {account.bankName ? <Field label={'Bank'} value={account.bankName} /> : null}
                      <Field label={'IFSC'} value={account.ifscCode} />
                      {/* <Button */}
                      {/*  title={translate('accountApi.changeBankDetails')} */}
                      {/*  type='clear' */}
                      {/*  raised={true} */}
                      {/*  buttonStyle={styles.ChangeBankButton} */}
                      {/*  titleStyle={styles.ButtonText} */}
                      {/*  onPress={() => { */}
                      {/*    navigation.navigate('DrawerKycWrapper', { */}
                      {/*      releaseDocument: BonusReleaseDocType.BANK, */}
                      {/*      aadharDigilockerUrl: '', */}
                      {/*      isEditable: true, */}
                      {/*    }) */}
                      {/*  }} */}
                      {/* /> */}
                    </View>
                    <View style={styles.HorizontalLine} />
                    <View style={styles.AddressBlock}>
                      <Field label={'PAN'} value={panCard.panNumber} />
                      {/* <Field */}
                      {/*  lowSpace={true} */}
                      {/*  label={'Residential Address'} */}
                      {/*  value={`${ */}
                      {/*    addressProof.address.addressFirst && addressProof.address.addressFirst !== 'none' */}
                      {/*      ? addressProof.address.addressFirst */}
                      {/*      : '' */}
                      {/*  } ${ */}
                      {/*    addressProof.address.addressSecond && addressProof.address.addressSecond !== 'none' */}
                      {/*      ? addressProof.address.addressSecond */}
                      {/*      : '' */}
                      {/*  }`} */}
                      {/* /> */}
                      {/* <Field lowSpace={true} label={'Pin Code'} value={addressProof.address.pinCode} /> */}
                      {/* <Field */}
                      {/*  lowSpace={true} */}
                      {/*  label={'City'} */}
                      {/*  value={addressProof.address.city !== 'none' ? addressProof.address.city : ''} */}
                      {/* /> */}
                      <Field lowSpace={true} label={'State'} value={addressProof.address.state} />
                    </View>
                  </>
                ) : (<><View style={styles.VerifyKyc}>
                  <View style={styles.Note}>
                    <Text style={[styles.ContactText, styles.PokerNoteText]}>{translate('accountApi.futurePokerMove')}</Text>
                    <TouchableOpacity onPress={navigationHandler}>
                      <Text style={[styles.ContactText, styles.KnockOffText]}>{translate('accountApi.knockOffKyc')}</Text>
                    </TouchableOpacity></View>
                  <TouchableOpacity style={styles.CompleteNowContainer} onPress={navigationHandler}>
                    <Text style={styles.CompleteNow}>{translate('accountApi.completeKyc')}</Text>
                  </TouchableOpacity>
                </View></>)
                }
              </CardView>
              <Text style={styles.NoteText}>{translate('accountApi.updateProfileNote')}</Text>
              <TouchableOpacity style={styles.Link}
                onPress={() => {
                  navigation.navigate('BrowserView', {
                    uri: config.STATIC_SCREENS.CHAT_WITH_US,
                    title: 'Helpdesk',
                  })
                }}>
                <Text style={styles.ContactText}>{translate('accountApi.customerCareLink')}</Text>
              </TouchableOpacity>
            </>
          }
        </ScrollView>}
    </CustomSafeAreaView>
  )
})
