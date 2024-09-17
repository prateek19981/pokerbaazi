import React, { FunctionComponent, memo, useEffect, useRef, useState } from 'react'
import { ScrollView, TextStyle, TouchableWithoutFeedback, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import {
  Button,
  CardView,
  CustomImage,
  CustomSafeAreaView,
  CustomTouchableOpacity,
  IconAvatar,
  LoadProgress,
  OtpView,
  ScreenHeader,
  HowToPlayTile,
  CustomText,
  CustomTextInput,
  Icon,
  CustomView
} from '@components'

import { DATE_FORMAT, deeplinkNavigate, Device, formatDate, REDIRECTION_TYPE, validate } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors, useTheme } from '@theme'
import { config } from '@config'
import { translate } from '@translate'
import { DIALOG_STATE } from '@constants'

import CardLockIcon from './assets/lock.svg'
import EditAvatarIcon from './assets/edit-avatar-icon.svg'
import EditIcon from './assets/edit-icon.svg'
import { ReKycNudge } from './component/re-kyc-nudge/re-kyc-nudge'
import { makeStyles } from './drawer-my-info.styles'
import { getImage } from '@assets'

const GENDERS = [
  {
    name: 'MALE',
    value: 'male',
    iconName: 'male-icon',
    activeColor: colors.palette.blue6F3
  },
  {
    name: 'FEMALE',
    value: 'female',
    iconName: 'female-icon',
    activeColor: colors.palette.redD5
  },
  {
    name: 'OTHER',
    value: 'other',
    iconName: 'lgbt-icon',
    activeColor: colors.palette.yellowA1D
  }
]

const usernameConstraints = {
  username: {
    presence: true,
    length: {
      minimum: 5,
      maximum: 15,
      message: translate('userProfile.usernameError')
    },
    format: {
      pattern: '^[a-zA-Z0-9]*[a-zA-Z][a-zA-Z0-9]*$',
      message: translate('userProfile.usernameError')
    }
  }
}

const screenId = 'MyProfile'
const arrow = <Icon size={16} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

interface FieldProps {
  label: string
  value: string
  onPress?: (text: string) => void
  actionText?: string
  actionCompleted?: boolean
  lowSpace?: boolean
  showEditOption?: boolean
  onEdit?: () => void
  isDialogOpen?: boolean
  showInputField?: boolean
  showResendButton?: boolean
  isEditable?: boolean
  onUserNameChange?: (username: string) => void
  actionTextStyle?: TextStyle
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
    showResendButton = false
  } = props

  const [newMobile, setNewMobile] = useState(value)
  const onChangeMobile = useRef((mobile: string) => {
    if (/^\d*$/.test(mobile)) {
      setNewMobile(mobile)
    }
  }).current

  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <View style={[styles.PersonalInfoContainers, lowSpace && styles.AddressSpace]}>
      <View style={styles.FieldLabelContainer}>
        <CustomText style={styles.Label}>{label}</CustomText>
        {showEditOption && (
          <CustomTouchableOpacity style={styles.EditButtonContainer} onPress={onEdit}>
            <CustomText style={styles.LabelEditText}>Edit</CustomText>
            <EditIcon fill={'#FFFFFF'} />
          </CustomTouchableOpacity>
        )}
      </View>
      <View style={styles.FieldActionContainer}>
        {!showInputField
          ? (
            <CustomText numberOfLines={1} style={styles.InfoText}>
              {value}
            </CustomText>
          )
          : (
            <CustomTextInput
              numberOfLines={1}
              style={styles.InputText}
              keyboardType={'number-pad'}
              defaultValue={value}
              maxLength={10}
              autoFocus={true}
              value={newMobile}
              onChangeText={onChangeMobile}
            />
          )}
        {onPress && (
          <CustomTouchableOpacity onPress={() => onPress(newMobile)}>
            <CustomText
              style={[styles.VerifyText, isDialogOpen && !showResendButton ? styles.GreyText : actionCompleted && styles.GreenText]}
            >
              {actionText}
            </CustomText>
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
    isEditable,
    onEdit,
    isDialogOpen = false,
    showInputField = false,
    showResendButton = false,
    actionTextStyle = {},
    onUserNameChange
  } = props

  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={[styles.PersonalInfoContainers, lowSpace && styles.AddressSpace]}>
      <View style={styles.FieldLabelContainer}>
        <CustomText style={styles.Label}>{label}</CustomText>
        {isEditable && showEditOption && (
          <CustomTouchableOpacity style={styles.EditButtonContainer} onPress={onEdit}>
            <CustomText style={styles.LabelEditText}>Edit</CustomText>
            <EditIcon fill={'#FFFFFF'} />
          </CustomTouchableOpacity>
        )}
      </View>
      <View style={styles.FieldActionContainer}>
        {!showInputField
          ? (
            <CustomText numberOfLines={1} style={styles.InfoText}>
              {value}
            </CustomText>
          )
          : (
            <CustomTextInput
              numberOfLines={1}
              style={styles.InputText}
              keyboardType={'default'}
              defaultValue={value}
              maxLength={15}
              autoFocus={true}
              value={value}
              onChangeText={onUserNameChange}
            />
          )}
        {onPress
          ? (
            <CustomTouchableOpacity onPress={() => onPress(value)}>
              <CustomText
                style={[
                  styles.VerifyText,
                  isDialogOpen && !showResendButton ? styles.GreyText : actionCompleted && styles.GreenText,
                  actionTextStyle
                ]}
              >
                {actionText}
              </CustomText>
            </CustomTouchableOpacity>
          )
          : null}
      </View>
    </View>
  )
})

