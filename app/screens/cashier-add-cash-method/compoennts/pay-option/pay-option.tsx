import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { images, payOptionImageName } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './pay-option.styles'
import { StatusLabels } from 'app/screens/poker-tables/poker-table-view-new/blocks/block-player/status-labels/status-labels'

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
    switch (type) {
      case 'upi': {
        return (
          <CustomTouchableOpacity key={index} style={styles.UpiIconContainer} onPress={() => { onOptionPress(option) }}>
            <CustomImage source={images[payOptionImageName(option.name, type)]} height={15} width={40} resizeMode = 'contain' />
          </CustomTouchableOpacity>
        )
      }

      case 'netbanking': {
        return (
          <View key={index} style={styles.InternetBanking}>
            <CustomTouchableOpacity style={styles.NetBankingIconContainer} onPress={() => { onOptionPress(option) }} key={`option-${index}`}>
              <CustomImage source={images[payOptionImageName(option.name, type)]} height={24} width={24} />
            </CustomTouchableOpacity>
            <CustomText style={styles.BankName}>{option.name}</CustomText>
          </View>
        )
      }

      case 'wallet': {
        return (
          <CustomTouchableOpacity key={index} style={styles.WalletsIconContainer} onPress={() => { onOptionPress(option) }}>
            <CustomImage source={images[payOptionImageName(option.name, type)]} height={25} width={25} />
          </CustomTouchableOpacity>
        )
      }

      default:
        return (
          <React.Fragment key={index}></React.Fragment>
        )
    }

  })

  return (
    <View style={styles.NetBankingContainer}>
      <View style={styles.BanksWrapper}>{options}</View>
      {Boolean(blockedOptionText) && (
        <View style={styles.NoteContainer}>
          <CustomText style={styles.NoteBold}>NOTE:</CustomText>
          <CustomText
            numberOfLines={2}
            style={styles.Note}
          >{`${blockedOptionText} ${singularCheck} experiencing low success rate`}</CustomText>
        </View>
      )}
      {(type === 'upi' && optionList?.length < 3) ? null : (
        <View style={styles.ViewAllTextContainer}>
          <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.Border}>
            - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
            - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
          </CustomText>
          <CustomText style={styles.ViewAllText} onPress={onMorePress}>
            View All
          </CustomText>
        </View>
      )}
    </View>
  )
}
