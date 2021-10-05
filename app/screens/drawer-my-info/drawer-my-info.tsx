import React, { memo, useEffect, useState } from 'react'
import { InteractionManager, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'

import { CardView, IconAvatar, CustomSafeAreaView, LoadProgress, ScreenHeader, Button } from '@components'
import { Device } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors, fonts, Icon } from '@theme'
import { config } from '@config'

import CardLockIcon from './assets/lock.svg'
import ActiveMaleIcon from './assets/active-male-icon.svg'
import ActiveFemaleIcon from './assets/active-female-icon.svg'
import InactiveMaleIcon from './assets/inactive-male-icon.svg'
import InactiveFemaleIcon from './assets/inactive-female-icon.svg'
import InactiveLgbtIcon from './assets/lgbt.svg'
import EditAvatarIcon from './assets/edit-avatar-icon.svg'

import { styles } from './drawer-my-info.styles'
import { BonusReleaseDocType } from '../drawer-kyc-stepwise/kyc-constants'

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
}

const Field = memo((props: FieldProps) => {
  const {
    label = '',
    value = '',
    onPress = undefined,
    actionText = '',
    actionCompleted = false,
    lowSpace = false,
  } = props
  return (
    <View style={[styles.PersonalInfoContainers, lowSpace && styles.AddressSpace]}>
      <Text style={styles.Label}>{label}</Text>
      <View style={styles.FieldActionContainer}>
        <Text numberOfLines={1} style={styles.InfoText}>{value}</Text>
        {onPress && (
          <TouchableOpacity onPress={onPress}>
            <Text style={[styles.VerifyText, actionCompleted && { color: colors.palette.green22 }]}>{actionText}</Text>
          </TouchableOpacity>
        )}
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
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isUpdatingProfileDetails, setIsUpdatingProfileDetails] = useState(false)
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

  const onBackButtonPress = () => {
    goBackRoute ? navigation.navigate(goBackRoute, goBackRouteParams) : navigation.goBack()
  }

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
      <ScreenHeader containerStyle={styles.ScreenHeader} title={'My Info'} onBackButtonPress={onBackButtonPress}/>
      {isUpdatingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>) : null}
      {isLoadingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          { passwordStatus ? <View style={styles.AccountSecurityView}>
            <TouchableOpacity style={styles.RowCenter} onPress={() => navigation.navigate('DrawerAccountSecurity', { passwordStatus: passwordStatus })}>
              <CardLockIcon height={18} width={18} />
              <Text style={styles.AccountSecurityText}>ACCOUNT SECURITY</Text>
              {arrow}
            </TouchableOpacity>
          </View> : null}
          <Text style={styles.HeadingText}>Personal Information</Text>
          <CardView style={[styles.Form, { paddingBottom: 23 }]}>
            <View style={styles.AvatarWrapper}>
              <TouchableOpacity onPress={() => navigation.navigate('DrawerMyInfoModal', { goBackRoute: null })}>
                <IconAvatar style={styles.AvatarImage} icon={authDetails.avatarImage} />
                <EditAvatarIcon style={styles.AvatarIcon}/>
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
              value={personalInformation.mobile ? String(personalInformation.mobile) : ''}
              actionText={'VERIFIED'}
              actionCompleted={true}
              onPress={() => {}} />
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
                      ? (personalInformation.dateOfBirth !== '0000-00-00'
                          ? moment(personalInformation.dateOfBirth).format('ll')
                          : '')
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
                          <Button
                            title="CHANGE BANK DETAILS"
                            type="clear"
                            raised={true}
                            buttonStyle={styles.ContainerButton}
                            titleStyle={styles.ButtonText}
                            onPress={() => {
                              navigation.navigate('DrawerKycWrapper', {
                                releaseDocument: BonusReleaseDocType.BANK,
                                aadharDigilockerUrl: '',
                                isEditable: true,
                              })
                            }}
                          />
                        </View>
                        <View style={styles.HorizontalLine} />
                        <View style={styles.AddressBlock}>
                          <Field label={'PAN'} value={panCard.panNumber} />
                          <Field
                            lowSpace={true}
                            label={'Residential Address'}
                            value={`${
                              addressProof.address.addressFirst && addressProof.address.addressFirst !== 'none'
                                ? addressProof.address.addressFirst
                                : ''
                            } ${
                              addressProof.address.addressSecond && addressProof.address.addressSecond !== 'none'
                                ? addressProof.address.addressSecond
                                : ''
                            }`}
                          />
                          <Field lowSpace={true} label={'Pin Code'} value={addressProof.address.pinCode} />
                          <Field
                            lowSpace={true}
                            label={'City'}
                            value={addressProof.address.city !== 'none' ? addressProof.address.city : ''}
                          />
                          <Field lowSpace={true} label={'State'} value={addressProof.address.state} />
                        </View>
                      </>
                  ) : (<><View style={styles.VerifyKyc}>
                      <View style={styles.Note}>
                        <Text style={[styles.ContactText, {
                          color: colors.palette.grey9E,
                          fontFamily: fonts.regular,
                          fontSize: 12
                        }]}>So you can make those future poker moves.</Text>
                        <TouchableOpacity onPress={navigationHandler}><Text style={[styles.ContactText, { fontSize: 12 }]}>Knock
                          off your KYC now!</Text></TouchableOpacity></View>
                      <TouchableOpacity style={styles.CompleteNowContainer} onPress={navigationHandler}><Text
                        style={styles.CompleteNow}>COMPLETE KYC NOW</Text></TouchableOpacity>
                    </View></>)
                  }
                </CardView>
                <Text style={styles.NoteText}>
                  Note: To change your phone number and email address, contact customer support at support@pokerbaazi.com or
                </Text>
                <TouchableOpacity style={styles.Link}
                  onPress={() => { navigation.navigate('BrowserView', { uri: config.STATIC_SCREENS.CHAT_WITH_US, title: 'Helpdesk' }) }}>
                  <Text style={styles.ContactText}>Note: Click here to chat with a customer care representative</Text>
                </TouchableOpacity>
              </>
          }
        </ScrollView>}
    </CustomSafeAreaView>
  )
})
