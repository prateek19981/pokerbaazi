import React, { memo, useEffect, useMemo, useState } from 'react'
import {
  Image, InteractionManager,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native'
import { Device } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors, fonts, Icon } from '@theme'
import { Button, Input } from 'react-native-elements'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { BetterInput, CardView, LoadProgress, ScreenHeader } from '@components'

import CardLockIcon from './assets/lock.svg'
import ActiveMaleIcon from './assets/active-male-icon.svg'
import ActiveFemaleIcon from './assets/active-female-icon.svg'
import InactiveMaleIcon from './assets/inactive-male-icon.svg'
import InactiveFemaleIcon from './assets/inactive-female-icon.svg'
import InactiveLgbtIcon from './assets/lgbt.svg'
import { styles } from './my-info.styles'
import { IconAvatar, useToaster } from '../../components'
import moment from 'moment'
import { URL } from '../static-screen-urls'
import { trim } from 'ramda'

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

export interface MyInfoProps {}

const arrow = <Icon size={16} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

export const MyInfo: React.FunctionComponent<MyInfoProps> = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()

  const {
    personalInformation,
    addressProof,
    getProfileDetails,
    isLoadingProfileDetails,
    updateProfileDetails,
    isUpdatingProfileDetails,
    clearRequests,
    clearData
  } = rootStore.UserStore
  const { getPasswordStatus, passwordStatus, isStatusLoading } = rootStore.ChangePasswordStore

  /**
     * Will show messages for given key thrown by API call
     * */

  useToaster(ScreenID, rootStore.UserStore)

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      // if (!personalInformation.mobile && personalInformation.email.length === 0) {
      getPasswordStatus(ScreenID)
      getProfileDetails(ScreenID, ['personal_info', 'address_proof'])
      // }
    })
    return () => {
      task.cancel()
      clearRequests()
      clearData()
    }
  }, [])

  const updateGender = (value) => {
    updateProfileDetails(ScreenID, value)
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'My Info'} />
      {isUpdatingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>) : null}
      {isLoadingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.AccountSecurityView}>
            <TouchableOpacity style={styles.RowCenter} onPress={() => navigation.navigate('AccountSecurityScreen')}>
              <CardLockIcon height={18} width={18} />
              <Text style={styles.AccountSecurityText}>ACCOUNT SECURITY</Text>
              {arrow}
            </TouchableOpacity>
          </View>
          <Text style={styles.HeadingText}>Personal Information</Text>
          <CardView style={styles.Form}>
            <View style={styles.AvatarWrapper}>
              <IconAvatar style={styles.AvatarImage} icon={'avatar-0'} />
              <Feild label={'Name'}
                value={personalInformation.firstName && `${personalInformation.firstName !== 'none' ? personalInformation.firstName : ''} ${personalInformation.lastName !== 'none' ? personalInformation.lastName : ''}`} />
            </View>
            {passwordStatus ? (
              <Feild label={'Password'}
                value={'*********'}
                actionText={'CHANGE'}
                onPress={() => navigation.navigate('AccountChangePassword')} />
            ) : null}
            <Feild label={'Phone Number'}
              value={personalInformation.mobile ? String(personalInformation.mobile) : ''}
              actionText={'VERIFIED'}
              actionCompleted={true}
              onPress={() => {}} />
            <Feild label={'Email Address'}
              value={personalInformation.email}
              actionCompleted={personalInformation.emailVerified === 1}
              actionText={personalInformation.emailVerified === 1 ? 'VERIFIED' : 'VERIFY'}
              onPress={() => { personalInformation.emailVerified === 0 && navigation.navigate('CashierVerifyAccount') }} />
            <Feild label={'DATE OF BIRTH'}
              value={personalInformation.dateOfBirth !== '0000-00-00' && moment(personalInformation.dateOfBirth).format('ll')} />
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
          <Text style={[styles.HeadingText, styles.TopMargin]}>Address Information</Text>
          <CardView style={styles.Form}>
            <Feild lowSpace={true}
              label={'Address'}
              value={`${addressProof.address.addressFirst !== 'none' ? addressProof.address.addressFirst : ''} ${addressProof.address.addressSecond !== 'none' ? addressProof.address.addressSecond : ''}`} />
            <Feild lowSpace={true} label={'Pin Code'} value={addressProof.address.pinCode} />
            <Feild lowSpace={true}
              label={'City'}
              value={addressProof.address.city !== 'none' ? addressProof.address.city : ''} />
            <Feild lowSpace={true} label={'State'} value={addressProof.address.state} />
          </CardView>
          <Text style={styles.NoteText}>
              Note: To change your phone number and email address, contact customer support at support@pokerbaazi.com or
          </Text>
          <TouchableOpacity style={styles.Link}
            onPress={() => { navigation.navigate('BrowserView', { uri: URL.NEED_HELP, title: 'Helpdesk' }) }}>
            <Text style={styles.ContactText}>click here to chat with a support representative</Text>
          </TouchableOpacity>
          {(addressProof.address.addressFirst === '' || addressProof.address.addressFirst === 'none' || addressProof.address.addressFirst === null) &&
            <TouchableOpacity style={styles.VerifyKyc}
              onPress={() => { navigation.navigate('CashierVerifyAccount', { 'tab': 'AddressProof' }) }}>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'center',
              }}><Text style={[styles.ContactText, { color: colors.palette.grey9E, fontFamily: fonts.regular }]}>Note: To
                fill your address
                information, </Text>
                <Text style={styles.ContactText}>verify your KYC</Text></View>
            </TouchableOpacity>}
        </ScrollView>}
    </SafeAreaView>
  )
},
)

interface FeildProps {
  label: string,
  value:
    string,
  onPress?: any,
  actionText?: string,
  actionCompleted?: boolean
  lowSpace?: boolean
}

const Feild = memo((props: FeildProps) => {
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
},
)
