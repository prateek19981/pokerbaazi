import React, { FunctionComponent, memo, useEffect, useRef, useState } from 'react'
import { InteractionManager, ScrollView, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import {
  CardView,
  IconAvatar,
  CustomSafeAreaView,
  LoadProgress,
  ScreenHeader,
  Button,
  OtpView,
  CustomTouchableOpacity,
  CustomImage,
} from '@components'
import { DATE_FORMAT, Device, formatDate, TRACK_EVENTS, trackCustomEvent } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors, Icon, useTheme } from '@theme'
import { config } from '@config'
import { translate } from '@translate'

import CardLockIcon from './assets/lock.svg'
import ActiveMaleIcon from './assets/active-male-icon.svg'
import ActiveFemaleIcon from './assets/active-female-icon.svg'
import InactiveMaleIcon from './assets/inactive-male-icon.svg'
import InactiveFemaleIcon from './assets/inactive-female-icon.svg'
import InactiveLgbtIcon from './assets/lgbt.svg'
import EditAvatarIcon from './assets/edit-avatar-icon.svg'
import EditIcon from './assets/edit-icon.svg'

import { BonusReleaseDocType } from '../drawer-kyc-stepwise/kyc-constants'
import { makeStyles } from './drawer-my-info.styles'
import { DIALOG_STATE } from '@constants'
import { images } from '../../utils/load-images/images.pokerbaazi'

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
  setUsername?: (username) => void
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

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <View style={[styles.PersonalInfoContainers, lowSpace && styles.AddressSpace]}>
      <View style={styles.FieldLabelContainer}>
        <Text style={styles.Label}>{label}</Text>
        {showEditOption && (
          <CustomTouchableOpacity style={styles.EditButtonContainer} onPress={onEdit}>
            <Text style={styles.LabelEditText}>Edit</Text>
            <EditIcon fill={'#FFFFFF'}/>
          </CustomTouchableOpacity>
        )}
      </View>
      <View style={styles.FieldActionContainer}>
        {!showInputField ? (<Text numberOfLines={1} style={styles.InfoText}>{value}</Text>)
          : (<TextInput numberOfLines={1}
            style={styles.InputText}
            keyboardType={'number-pad'}
            defaultValue={value}
            maxLength={ 10 }
            autoFocus={true}
            value={newMobile}
            onChangeText={onChangeMobile} />)
        }
        {onPress && (
          <CustomTouchableOpacity onPress={() => onPress(newMobile)}>
            <Text style={[styles.VerifyText, isDialogOpen && !showResendButton ? styles.GreyText : actionCompleted && styles.GreenText]}>{actionText}</Text>
          </CustomTouchableOpacity>
        )}
      </View>
    </View>
  )
})

