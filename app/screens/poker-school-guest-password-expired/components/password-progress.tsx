import React, { memo, useEffect } from 'react'
import { Text, View } from 'react-native'

import { ProgressBar } from '@components'
import { Device, PasswordStrengthType, PasswordValidationRules, getPasswordStrength } from '@utils'
import { colors } from '@theme'

import { PasswordProgressProps } from './password-progress.props'
import { styles } from './password-progress.styles'

export const PasswordProgress: React.FunctionComponent<PasswordProgressProps> = memo(props => {

  const getPasswordStatusStyle = (status) => {
    switch (status) {
      case PasswordStrengthType.WEAK:
        return colors.palette.red
      case PasswordStrengthType.GOOD:
        return colors.palette.yellowFA
      case PasswordStrengthType.STRONG:
        return colors.palette.greenA7
      default:
        return colors.palette.red
    }
  }

  let qualifiedConditions = 0
  const getPasswordStrengthChar = (text) => {
    const copyList = [...PasswordValidationRules]
    for (let index = 0; index < copyList.length; index++) {
      copyList[index].flag = !!text.match(copyList[index].regexType)
      if (copyList[index].flag) {
        qualifiedConditions = qualifiedConditions + 1
      }
    }
    return copyList
  }

  useEffect(() => {
    props.qualifiedConditions && props.qualifiedConditions(qualifiedConditions)
  }, [props.text])

  const passwordStrength = getPasswordStrength(props.text)
  const passwordStrengthChar = getPasswordStrengthChar(props.text)

  return (
    <View style={styles.PasswordStrengthContainer}>
      <View style={styles.PasswordStrengthProgressMeter}>
        <Text style={{
          ...styles.PasswordStrengthStatus,
          color: getPasswordStatusStyle(passwordStrength.status),
        }}>
          {passwordStrength.status}
        </Text>
        <ProgressBar style={styles.PasswordStrengthProgress}
          width={Device.windowWidth * 0.75}
          progressStyle={{ backgroundColor: getPasswordStatusStyle(passwordStrength.status) }}
          progress={passwordStrength.progressValue} />
      </View>
      <View style={styles.PasswordStrengthCharactersMeter}>
        {passwordStrengthChar.map(item => {
          return (
            <View key={item.header}>
              <Text
                style={[
                  styles.ContentPasswordHeader,
                  { color: item.flag ? colors.palette.blue04 : colors.palette.greyA2 },
                ]}
              >
                {item.symbol}
              </Text>
              <Text
                style={[
                  styles.ContentPasswordSymbol,
                  { color: item.flag ? colors.palette.blue04 : colors.palette.greyA2 },
                ]}
              >
                {item.header}
              </Text>
            </View>
          )
        })}
      </View>
    </View>
  )
})
