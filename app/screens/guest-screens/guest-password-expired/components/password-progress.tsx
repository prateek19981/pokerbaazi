import React, { memo, useEffect } from 'react'
import { View } from 'react-native'

import { CustomText, ProgressBar } from '@components'
import { Device, PasswordStrengthType, PasswordValidationRules, getPasswordStrength } from '@utils'
import { colors } from '@theme'

import { PasswordProgressProps } from './password-progress.props'
import { styles } from './password-progress.styles'

export const PasswordProgress: React.FunctionComponent<PasswordProgressProps> = memo(props => {

  const getPasswordStatusStyle = (status: PasswordStrengthType): string => {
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
  const getPasswordStrengthChar = (text: string): Array<{
    symbol: string
    header: string
    regexType: RegExp
    flag: boolean
  }> => {
    const updatedRules = PasswordValidationRules.map(item => ({
      ...item,
      flag: !!text.match(item.regexType)
    }))
    qualifiedConditions = updatedRules.filter(item => item.flag).map(item => item.flag).length
    return updatedRules
  }

  useEffect(() => {
    props.qualifiedConditions && props.qualifiedConditions(qualifiedConditions)
  }, [props, props.text, qualifiedConditions])

  const passwordStrength = getPasswordStrength(props.text)
  const passwordStrengthChar = getPasswordStrengthChar(props.text)

  return (
    <View style={styles.PasswordStrengthContainer}>
      <View style={styles.PasswordStrengthProgressMeter}>
        <CustomText style={[styles.PasswordStrengthStatus, { color: getPasswordStatusStyle(passwordStrength.status) }]}>
          {passwordStrength.status}
        </CustomText>
        <ProgressBar style={styles.PasswordStrengthProgress}
          width={Device.windowWidth * 0.75}
          progressStyle={{ backgroundColor: getPasswordStatusStyle(passwordStrength.status) }}
          progress={passwordStrength.progressValue} />
      </View>
      <View style={styles.PasswordStrengthCharactersMeter}>
        {passwordStrengthChar.map(item => (
          <View key={item.header}>
            <CustomText style={[styles.ContentPasswordHeader, { color: item.flag ? colors.palette.blue04 : colors.palette.greyA2 }]}>
              {item.symbol}
            </CustomText>
            <CustomText style={[styles.ContentPasswordSymbol, { color: item.flag ? colors.palette.blue04 : colors.palette.greyA2 }]}>
              {item.header}
            </CustomText>
          </View>
        ))}
      </View>
    </View>
  )
})
