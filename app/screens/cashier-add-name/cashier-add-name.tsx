import React, { useEffect, useState } from 'react'
import { Keyboard, ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  CardView,
  CustomSafeAreaView,
  CustomText,
  CustomTouchableOpacity,
  LoadProgress,
  ScreenHeader,
} from '@components'
import { Device, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'

import { styles } from './cashier-add-name.styles'

export interface AddNameProps {
  route: { params: ObjectType }
}

const ScreenId = 'Cashier.AddName'

export const CashierAddName: React.FunctionComponent<AddNameProps> = observer(({ route }) => {
  const params = route.params || {}
  const rootStore = useStores()
  const navigation = useNavigation()
  const [name, setName] = useState('')
  const [errorMsgForName] = useState('')
  const { updateProfileDetails, isUpdatingProfileDetails, isLoadingProfileDetails, personalInformation } = rootStore.UserStore

  const onSubmit = async () => {
    Keyboard.dismiss()
    const fullName = name.trim().split(" ")
    const firstName = fullName.splice(0, 1)[0]
    const lastName = fullName.join(" ")
    updateProfileDetails(ScreenId, {
      'first_name': firstName,
      'last_name': lastName
    })
  }

  useEffect(() => {
    if (personalInformation.firstName && personalInformation.firstName !== 'none') {
      trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_NAME_ENTERED, rootStore.AuthStore, {
        clicked_item_text: 'PROCEED'
      },
      )
      navigation.navigate('CashierAddCash', { goBackRoute: 'Cashier', ...params })
    }
  }, [personalInformation.firstName])

  const handleNameTextChange = (text) => {
    if (/^[a-zA-Z ]*$/.test(text)) {
      setName(text)
    }
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Enter Name'}/>
      {(isUpdatingProfileDetails || isLoadingProfileDetails) && (
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
      )}
      <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
        <CardView style={styles.Form}>
          <BetterInput
            placeholder={'Full Name'}
            returnKeyType={'done'}
            descriptiveText="Enter your full name as per your official govt. approved document"
            isError={errorMsgForName}
            allowSpacedValue={true}
            errorText={errorMsgForName}
            value={name}
            autoFocus={true}
            onChangeText={handleNameTextChange}
          />
          <CustomTouchableOpacity style={styles.Button} onPress={onSubmit}>
            <CustomText style={styles.ButtonText}>PROCEED</CustomText>
          </CustomTouchableOpacity>
        </CardView>
      </ScrollView>
    </CustomSafeAreaView>
  )
})