const UsernameField = memo((props: FieldProps) => {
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
    setUsername
  } = props

  const onChangeUsername = useRef((text) => {
    setUsername(text)
  }).current

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <View style={[styles.PersonalInfoContainers, lowSpace && styles.AddressSpace]}>
      <View style={styles.FieldLabelContainer}>
        <Text style={styles.Label}>{label}</Text>
        {showEditOption && (
          <CustomTouchableOpacity style={styles.EditButtonContainer} onPress={onEdit}>
            <Text style={styles.LabelEditText}>Edit</Text>
            <EditIcon fill={'#FFFFFF'} />
          </CustomTouchableOpacity>
        )}
      </View>
      <View style={styles.FieldActionContainer}>
        {!showInputField ? (<Text numberOfLines={1} style={styles.InfoText}>{value}</Text>)
          : (<TextInput numberOfLines={1}
            style={styles.InputText}
            keyboardType={'default'}
            defaultValue={value}
            maxLength={15}
            autoFocus={true}
            value={value}
            onChangeText={onChangeUsername} />)
        }
        {onPress && (
          <CustomTouchableOpacity onPress={() => onPress(value)}>
            <Text style={[styles.VerifyText, isDialogOpen && !showResendButton ? styles.GreyText : actionCompleted && styles.GreenText]}>{actionText}</Text>
          </CustomTouchableOpacity>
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

export const OtpComponent: FunctionComponent<ComponentOtpProps> = memo(props => {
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

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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
        <OtpView isFocused={visible}
          onOTPFilled={otpReceived}
          message={message}
          resetOTP={false}
          isOpen={visible}
          autoFocussed={false} />
        {
          showEmailOTPOption ? (
            <View>
              <View style={styles.OtpPartition} />
              <Text style={styles.OtpText}>{translate('accountApi.enterOtp')}Email</Text>
              <OtpView isFocused={visible}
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

enum USERNAME_CHANGE_STATUS {
  NOT_EDITABLE = 'NOT_EDITABLE',
  EDITABLE= 'EDITABLE',
  VALIDATE = 'VALIDATE',
  SAVE = 'SAVE'
}

export const DrawerMyInfo: React.FunctionComponent<DrawerMyInfoProps> = observer(({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()

  const [isResendButtonActive, setResendButtonActive] = useState(true)
  const [resetTimer, setTimer] = useState(false)
  const [newMobile, setNewMobile] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isUpdatingProfileDetails, setIsUpdatingProfileDetails] = useState(false)
  const [isUpdatingPhoneNumber, setIsUpdatingPhoneNumber] = useState(false)
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams

  const { avatarImage, userNickname, saveUsername } = store.AuthStore
  const { personalInformation, addressProof, panCard, account, kycRemainingSteps, kycInfo, userNameDetails, changeUserNameStatusDetails } = store.UserStore
  const { passwordStatus } = store.ChangePasswordStore
  const { isOTPDialogOpen, sendingOTP, otpError } = store.OtpStore

  const [newUsername, setNewUsername] = useState('')
  const [userNameEditStatus, setUserNameEditStatus] = useState<USERNAME_CHANGE_STATUS>()
  const [isUpdatingUsername, setIsUpdatingUsername] = useState(false)
  const [usernameErrorMsg, setUsernameErrorMsg] = useState('')
  const [usernameAvailableStatus, setUsernameAvailableStatus] = useState(false)

  const onBackButtonPress = () => {
    goBackRoute ? navigation.navigate(goBackRoute, goBackRouteParams) : navigation.goBack()
  }

  useEffect(() => {
    return () => {
      store.OtpStore.toggleOTPDialog(screenId, false)
    }
  }, [])

  useEffect(() => {
    if (userNickname) {
      setNewUsername(userNickname)
    }
  }, [userNickname])

  useEffect(() => {
    setUserNameEditStatus(!userNameDetails?.isChanged && userNameDetails?.sessionCount !== null ? USERNAME_CHANGE_STATUS.EDITABLE : USERNAME_CHANGE_STATUS.NOT_EDITABLE)
  }, [userNameDetails])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoadingProfileDetails(true)
        await store.ChangePasswordStore.getPasswordStatus()
        await store.UserStore.getProfileDetails(screenId, ['personal_info', 'address_proof', 'pan_detail', 'account_detail'])
        await store.UserStore.getKycRemainingSteps(screenId)
        setIsLoadingProfileDetails(false)
      })()
    })
    return () => {
      task.cancel()
      store.ChangePasswordStore.resetData()
    }
  }, [])

  const updateGender = async (value) => {
    setIsUpdatingProfileDetails(true)
    await store.UserStore.updateProfileDetails(screenId, { gender: value })
    setIsUpdatingProfileDetails(false)
  }

  const navigationHandler = () => {
    navigation.navigate('DrawerKycWrapper')
  }

  const handleUpdateUsername = () => {
    setIsUpdatingUsername(false)
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.REQUESTED,
      message: translate('userProfile.updateUsername') + ` "${newUsername}"`,
      note: null,
      buttons: [
        {
          actionText: 'CANCEL',
          action: () => {},
          style: { button: styles.CancelButton, text: styles.CancelButtonText }
        },
        {
          actionText: 'CONFIRM',
          action: async () => {
            setIsLoadingProfileDetails(true)
            await store.UserStore.updateProfileDetails(screenId, {
              username: newUsername
            })
            saveUsername(newUsername)
            changeUserNameStatusDetails()
            setIsLoadingProfileDetails(false)
            setUsernameAvailableStatus(false)
            setUsernameErrorMsg('')
            setUserNameEditStatus(USERNAME_CHANGE_STATUS.NOT_EDITABLE)
          },
        },
      ]
    }, {
      translate: false
    })
  }

  const isUsernameValidated = async (username: string) => {
    if (username && username !== userNickname) {
      const resp = await store.UserStore.isUsernameAvailable({ username: username })
      if (resp?.error) {
        setUsernameErrorMsg(resp?.error)
        setUsernameAvailableStatus(false)
        return false
      }
      setUsernameErrorMsg('')
      setUsernameAvailableStatus(true)
      return true
    }
    setUsernameErrorMsg('Username should be different from current one')
    return false
  }

  const handleUsernameChange = async (editedUserName) => {
    await setNewUsername(editedUserName)
    const status = userNameEditStatus
    if (!userNameDetails?.isChanged && userNameDetails?.sessionCount !== null) {
      switch (status) {
        case USERNAME_CHANGE_STATUS.NOT_EDITABLE:
          setUserNameEditStatus(USERNAME_CHANGE_STATUS.EDITABLE)
          break
        case USERNAME_CHANGE_STATUS.EDITABLE:
          setIsUpdatingUsername(true)
          setUserNameEditStatus(USERNAME_CHANGE_STATUS.VALIDATE)
          break
        case USERNAME_CHANGE_STATUS.VALIDATE:
          setIsUpdatingUsername(false)
          if (await isUsernameValidated(editedUserName)) {
            setUsernameErrorMsg('')
            setUserNameEditStatus(USERNAME_CHANGE_STATUS.SAVE)
          }
          break
        case USERNAME_CHANGE_STATUS.SAVE:
          handleUpdateUsername()
          break
      }
    }
  }

  const getUsernameActionText = () => {
    const status = userNameEditStatus
    let actionText = ''
    switch (status) {
      case USERNAME_CHANGE_STATUS.EDITABLE : actionText = 'CHANGE'
        break
      case USERNAME_CHANGE_STATUS.VALIDATE: actionText = 'CHECK'
        break
      case USERNAME_CHANGE_STATUS.SAVE: actionText = 'SAVE'
        break
    }
    return actionText
  }

  const handleOnEditClick = async() => {
    setUsernameErrorMsg('')
    setUsernameAvailableStatus(false)
    await setUserNameEditStatus(USERNAME_CHANGE_STATUS.VALIDATE)
    setIsUpdatingUsername(true)
  }

  const handleUsernameReset = () => {
    setNewUsername(userNickname)
    setIsUpdatingUsername(false)
    setUserNameEditStatus(USERNAME_CHANGE_STATUS.EDITABLE)
    setUsernameErrorMsg('')
    setUsernameAvailableStatus(false)
  }

  const isUpdateUsernameConditionValid = () => {
    return !userNameDetails?.isChanged && userNameDetails?.sessionCount > 0 && userNameDetails?.sessionCount <= 3
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={'My Info'} onBackButtonPress={onBackButtonPress} />
      {isUpdatingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>) : null}
      {sendingOTP ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>) : null}
      {isLoadingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <TouchableWithoutFeedback onPress={handleUsernameReset} style={styles.ContentContainer} >
            <View style={styles.ContentContainer}>
              {passwordStatus ? <View style={styles.AccountSecurityView}>
                <CustomTouchableOpacity style={styles.RowCenter}
                  onPress={() => navigation.navigate('DrawerAccountSecurity', { passwordStatus })}>
                  <CardLockIcon height={18} width={18} />
                  <Text style={styles.AccountSecurityText}>ACCOUNT SECURITY</Text>
                  {arrow}
                </CustomTouchableOpacity>
              </View> : null}
              <Text style={styles.HeadingText}>Personal Information</Text>
              <CardView style={[styles.Form, styles.FormPadding, Device.isSchool && styles.FormMargin]}>
                <View style={styles.AvatarWrapper}>
                  <CustomTouchableOpacity onPress={() => navigation.navigate('DrawerMyInfoModal', { goBackRoute: null })}>
                    <IconAvatar style={styles.AvatarImage} icon={avatarImage} />
                    <EditAvatarIcon style={styles.AvatarIcon} />
                  </CustomTouchableOpacity>
                  <Field label={'Name'}
                    value={`${personalInformation.firstName && (personalInformation.firstName.toLowerCase() !== 'none' && personalInformation.firstName.toLowerCase() !== 'null') ? personalInformation.firstName : ''} ${personalInformation.lastName && (personalInformation.lastName.toLowerCase() !== 'none' && personalInformation.lastName.toLowerCase() !== 'null') ? personalInformation.lastName : ''}`} />
                </View>
                <UsernameField label={'User Name'}
                  value={newUsername}
                  actionText={ !userNameDetails?.isChanged && userNameDetails?.sessionCount > 0 && userNameDetails?.sessionCount <= 3 ? getUsernameActionText() : ''}
                  onPress={ (text) => {
                    handleUsernameChange(text)
                  }}
                  showEditOption={userNameEditStatus !== USERNAME_CHANGE_STATUS.EDITABLE && !userNameDetails?.isChanged && userNameDetails?.sessionCount <= 3}
                  showInputField={isUpdatingUsername}
                  onEdit={handleOnEditClick}
                  setUsername={setNewUsername}
                />
                {usernameErrorMsg !== '' && <Text style={styles.ErrorText}>{usernameErrorMsg}</Text>}
                {usernameAvailableStatus && <Text style={[styles.ErrorText, styles.GreenText]}>{`Username Available!`}</Text>}
                {!usernameAvailableStatus && usernameErrorMsg === '' && newUsername === userNickname && isUpdateUsernameConditionValid()  ?
                  <View style={styles.AlertContainer}>
                    <CustomImage source={images['image_info']} style={styles.AlertImage} />
                    <Text style={styles.AlerText}>
                      You can only change your username once.
                    </Text>
                  </View> : null
                }
                {!usernameAvailableStatus && usernameErrorMsg === '' && newUsername !== userNickname && isUpdateUsernameConditionValid() ?
                  <View style={styles.AlertContainer}>
                    <CustomImage source={images['image_info']} style={styles.AlertImage} />
                    <Text style={styles.AlerText}>
                      Should be 5-15 characters long and special character not allowed.
                    </Text>
                  </View> : null
                }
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
                        store.OtpStore.requestOtp(screenId, payload)
                        setTimer(true)
                        isUpdatingPhoneNumber && store.OtpStore.toggleOTPDialog(screenId, true)
                        // setIsUpdatingPhoneNumber(false)
                      } else {
                        setErrorMsg(translate('accountApi.mobileErrorMsg'))
                        // setIsUpdatingPhoneNumber(false)
                        // setShowResendButton(true)
                      }
                    }
                  }}
                  showEditOption={!isOTPDialogOpen[screenId] && !sendingOTP}
                  showInputField={isUpdatingPhoneNumber}
                  onEdit={() => setIsUpdatingPhoneNumber(true)}
                  isDialogOpen={isOTPDialogOpen[screenId]}
                  showResendButton={isResendButtonActive}
                />
                {errorMsg !== '' && <Text style={styles.ErrorText}>{errorMsg}</Text>}
                {isOTPDialogOpen[screenId] &&
                  <OtpComponent enabled={isOTPDialogOpen[screenId]} showEmailOTPOption={store.OtpStore.showEmailOTPOption}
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
                        store.OtpStore.toggleOTPDialog(screenId, false)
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
                  Device.isFull &&
                  <Field
                    label={'DATE OF BIRTH'}
                    value={
                      personalInformation.dateOfBirth
                        ? (personalInformation.dateOfBirth !== '0000-00-00' ? formatDate(personalInformation.dateOfBirth, DATE_FORMAT.L_L) : '')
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
                Device.isFull &&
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
                          {kycInfo.BANK.bankUpdateStatus !== 'success' && kycInfo.BANK.bankUpdateStatus !== 'not_started'
                            ? <Text style={styles.BankDetailUpdateComment}>Note: {translate('accountApi.unableToFetchGovtDetails') != null
                              ? translate('accountApi.unableToFetchGovtDetails') : kycInfo.BANK.bankUpdateComment}</Text>
                            : null}
                          {kycInfo.BANK.bankUpdateStatus !== 'pending' ? <Button
                            title={translate('accountApi.changeBankDetails')}
                            type='clear'
                            raised={true}
                            buttonStyle={styles.ChangeBankButton}
                            titleStyle={styles.ButtonText}
                            onPress={() => {
                              navigation.navigate('DrawerKycWrapper', {
                                releaseDocument: BonusReleaseDocType.BANK,
                                aadharDigilockerUrl: '',
                                isEditable: true,
                              })
                            }}
                          /> : null}
                        </View>
                        <View style={styles.HorizontalLine} />
                        <View style={styles.AddressBlock}>
                          <Field label={'PAN'} value={panCard.panNumber} />
                          <Field lowSpace={true} label={'State'} value={addressProof.address.state} />
                        </View>
                      </>
                    ) : (<><View style={styles.VerifyKyc}>
                      <View style={styles.Note}>
                        <Text style={[styles.ContactText, styles.PokerNoteText]}>{translate('accountApi.futurePokerMove')}</Text>
                        <CustomTouchableOpacity onPress={navigationHandler}>
                          <Text style={[styles.ContactText, styles.KnockOffText]}>{translate('accountApi.knockOffKyc')}</Text>
                        </CustomTouchableOpacity></View>
                      <CustomTouchableOpacity style={styles.CompleteNowContainer} onPress={navigationHandler}>
                        <Text style={styles.CompleteNow}>{translate('accountApi.completeKyc')}</Text>
                      </CustomTouchableOpacity>
                    </View></>)
                    }
                  </CardView>
                  <Text style={styles.NoteText}>{translate('accountApi.updateProfileNote').replace('__SUPPORT_MAIL__', config.SUPPORT_CONFIG.EMAIL_ID)}</Text>
                  <CustomTouchableOpacity style={styles.Link}
                    onPress={() => {
                      const { getProfileQueryString } = store.UserStore
                      const queryString = getProfileQueryString()
                      navigation.navigate('BrowserView', {
                        uri: `${config.CHAT_WITH_US}?${queryString}`,
                        title: 'Helpdesk',
                        showHeader: false,
                      })
                    }}>
                    <Text style={styles.ContactText}>{translate('accountApi.customerCareLink')}</Text>
                  </CustomTouchableOpacity>
                </>
              }
            </View>
          </TouchableWithoutFeedback>
        </ScrollView>}
    </CustomSafeAreaView>
  )
})
