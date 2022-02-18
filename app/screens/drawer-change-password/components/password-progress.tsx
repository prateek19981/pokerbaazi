import React, { memo, useEffect } from 'react'
import { Text, View } from 'react-native'

import { ProgressBar } from '@components'
import { Device, getPasswordStrength, PasswordStrengthType, PasswordValidationRules } from '@utils'
import { useTheme } from '@theme'

import { PasswordProgressProps } from './password-progress.props'
import { makeStyles } from './password-progress.styles'

export const PasswordProgress: React.FunctionComponent<PasswordProgressProps> = memo(props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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

  const getPasswordStatusColor = (flag) => {
    if (flag) {
      return isDark ? colors.palette.green22 : colors.palette.blue04
    } else {
      return isDark ? colors.palette.greyA2 : colors.palette.greyA2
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
                  { color: getPasswordStatusColor(item.flag) },
                ]}
              >
                {item.symbol}
              </Text>
              <Text
                style={[
                  styles.ContentPasswordSymbol,
                  { color: getPasswordStatusColor(item.flag) },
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