export interface ComponentOtpProps {
  enabled: boolean
  onOTPSubmit: (value: string, value2: string) => void
  isIncorrectOtp?: boolean
  isLoading?: boolean
  resetTimer?: boolean
  showEmailOTPOption?: boolean
  showResendButton?: () => void
}

export const OtpComponent: FunctionComponent<ComponentOtpProps> = observer(props => {
  const {
    enabled,
    onOTPSubmit,
    isIncorrectOtp,
    isLoading = false,
    resetTimer = false,
    showEmailOTPOption = false,
    showResendButton
  } = props

  const store = useStores()
  const [timerValue, setTimerValue] = useState(25)
  const [visible, setVisible] = useState(enabled)
  const [otp, setOTP] = useState('')
  const [emailOtp, setEmailOTP] = useState('')
  const [message, setMessage] = useState('')

  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const savedTimeOnAppMinimize = useRef(0)
  const timerIntervalRef = useRef<number | null>(null) // Use useRef to store timerInterval

  useEffect(() => {
    if (resetTimer) setTimerValue(25)
  }, [resetTimer])

  useEffect(() => {
    if (store.isAppMinimized) {
      savedTimeOnAppMinimize.current = Date.now()
      if (timerIntervalRef.current !== null) {
        clearInterval(timerIntervalRef.current)
      }
    } else {
      if (savedTimeOnAppMinimize.current) {
        const elapsedTime = Date.now() - savedTimeOnAppMinimize.current
        const updatedTimerValue = Math.max(0, timerValue - Math.floor(elapsedTime / 1000))
        setTimerValue(updatedTimerValue) // Updating timerValue with remaining time
        savedTimeOnAppMinimize.current = 0 // Reset the value
      }
    }
  }, [store.isAppMinimized, timerValue])

  useEffect(() => {
    if (timerValue > 0 && !store.isAppMinimized && visible) {
      timerIntervalRef.current = setInterval(() => {
        setTimerValue(prevState => Math.max(prevState - 1, 0))
      }, 1000) as unknown as number
    } else {
      console.log('timerValue', timerValue)
      if (timerValue <= 0) { showResendButton?.() }
      if (timerIntervalRef.current !== null) {
        clearInterval(timerIntervalRef.current)
      }
    }

    return (): void => {
      if (timerIntervalRef.current !== null) {
        clearInterval(timerIntervalRef.current)
      }
    }
  }, [timerValue, store.isAppMinimized, showResendButton, visible])

  useEffect(() => {
    if (enabled) {
      setOTP('')
      setEmailOTP('')
    }
    setVisible(enabled)
  }, [enabled])

  useEffect(() => {
    if (isIncorrectOtp) {
      setMessage('Incorrect OTP!')
    }
  }, [isIncorrectOtp])

  const onSubmit = (): void => {
    if (otp.length !== 6 || (showEmailOTPOption && emailOtp.length !== 6)) {
      setMessage('Please enter correct otp value')
      return
    }
    onOTPSubmit(otp, emailOtp)
    setMessage('')
  }

  const otpReceived = (value: string): void => {
    setOTP(value)
    setMessage('')
  }

  const emailOtpReceived = (value: string): void => {
    setEmailOTP(value)
    setMessage('')
  }

  return (
    <View>
      <View style={styles.OTPTextContainer}>
        {timerValue > 0
          ? (
            <View style={styles.TimerContainer}>
              <CustomText style={styles.OtpText}>
                {translate('accountApi.otpTimerMsg')}
                <CustomText style={styles.TimerText}> {timerValue}s</CustomText>
              </CustomText>
            </View>
          )
          : null}
      </View>
      <View style={styles.OTPContainer}>
        <CustomText style={styles.OtpText}>{translate('accountApi.enterOtp')}Mobile</CustomText>
        <OtpView isFocused={visible} onOTPFilled={otpReceived} message={message} isOpen={visible} autoFocussed={false} />
        {showEmailOTPOption
          ? (
            <View>
              <View style={styles.OtpPartition} />
              <CustomText style={styles.OtpText}>{translate('accountApi.enterOtp')}Email</CustomText>
              <OtpView
                isFocused={visible}
                onOTPFilled={emailOtpReceived}
                message={message}
                isOpen={visible}
                autoFocussed={false}
                isEmailOtp={true}
              />
            </View>
          )
          : null}
      </View>
      <View style={styles.ContainerSubmitButton}>
        <Button
          title="Verify OTP"
          type="solid"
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
  route?: {
    params: {
      goBackRoute: string
      goBackRouteParams: never
    }
  }
}

enum USERNAME_CHANGE_STATUS {
  NOT_EDITABLE = 'NOT_EDITABLE',
  EDITABLE = 'EDITABLE',
  VALIDATE = 'VALIDATE',
  SAVE = 'SAVE'
}

export const DrawerMyInfo: React.FunctionComponent<DrawerMyInfoProps> = observer(({ route }) => {
  const { isDark } = useTheme()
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
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams

  const { avatarImage, userNickname, avatarExternalImage, activeAvatar } = store.AuthStore
  const { isKycDone, personalInformation, isUsernameChangeAllowed, reKycStatus } = store.UserStore
  const { passwordStatus } = store.ChangePasswordStore
  const { isOTPDialogOpen, sendingOTP, otpError } = store.OtpStore

  const [newUsername, setNewUsername] = useState('')
  const [userNameEditStatus, setUserNameEditStatus] = useState<USERNAME_CHANGE_STATUS>()
  const [isUpdatingUsername, setIsUpdatingUsername] = useState(false)
  const [usernameErrorMsg, setUsernameErrorMsg] = useState('')
  const [usernameAvailableStatus, setUsernameAvailableStatus] = useState(false)

  const onBackButtonPress = (): void => {
    goBackRoute ? navigation.navigate(goBackRoute, goBackRouteParams) : navigation.goBack()
  }

  useEffect(() => (): void => {
    store.OtpStore.toggleOTPDialog(screenId, false)
  }, [store.OtpStore])

  useEffect(() => {
    if (userNickname) {
      setNewUsername(userNickname)
    }
  }, [userNickname])

  useEffect(() => {
    setUserNameEditStatus(isUsernameChangeAllowed ? USERNAME_CHANGE_STATUS.EDITABLE : USERNAME_CHANGE_STATUS.NOT_EDITABLE)
  }, [isUsernameChangeAllowed])

  useEffect(() => {
    ;(async (): Promise<void> => {
      setIsLoadingProfileDetails(true)
      await store.ChangePasswordStore.getPasswordStatus()
      await store.UserStore.getProfileDetails(screenId, ['personal_info'])
      setIsLoadingProfileDetails(false)
    })()
    return (): void => {
      store.ChangePasswordStore.resetData()
    }
  }, [store.ChangePasswordStore, store.UserStore])

  const updateGender = async (value: string): Promise<void> => {
    setIsUpdatingProfileDetails(true)
    await store.UserStore.updateProfileDetails({ gender: value })
    setIsUpdatingProfileDetails(false)
  }

  const navigationHandler = (isOpenedFromMyInfoAfterKYC = false, isOpenedFromMyInfo = true): void => {
    navigation.navigate('DrawerKycWrapper', { isOpenedFromMyInfoAfterKYC, isOpenedFromMyInfo })
  }

  const handleUpdateUsername = (): void => {
    setIsUpdatingUsername(false)
    store.ToasterStore.showDialog(
      {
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
              await store.UserStore.updateProfileDetails({ username: newUsername })
              store.AuthStore.saveUsername(newUsername)
              store.UserStore.changeUserNameStatusDetails()
              setIsLoadingProfileDetails(false)
              setUsernameAvailableStatus(false)
              setUsernameErrorMsg('')
              setUserNameEditStatus(USERNAME_CHANGE_STATUS.NOT_EDITABLE)
            }
          }
        ]
      },
      {
        translate: false
      }
    )
  }

  const isUsernameValidated = async (username: string): Promise<boolean> => {
    if (username !== userNickname) {
      const resp = await store.UserStore.isUsernameAvailable(username)
      if (resp?.error) {
        setUsernameErrorMsg(resp?.error)
        setUsernameAvailableStatus(false)
        return false
      } else {
        setUsernameErrorMsg('')
        setUsernameAvailableStatus(true)
        return true
      }
    } else {
      setUsernameErrorMsg('Username should be different from current one')
      return false
    }
  }

  const handleUsernameChange = async (editedUserName: string): Promise<void> => {
    setNewUsername(editedUserName)
    if (isUsernameChangeAllowed && !usernameErrorMsg) {
      switch (userNameEditStatus) {
        case USERNAME_CHANGE_STATUS.NOT_EDITABLE:
          setUserNameEditStatus(USERNAME_CHANGE_STATUS.EDITABLE)
          break
        case USERNAME_CHANGE_STATUS.EDITABLE:
          setIsUpdatingUsername(true)
          setUserNameEditStatus(USERNAME_CHANGE_STATUS.VALIDATE)
          break
        case USERNAME_CHANGE_STATUS.VALIDATE:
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

  const getUsernameActionText = (): string => {
    const status = userNameEditStatus
    let actionText = ''
    switch (status) {
      case USERNAME_CHANGE_STATUS.EDITABLE:
        actionText = 'CHANGE'
        break
      case USERNAME_CHANGE_STATUS.VALIDATE:
        actionText = 'CHECK'
        break
      case USERNAME_CHANGE_STATUS.SAVE:
        actionText = 'SAVE'
        break
    }
    return actionText
  }

  const handleOnEditClick = (): void => {
    setUsernameErrorMsg('')
    setUsernameAvailableStatus(false)
    setUserNameEditStatus(USERNAME_CHANGE_STATUS.VALIDATE)
    setIsUpdatingUsername(true)
  }

  const handleUsernameReset = (): void => {
    setNewUsername(userNickname)
    setIsUpdatingUsername(false)
    setUserNameEditStatus(USERNAME_CHANGE_STATUS.EDITABLE)
    setUsernameErrorMsg('')
    setUsernameAvailableStatus(false)
  }

  const onUserNameChange = (username: string): void => {
    setNewUsername(username)
    const errors = validate(usernameConstraints, { username })
    setUsernameErrorMsg(errors?.username ? errors.username[0] as never : '')
    setUsernameAvailableStatus(false)
    setUserNameEditStatus(USERNAME_CHANGE_STATUS.VALIDATE)
    setIsUpdatingUsername(true)
  }

  const isEmailVerified = !!personalInformation.emailVerified

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={'My Info'} onBackButtonPress={onBackButtonPress} />

      {isUpdatingProfileDetails ? <LoadProgress visible={true} containerStyle={styles.Loader} /> : null}
      {sendingOTP ? <LoadProgress visible={true} containerStyle={styles.Loader} /> : null}
      {isLoadingProfileDetails
        ? (
          <LoadProgress visible={true} containerStyle={styles.Loader} />
        )
        : (
          <ScrollView style={styles.FlexGrowContainer} keyboardShouldPersistTaps={'handled'}>
            <>
              <TouchableWithoutFeedback onPress={handleUsernameReset} style={styles.ContentContainer}>
                <View style={styles.ContentContainer}>
                  {passwordStatus
                    ? (
                      <View style={styles.AccountSecurityView}>
                        <CustomTouchableOpacity
                          style={styles.RowCenter}
                          onPress={() => navigation.navigate('DrawerAccountSecurity', { passwordStatus })}
                        >
                          <CardLockIcon height={18} width={18} />
                          <CustomText style={styles.AccountSecurityText}>ACCOUNT SECURITY</CustomText>
                          {arrow}
                        </CustomTouchableOpacity>
                      </View>
                    )
                    : null}
                  <CustomText style={styles.HeadingText}>Personal Information</CustomText>
                  <CardView style={[styles.Form, styles.FormPadding, Device.isSchool && styles.FormMargin]}>
                    <View style={styles.AvatarWrapper}>
                      <CustomTouchableOpacity onPress={() => navigation.navigate('DrawerUpdateUserAvatar', { goBackRoute: null })}>
                        <IconAvatar
                          style={styles.AvatarImage}
                          icon={avatarImage}
                          activeAvatar={activeAvatar}
                          avatarExternalImage={avatarExternalImage}
                        />
                        <EditAvatarIcon style={styles.AvatarIcon} />
                      </CustomTouchableOpacity>
                      <Field
                        label={'Name'}
                        value={`${personalInformation.firstName && personalInformation.firstName.toLowerCase() !== 'none' && personalInformation.firstName.toLowerCase() !== 'null' ? personalInformation.firstName : ''} ${personalInformation.lastName && personalInformation.lastName.toLowerCase() !== 'none' && personalInformation.lastName.toLowerCase() !== 'null' ? personalInformation.lastName : ''}`}
                      />
                    </View>
                    <UsernameField
                      label={'User Name'}
                      value={newUsername}
                      actionText={isUsernameChangeAllowed ? getUsernameActionText() : ''}
                      actionTextStyle={usernameErrorMsg ? styles.GreyText : {}}
                      onPress={handleUsernameChange}
                      showEditOption={userNameEditStatus === USERNAME_CHANGE_STATUS.EDITABLE}
                      showInputField={isUsernameChangeAllowed && isUpdatingUsername}
                      onEdit={handleOnEditClick}
                      onUserNameChange={onUserNameChange}
                      isEditable={isUsernameChangeAllowed}
                    />

                    {usernameErrorMsg !== '' && <CustomText style={styles.ErrorText}>{usernameErrorMsg}</CustomText>}

                    {usernameAvailableStatus && <CustomText style={[styles.ErrorText, styles.GreenText]}>{'Username Available!'}</CustomText>}

                    {!usernameAvailableStatus && !usernameErrorMsg && isUsernameChangeAllowed
                      ? (
                        <View style={styles.AlertContainer}>
                          <CustomImage source={getImage('image_info')} style={styles.AlertImage} />
                          <CustomText style={styles.AlertText}>
                            {newUsername === userNickname
                              ? 'You can only change your username once'
                              : 'Should be 5-15 characters long and special character not allowed'}
                          </CustomText>
                        </View>
                      )
                      : null}

                    {passwordStatus
                      ? (
                        <Field
                          label={'Password'}
                          value={'*********'}
                          actionText={'CHANGE'}
                          onPress={() => navigation.navigate('DrawerChangePassword')}
                        />
                      )
                      : null}

                    <Field
                      label={'Phone Number'}
                      value={newMobile !== '' ? newMobile : personalInformation.mobile ? String(personalInformation.mobile) : ''}
                      actionText={isUpdatingPhoneNumber ? (isOTPDialogOpen[screenId] ? 'RESEND OTP' : 'GET OTP') : 'VERIFIED'}
                      actionCompleted={!isUpdatingPhoneNumber}
                      onPress={(text) => {
                        if (isUpdatingPhoneNumber && (isOTPDialogOpen[screenId] ? isResendButtonActive : true)) {
                          if (String(text) !== String(personalInformation.mobile)) {
                            setErrorMsg('')
                            setNewMobile(text)
                            setResendButtonActive(false)
                            const payload = { send_to: 'both', mobile: text, send_for: 'mobile-update' }
                            store.OtpStore.requestOtp(screenId, payload)
                            setTimer(true)
                            isUpdatingPhoneNumber && store.OtpStore.toggleOTPDialog(screenId, true)
                          } else {
                            setErrorMsg(translate('accountApi.mobileErrorMsg'))
                          }
                        }
                      }}
                      showEditOption={!isUpdatingPhoneNumber}
                      showInputField={isUpdatingPhoneNumber}
                      onEdit={() => setIsUpdatingPhoneNumber(true)}
                      isDialogOpen={isOTPDialogOpen[screenId]}
                      showResendButton={isResendButtonActive}
                    />
                    {errorMsg !== '' && <CustomText style={styles.ErrorText}>{errorMsg}</CustomText>}
                    {isOTPDialogOpen[screenId] && (
                      <OtpComponent
                        enabled={isOTPDialogOpen[screenId]}
                        showEmailOTPOption={store.OtpStore.showEmailOTPOption}
                        showResendButton={() => {
                          setResendButtonActive(true)
                          setTimer(false)
                        }}
                        resetTimer={resetTimer}
                        isIncorrectOtp={otpError}
                        onOTPSubmit={async (otp, emailOtp) => {
                          const resp = await store.UserStore.updateProfileDetails({
                            mobile: newMobile,
                            otp,
                            ...(isEmailVerified && { email_otp: emailOtp })
                          })
                          if (resp !== null) {
                            store.OtpStore.toggleOTPDialog(screenId, false)
                            setIsUpdatingPhoneNumber(false)
                          }
                        }}
                      />
                    )}
                    {!Device.isFree
                      ? (
                        <Field
                          label={'Email Address'}
                          value={personalInformation.email}
                          actionCompleted={isEmailVerified}
                          actionText={isEmailVerified ? 'VERIFIED' : 'COMPLETE KYC'}
                          onPress={() => {
                            !isEmailVerified && navigation.navigate('DrawerKycWrapper')
                          }}
                        />
                      )
                      : null}
                    {Device.isFull && (
                      <Field
                        label={'DATE OF BIRTH'}
                        value={
                          personalInformation.dateOfBirth
                            ? personalInformation.dateOfBirth !== '0000-00-00'
                              ? formatDate(personalInformation.dateOfBirth, DATE_FORMAT.L_L)
                              : ''
                            : ''
                        }
                      />
                    )}
                    <CustomText style={styles.Label}>Gender</CustomText>
                    <View style={styles.GenderButtonContainer}>
                      {GENDERS.map(({ name, value, iconName, activeColor }) => {
                        const theme = personalInformation.gender === value ? activeColor : colors.palette.grey5C5
                        const iconColor = personalInformation.gender === value ? activeColor : colors.palette.grey5C5
                        return (
                          <Button
                            key={value}
                            onPress={updateGender.bind(null, value)}
                            type={'outline'}
                            title={name}
                            icon={<Icon name={iconName} color={iconColor} size={18} style={styles.GenderIcon} />}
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
                </View>
              </TouchableWithoutFeedback>
              <View style={styles.FlexGrowContainer}>
                {Device.isFull
                  ? (
                    <>
                      <CustomText style={[styles.HeadingText, styles.TopMargin]}>KYC Information</CustomText>
                      {reKycStatus
                        ? (
                          <ReKycNudge navigation={() => navigationHandler(true)} reKycStatus = {reKycStatus}/>
                        )
                        : (
                          <CardView style={[styles.Form, styles.NoHorizontalPadding]}>
                            {isKycDone
                              ? (
                                <CustomTouchableOpacity style={styles.VerifiedKycStyle} activeOpacity={0.9} onPress={() => navigationHandler(true)}>
                                  <CustomView style={styles.Row}>
                                    <CustomImage source={getImage('image_kyc_circle_tick')} style={styles.TickStyle} />
                                    <CustomText style={[styles.ContactText, styles.PokerNoteText]}>
                                      Your PokerBaazi account is KYC-verified
                                    </CustomText>
                                  </CustomView>
                                  <CustomText style={styles.CompleteNow}>View KYC Details</CustomText>
                                </CustomTouchableOpacity>
                              )
                              : (
                                <>
                                  <CustomTouchableOpacity style={styles.VerifyKyc} activeOpacity={0.9} onPress={() => navigationHandler()}>
                                    <View style={styles.Note}>
                                      <CustomText style={[styles.ContactText, styles.PokerNoteText]}>
                                        {translate('accountApi.futurePokerMove')}
                                      </CustomText>
                                      <CustomText style={[styles.ContactText, styles.KnockOffText]}>
                                        {translate('accountApi.knockOffKyc')}
                                      </CustomText>
                                    </View>
                                    <CustomView style={styles.CompleteNowContainer}>
                                      <CustomText style={styles.CompleteNow}>{translate('accountApi.completeKyc')}</CustomText>
                                    </CustomView>
                                  </CustomTouchableOpacity>
                                </>
                              )}
                          </CardView>
                        )}
                      <CustomText style={styles.NoteText}>
                        {translate('accountApi.updateProfileNote').replace('__SUPPORT_MAIL__', config.SUPPORT_CONFIG.EMAIL_ID)}
                      </CustomText>
                      <CustomTouchableOpacity
                        style={styles.Link}
                        onPress={() => deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })}
                      >
                        <CustomText style={styles.ContactText}>{translate('accountApi.customerCareLink')}</CustomText>
                      </CustomTouchableOpacity>
                    </>
                  )
                  : (
                    <View style={styles.HowToPlayContainer}>
                      <HowToPlayTile source={'FREE_APP_DRAWER_MY_INFO'} />
                    </View>
                  )}
              </View>
            </>
          </ScrollView>
        )}
    </CustomSafeAreaView>
  )
})
