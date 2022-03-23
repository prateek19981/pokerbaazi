import React from 'react'
import { Text, View } from 'react-native'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images, payOptionImageName } from '@utils'
import { Icon, useTheme } from '@theme'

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
  const options = [0, 1, 2, 3].map((index) => {
    const option = optionList[index]
    if (!option) return (<View key={`option-${index}`} style={styles.BankImageConatiner}/>)
    const imgSource = payOptionImageName(option.name, type)
    return (
      <CustomTouchableOpacity onPress={() => { onOptionPress(option) }} key={`option-${index}`} style={styles.BankImageConatiner}>
        <CustomImage source={images[imgSource]} style={styles.BankLogo} />
        <Text numberOfLines={1} style={styles.BankNameText}>{option.name}</Text>
      </CustomTouchableOpacity>
    )
  })
  return (
    <View style={styles.NetBankingContainer}>
      <View style={styles.BanksWraper}>{options}</View>
      {Boolean(blockedOptionText) && (
        <View style={styles.NoteContainer}>
          <Text style={styles.NoteBold}>NOTE:</Text>
          <Text numberOfLines={2} style={styles.Note}>{`${blockedOptionText} ${singularCheck} experiencing low success rate`}</Text>
        </View>
      )}
      <CustomTouchableOpacity onPress={onMorePress} style={styles.MoreBankWrapper}>
        <Text style={styles.MoreBankText}>MORE</Text>
        <Icon size={24} name={'ios-arrow-forward'} color={colors.palette.greyA2} />
      </CustomTouchableOpacity>
    </View>
  )
}
