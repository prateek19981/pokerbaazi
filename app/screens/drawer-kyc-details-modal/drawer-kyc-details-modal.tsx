import React, { memo, useEffect, useState } from 'react'
import { InteractionManager, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { LoadProgress, Header, CustomTouchableOpacity, CustomText } from '@components'
import { useStores } from '@models'
import { colors, Icon } from '@theme'

import { styles } from './drawer-kyc-details-modal.styles'

const screenId = 'KYCDetailsModal'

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
      <CustomText style={styles.Label}>{label}</CustomText>
      <CustomText numberOfLines={1} style={styles.InfoText}>{value}</CustomText>
    </View>
  )
})

export interface DrawerKycDetailsModalProps {
}

/**
 * Describe your component here
 */
export const DrawerKycDetailsModal: React.FunctionComponent<DrawerKycDetailsModalProps> = observer(() => {
  const store = useStores()
  // Pull in navigation via hook
  const navigation = useNavigation()

  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)

  const {
    personalInformation,
    panCard,
    account,
    addressProof,
    getProfileDetails,
  } = store.UserStore

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoadingProfileDetails(true)
        await getProfileDetails(screenId, ['personal_info', 'address_proof', 'pan_detail', 'account_detail'])
        setIsLoadingProfileDetails(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  const getLeftComponent = () => (
    <CustomTouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </CustomTouchableOpacity>
  )

  const getCenterComponent = (title) => (
    <View style={styles.ItemCenterHeaderContainer}>
      <CustomText style={styles.TitleText}>{title}</CustomText>
    </View>
  )

  return (
    <View style={styles.Container}>
      <Header
        centerComponent={getCenterComponent('Your KYC Details')}
        leftComponent={getLeftComponent()}
        containerStyle={styles.HeaderContainer}
      />
      {
        isLoadingProfileDetails ? (
          <LoadProgress visible={true} containerStyle={styles.Loader}/>
        )
          : (
            <ScrollView contentContainerStyle={styles.Fields}>
              <Field label={'Full Name'} value={personalInformation.firstName && `${personalInformation.firstName !== 'none' ? personalInformation.firstName : ''} ${personalInformation.lastName !== 'none' ? personalInformation.lastName : ''}`} />
              <Field label={'Address'} value={`${addressProof.address.addressFirst && addressProof.address.addressFirst !== 'none' ? addressProof.address.addressFirst : ''} ${addressProof.address.addressSecond && addressProof.address.addressSecond !== 'none' ? addressProof.address.addressSecond : ''}`} />
              <Field label={'Pin Code'} value={addressProof.address.pinCode} />
              <Field label={'City'} value={addressProof.address.city !== 'none' ? addressProof.address.city : ''} />
              <Field label={'State'} value={addressProof.address.state} />
              <Field label={'PAN Card'} value={panCard.panNumber} />
              <Field label={'Account Number'} value={account.accountNumber} />
              <Field label={'IFSC'} value={account.ifscCode} />
              { account.bankName ? <Field label={'Bank Name'} value={account.bankName} /> : null}
            </ScrollView>
            )
      }
    </View>
  )
})
