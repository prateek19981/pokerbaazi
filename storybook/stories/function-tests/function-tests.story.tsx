import React, { JSX, useState } from 'react'
import { View } from 'react-native'

import { CheckBox, CustomButton, CustomText, Input, Icon } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { colors } from '@theme'

import { Story, UseCase } from '../../views'

import { styles } from './function-tests.story.styles'

const bigBlind = 0.1

export const FormattingFunctionsStory = (): JSX.Element => {

  const [value, setValue] = useState(0.00)
  const [forceKLC, setForceKLC] = useState(false)
  const [forceComma, setForceComma] = useState(false)
  const [forceRound, setForceRound] = useState(false)
  const [forceBB, setForceBB] = useState(false)
  const [result, setResult] = useState('')

  const testMoneyConversion = (): void => {
    const finalValue = forceBB ? (value / bigBlind) : value
    const suffix = forceBB ? 'BB' : ''
    setResult(convertNumberToCommasKLC(finalValue, forceKLC, forceComma, forceRound) + suffix)
  }

  return (
    <Story>
      <UseCase text={'convertNumberToCommasKLC'}>

        <View style={styles.Row}>

          <Input label='value' containerStyle={styles.ContainerStyle} onChangeText={text => setValue(parseFloat(text))} />
          <CustomText style={result ? styles.ResultText : styles.NoResultText}>{result || '(no result)'}</CustomText>

        </View>

        <View style={styles.CheckboxContainer}>

          <CheckBox
            checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.blue04}/>}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.blue04}/>}
            checked={forceKLC}
            onPress={() => setForceKLC(!forceKLC)}
            containerStyle={styles.Checkbox}
            title={'KLC'}
          />

          <CheckBox
            checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.blue04}/>}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.blue04}/>}
            checked={forceComma}
            onPress={() => setForceComma(!forceComma)}
            containerStyle={styles.Checkbox}
            title={'Comma'}
          />

          <CheckBox
            checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.blue04}/>}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.blue04}/>}
            checked={forceRound}
            onPress={() => setForceRound(!forceRound)}
            containerStyle={styles.Checkbox}
            title={'Round'}
          />

          <CheckBox
            checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.blue04}/>}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.blue04}/>}
            checked={forceBB}
            onPress={() => setForceBB(!forceBB)}
            containerStyle={styles.Checkbox}
            title={'BB'}
          />

        </View>

        <CustomButton
          type={'solid'}
          title='Test'
          style={styles.Button}
          titleStyle={styles.ButtonTitle}
          onPress={testMoneyConversion}
        />

      </UseCase>
    </Story>
  )
}
