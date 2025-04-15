import { getImage } from '@assets'
import { BetterInput, CustomButton, CustomImage, CustomText, CustomView } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useRef, useState } from 'react'
import { makeStyle } from './aic-user-name-input.styles'
import { Keyboard } from 'react-native'

export const AicUserNameInput: React.FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyle(colors)
  const store = useStores()
  const [name, setName] = useState('')

  const onSubmit = (): void => {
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
    <>
      <CustomView style={styles.InnerContainer1}>
        <CustomImage source={getImage('image_aic_logo')} style={styles.ImageAicIcons} resizeMode='contain'/>
        <CustomText style={styles.TextStyle}>Enter Name</CustomText>
      </CustomView>

      <CustomView style={styles.InnerContainer2}>
        <BetterInput
          placeholder={'Full Name'}
          value={name}
          returnKeyType={'done'}
          autoCapitalize={'none'}
          allowSpacedValue={true}
          placeholderStyle={styles.PlaceholderStyle}
          containerStyle={styles.BetterInputContainer}
          onChangeText={onNameChange}
          onSubmitEditing={onSubmit}
          style={styles.InputStyle}
          isUnderline={false}
          maxLength={50}
          autoFocus={false}
        />
        <CustomView style={styles.TransitionContainer}>
          <CustomView style={styles.PointsContainer}>
            <CustomText style={styles.BodyDetailTextStyle}>Enter your full name as per your official govt. approved document</CustomText>
          </CustomView>
        </CustomView>

        <CustomButton
          title="Proceed"
          type="solid"
          disabled={!name.length}
          style={styles.ChangeNowBtn}
          titleStyle={styles.ChangeNowBtnText}
          loaderColor={colors.palette.white}
          onPress={onSubmit}
          disabledContainerStyle={styles.ButtonDisabledContainer}
        />
      </CustomView>
    </>
  )
})
