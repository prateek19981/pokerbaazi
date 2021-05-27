import * as React from 'react'
import { useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { View } from 'react-native'
import { Button, CheckBox, Input, Text } from 'react-native-elements'
import { convertNumberToCommasKLC } from '@utils'
import { colors, Icon } from '@theme'

declare const module

const bigBlind = 0.1

storiesOf('Formatting Functions', module).add('Formatting Functions', () => {

  const [value, setValue] = useState(0.00)
  const [forceKLC, setForceKLC] = useState(false)
  const [forceComma, setForceComma] = useState(false)
  const [forceRound, setForceRound] = useState(false)
  const [forceBB, setForceBB] = useState(false)
  const [result, setResult] = useState('')

  const testMoneyConversion = () => {
    const finalValue = forceBB ? (value / bigBlind) : value
    const suffix = forceBB ? 'BB' : ''
    setResult(convertNumberToCommasKLC(finalValue, forceKLC, forceComma, forceRound) + suffix)
  }

  return (
    <Story>
      <UseCase text={'convertNumberToCommasKLC'}>

        <View style={{ flexDirection: 'row' }}>

          <Input label="value" containerStyle={{ width: '50%' }} onChangeText={value => setValue(parseFloat(value))} />
          <Text h4 style={{ width: '50%', alignSelf: 'center', textAlign: 'center', paddingBottom: 16, color: result ? colors.palette.green00 : colors.palette.whiteAD }}>
            {result || '(no result)'}
          </Text>
        </View>

        <View style={{ flexDirection: 'row', paddingBottom: 24, flexWrap: 'wrap' }}>

          <CheckBox
            checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.blue04}/>}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.blue04}/>}
            checked={forceKLC}
            onPress={() => setForceKLC(!forceKLC)}
            containerStyle={{ width: 90, padding: 0, borderWidth: 0, backgroundColor: colors.palette.transparent }}
            title={'KLC'}
          />

          <CheckBox
            checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.blue04}/>}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.blue04}/>}
            checked={forceComma}
            onPress={() => setForceComma(!forceComma)}
            containerStyle={{ width: 90, padding: 0, borderWidth: 0, backgroundColor: colors.palette.transparent }}
            title={'Comma'}
          />

          <CheckBox
            checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.blue04}/>}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.blue04}/>}
            checked={forceRound}
            onPress={() => setForceRound(!forceRound)}
            containerStyle={{ width: 90, padding: 0, borderWidth: 0, backgroundColor: colors.palette.transparent }}
            title={'Round'}
          />

          <CheckBox
            checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.blue04}/>}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.blue04}/>}
            checked={forceBB}
            onPress={() => setForceBB(!forceBB)}
            containerStyle={{ width: 90, padding: 0, borderWidth: 0, backgroundColor: colors.palette.transparent }}
            title={'BB'}
          />

        </View>

        <Button
          title="Test"
          containerStyle={{ alignSelf: 'center', width: 295 }}
          onPress={testMoneyConversion}
        />

      </UseCase>
    </Story>
  )
})
