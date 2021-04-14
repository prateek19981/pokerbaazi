import React, { memo, useEffect, useState } from 'react'
import {
  InteractionManager,
  Keyboard,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native'
import { Button } from 'react-native-elements'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import moment from 'moment'

import { Device } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors, fonts, Icon } from '@theme'
import { BetterInput, CardView, IconAvatar, LoadProgress, ScreenHeader, useToaster } from '@components'

import CardLockIcon from './assets/lock.svg'
import ActiveMaleIcon from './assets/active-male-icon.svg'
import ActiveFemaleIcon from './assets/active-female-icon.svg'
import InactiveMaleIcon from './assets/inactive-male-icon.svg'
import InactiveFemaleIcon from './assets/inactive-female-icon.svg'
import InactiveLgbtIcon from './assets/lgbt.svg'
import EditAvataorIcon from './assets/edit-avatar-icon.svg'
import { styles } from './drawer-my-info.styles'
import { URL } from '../static-screen-urls'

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

const ScreenID = 'MyProfile'
const arrow = <Icon size={16} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

export interface DrawerMyInfoProps {
  route?: any
}

export const DrawerMyInfo: React.FunctionComponent<DrawerMyInfoProps> = observer(({ route }) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  const authDetails = rootStore.AuthDetails

  // Pull in navigation via hook
  const navigation = useNavigation()
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isUpdatingProfileDetails, setIsUpdatingProfileDetails] = useState(false)
  const goBackRoute = route.params?.goBackRoute

  const {
    personalInformation,
    addressProof,
    panCard,
    account,
    getProfileDetails,
    updateProfileDetails,
    getKycRemainingSteps,
    kycRemainingSteps,
    isLoadingKYCDetails,
    kycStatus
  } = rootStore.UserStore
  const { getPasswordStatus, resetData: changePasswordData, passwordStatus } = rootStore.ChangePasswordStore

  const onBackButtonPress = () => {
    goBackRoute ? navigation.navigate(goBackRoute) : navigation.goBack()
  }
  /**
     * Will show messages for given key thrown by API call
     * */
  useToaster(ScreenID, rootStore.UserStore)
  useToaster(ScreenID, rootStore.ChangePasswordStore)

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoadingProfileDetails(true)
        await getPasswordStatus(ScreenID)
        await getProfileDetails(ScreenID, ['personal_info', 'address_proof', 'pan_detail', 'account_detail'])
        await getKycRemainingSteps(ScreenID)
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
    await updateProfileDetails(ScreenID, { gender: value })
    setIsUpdatingProfileDetails(false)
  }

  const navigationHandler = () => {
    if (kycRemainingSteps.kycRemainingStep === 4) {
      navigation.navigate('CashierVerifyAccount')
    } else {
      if (kycRemainingSteps.activeMethod === 'invoid') {
        navigation.navigate('DrawerKyc')
      } else if (kycRemainingSteps.activeMethod === 'manual') {
        navigation.navigate('DrawerKycPb')
      }
    }
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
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
                <EditAvataorIcon style={styles.AvatarIcon}/>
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
            {
              personalInformation.email
                ? <Field label={'Email Address'}
                  value={personalInformation.email}
                  actionCompleted={kycRemainingSteps.kycRemainingStep !== 4}
                  actionText={kycRemainingSteps.kycRemainingStep !== 4 ? 'VERIFIED' : 'VERIFY'}
                  onPress={() => { kycRemainingSteps.kycRemainingStep === 4 && navigation.navigate('CashierVerifyAccount') }} />
                : <Field label={'Email Address'}
                  value={personalInformation.email}
                  actionCompleted={false}
                  actionText={'ADD EMAIL'}
                  onPress={() => { navigation.navigate('DrawerAddEmail') }} />
            }
            <Field label={'DATE OF BIRTH'}
              value={personalInformation.dateOfBirth ? (personalInformation.dateOfBirth !== '0000-00-00' ? moment(personalInformation.dateOfBirth).format('ll') : '') : ''} />
            <Text style={styles.Label}>Gender</Text>
            <View style={styles.GenderButtonContainer}>
              {GENDERS.map(({ name, value, SVG, color }, index) => {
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
          <Text style={[styles.HeadingText, styles.TopMargin]}>KYC Information</Text>
          <CardView style={styles.Form}>
            { kycRemainingSteps.kycRemainingStep === 0 ? (<View style={styles.AddressBlock}>
              <Field label={'PAN'}
                value={panCard.panNumber} />
              { account.bankName ? <Field label={'Bank'}
                value={account.bankName} /> : null}
              <Field label={'Account'}
                value={account.accountNumber} />
              <Field label={'IFSC'}
                value={account.ifscCode} />
              <Field lowSpace={true}
                label={'Residential Address'}
                value={`${addressProof.address.addressFirst && addressProof.address.addressFirst !== 'none' ? addressProof.address.addressFirst : ''} ${addressProof.address.addressSecond && addressProof.address.addressSecond !== 'none' ? addressProof.address.addressSecond : ''}`} />
              <Field lowSpace={true} label={'Pin Code'} value={addressProof.address.pinCode} />
              <Field lowSpace={true}
                label={'City'}
                value={addressProof.address.city !== 'none' ? addressProof.address.city : ''} />
              <Field lowSpace={true} label={'State'} value={addressProof.address.state} />
            </View>)
              : (<><View style={styles.VerifyKyc}>
                <View style={styles.Note}>
                  <Text style={[styles.ContactText, { color: colors.palette.grey9E, fontFamily: fonts.regular, fontSize: 12 }]}>So you can make those future poker moves.</Text>
                  <TouchableOpacity onPress={navigationHandler}><Text style={[styles.ContactText, { fontSize: 12 }]}>Knock off your KYC now!</Text></TouchableOpacity></View>
                <TouchableOpacity style={styles.CompleteNowContainer} onPress={navigationHandler}><Text style={styles.CompleteNow}>COMPLETE KYC NOW</Text></TouchableOpacity>
              </View></>)
            }
          </CardView>
          <Text style={styles.NoteText}>
              Note: To change your phone number and email address, contact customer support at support@pokerbaazi.com or
          </Text>
          <TouchableOpacity style={styles.Link}
            onPress={() => { navigation.navigate('BrowserView', { uri: URL.NEED_HELP, title: 'Helpdesk' }) }}>
            <Text style={styles.ContactText}>Note: Click here to chat with a customer care representative</Text>
          </TouchableOpacity>
        </ScrollView>}
    </SafeAreaView>
  )
})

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
            <Text style={[styles.VarifyText, actionCompleted && { color: colors.palette.green22 }]}>{actionText}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
})
