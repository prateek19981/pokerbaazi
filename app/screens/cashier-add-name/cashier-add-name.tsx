import React, { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { BetterInput, CardView, LoadProgress, ScreenHeader, useToaster } from '@components'
import { Device } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { styles } from './cashier-add-name.styles'

export interface AddNameProps {}

const ScreenId = 'Cashier.AddName'

export const CashierAddName: React.FunctionComponent<AddNameProps> = observer((props) => {
  const rootStore = useStores()
  const navigation = useNavigation()
  const [name, setName] = useState('')
  const [errorMsgForName, setErrorMsgForName] = useState('')
  const { updateProfileDetails, isUpdatingProfileDetails, isLoadingProfileDetails, personalInformation } = rootStore.UserStore
  useToaster(ScreenId, rootStore.UserStore)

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
    if (personalInformation.firstName && personalInformation.lastName) {
      navigation.navigate('CashierAddCash', { goBackRoute: 'Cashier' })
    }
  }, [personalInformation.firstName, personalInformation.lastName])

  const handleNameTextChange = (text) => {
    if (/^[a-zA-Z ]*$/.test(text)) {
      setName(text)
    }
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Enter Name'} />
      {(isUpdatingProfileDetails || isLoadingProfileDetails) && (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
      )}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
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
            <TouchableOpacity style={styles.Button} onPress={onSubmit}>
              <Text style={styles.ButtonText}>PROCEED</Text>
            </TouchableOpacity>
          </CardView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
})
