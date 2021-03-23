import * as React from "react"
import { memo, useEffect, useCallback, useState } from 'react'
import { View, Text, TouchableOpacity, InteractionManager, ScrollView } from 'react-native'
import { observer } from "mobx-react-lite"
import { useNavigation } from '@react-navigation/native'

import { LoadProgress, ScreenHeader, useToaster } from '@components'
import { styles } from './drawer-kyc-details-modal.styles'

import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { Device } from '../../utils/device'
import { Header } from 'react-native-elements'

const ScreenID = 'KYCDetailsModal'

export interface DrawerKycDetailsModalProps {
}

/**
 * Describe your component here
 */
export const DrawerKycDetailsModal: React.FunctionComponent<DrawerKycDetailsModalProps> = observer((props) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  // Pull in navigation via hook
  const navigation = useNavigation()

  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)

  const {
    personalInformation,
    panCard,
    account,
    addressProof,
    getProfileDetails,
  } = rootStore.UserStore
  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserStore)

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoadingProfileDetails(true)
        await getProfileDetails(ScreenID, ['personal_info', 'address_proof', 'pan_detail', 'account_detail'])
        setIsLoadingProfileDetails(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  const getLeftComponent = () => (
    <TouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </TouchableOpacity>
  )

  const getCenterComponent = (title) => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText}>{title}</Text>
    </View>
  )

  return (
    <View style={styles.Container}>
      <Header
        centerComponent={getCenterComponent('Your KYC Details')}
        leftComponent={getLeftComponent()}
        containerStyle={{
          backgroundColor: colors.palette.blue04,
          paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
          height: Device.isAndroid ? (50 + Device.insetTop) : 60,
        }}
      />
      {isLoadingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView contentContainerStyle={styles.Fields}>
          <Field label={'Full Name'}
            value={personalInformation.firstName && `${personalInformation.firstName !== 'none' ? personalInformation.firstName : ''} ${personalInformation.lastName !== 'none' ? personalInformation.lastName : ''}`} />
          <Field label={'Address'}
            value={`${addressProof.address.addressFirst && addressProof.address.addressFirst !== 'none' ? addressProof.address.addressFirst : ''} ${addressProof.address.addressSecond && addressProof.address.addressSecond !== 'none' ? addressProof.address.addressSecond : ''}`} />
          <Field label={'Pin Code'}
            value={addressProof.address.pinCode} />
          <Field label={'City'}
            value={addressProof.address.city !== 'none' ? addressProof.address.city : ''} />
          <Field label={'State'}
            value={addressProof.address.state} />
          <Field label={'PAN Card'}
            value={panCard.panNumber} />
          <Field label={'Account Number'}
            value={account.accountNumber} />
          <Field label={'IFSC'}
            value={account.ifscCode} />
          { account.bankName ? <Field label={'Bank Name'}
            value={account.bankName} /> : null}
        </ScrollView>}
    </View>
  )
})

interface FieldProps {
  label: string,
  value: string,
}

const Field = memo((props: FieldProps) => {
  const {
    label = '',
    value = ''
  } = props
  return (
    <View style={styles.PersonalInfoContainers}>
      <Text style={styles.Label}>{label}</Text>
      <Text numberOfLines={1} style={styles.InfoText}>{value}</Text>
    </View>
  )
})
