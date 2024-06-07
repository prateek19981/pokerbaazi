import React, { useRef, useState } from 'react'

import { useTheme } from '@theme'

import { BetterInput, CardView, CustomText, CustomTouchableOpacity } from '@components'
import { makeStyles } from './user-name-input.styles'
import { useStores } from '@models'
import { Keyboard } from 'react-native'

export const UserNameInput = () => {
  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const [name, setName] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
    const fullName = name.trim().split(' ')
    const firstName = fullName.splice(0, 1)[0]
    const lastName = fullName.join(' ')
    store.UserStore.updateProfileDetails({ first_name: firstName, last_name: lastName })
  }

  const onNameChange = useRef((text) => {
    if (/^[a-zA-Z ]*$/.test(text)) {
      setName(text)
    }
  }).current

  return (
    <CardView style={styles.Form}>
      <BetterInput
        placeholder={'Full Name'}
        returnKeyType={'done'}
        descriptiveText="Enter your full name as per your official govt. approved document"
        allowSpacedValue={true}
        value={name}
        autoFocus={true}
        onChangeText={onNameChange}
      />
      <CustomTouchableOpacity style={styles.Button} onPress={onSubmit}>
        <CustomText style={styles.ButtonText}>PROCEED</CustomText>
      </CustomTouchableOpacity>
    </CardView>
  )
}
