import { useTheme } from '@theme'
import { makeStyles } from './responsible-gaming-input.styles'
import { BetterInput, CustomText } from '@components'
import { Keyboard } from 'react-native'
import { convertNumberToCommasKLC } from '@utils'
import React from 'react'

export const ResponsibleGamingInput = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { editText, value, onChangeText, maxLength, amount } = props
  if (editText) {
    return (
      <BetterInput
        style={styles.InputContainerText}
        containerStyle={styles.InputContainerStyle}
        descriptiveText={''}
        maxLength={maxLength}
        returnKeyType={'done'}
        keyboardType={'numeric'}
        value={value}
        onChangeText={(text) => {
          if (/^\d*$/.test(text)) {
            onChangeText(text)
          }
        }}
        onSubmitEditing={Keyboard.dismiss}
      />
    )
  } else {
    return <CustomText style={styles.InputContainerText}>{amount ? convertNumberToCommasKLC(value, false, true) : value}</CustomText>
  }
}
