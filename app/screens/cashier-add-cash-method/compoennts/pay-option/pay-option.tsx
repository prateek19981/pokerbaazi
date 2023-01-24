import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { images, payOptionImageName } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './pay-option.styles'

interface PayOptionProps {
  onMorePress: () => void
  optionList?: any
  onOptionPress: (option) => void
  type?: string
  blockedOption?: string[]
}

const getBlockedOptionText = (options) => {
  const length = options?.length || 0
  if (length > 1) {
    options[length - 2] = options[length - 2] + ' and ' + options[length - 1]
    options.pop()
  }
  return options?.join(", ") || ''
}

export const PayOption: React.FunctionComponent<PayOptionProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onMorePress = () => {}, optionList = null, onOptionPress = () => {}, type = '', blockedOption } = props
  const singularCheck = ([...blockedOption] || [])?.length > 1 ? 'are' : 'is'
  const blockedOptionText = getBlockedOptionText(blockedOption)

  const options = optionList?.map((option, index) => {
    return (
      <CustomTouchableOpacity onPress={() => { onOptionPress(option) }} key={`option-${index}`} style={styles.BankImageContainer}>
        <CustomImage source={images[payOptionImageName(option.name, type)]} style={styles.BankLogo} />
        <CustomText numberOfLines={1} style={styles.BankNameText}>{option.name}</CustomText>
      </CustomTouchableOpacity>
    )
  })

  return (
    <View style={styles.NetBankingContainer}>
      <View style={styles.BanksWrapper}>{options}</View>
      {Boolean(blockedOptionText) && (
        <View style={styles.NoteContainer}>
          <CustomText style={styles.NoteBold}>NOTE:</CustomText>
          <CustomText numberOfLines={2} style={styles.Note}>{`${blockedOptionText} ${singularCheck} experiencing low success rate`}</CustomText>
        </View>
      )}
      <CustomTouchableOpacity onPress={onMorePress} style={styles.MoreBankWrapper}>
        <CustomText style={styles.MoreBankText}>MORE</CustomText>
        <Icon size={24} name={'ios-arrow-forward'} color={colors.palette.greyA2} />
      </CustomTouchableOpacity>
    </View>
  )
}
