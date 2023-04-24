import React, { Fragment } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { images, payOptionImageName } from '@utils'
import { TransactionSuccessRate } from '@constants'
import { useTheme } from '@theme'

import { makeStyles } from './pay-option.styles'

interface PayOptionProps {
  optionList?: any
  type?: string
  showViewAll?: boolean
  blockedOption?: string[]
  onMorePress?: () => void
  onOptionPress: (option) => void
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

  const { optionList, type, blockedOption = [], showViewAll, onMorePress, onOptionPress } = props
  const singularCheck = ([...blockedOption] || [])?.length > 1 ? 'are' : 'is'
  const blockedOptionText = getBlockedOptionText(blockedOption)

  const options = optionList?.map((option, index) => {

    const imageSource = images[payOptionImageName(option.name, type)]
    const isDown = option.transactionSuccessRate === TransactionSuccessRate.DOWN

    switch (type) {
      case 'recommended': {
        return (
          <Fragment key={index} >
            <CustomTouchableOpacity key={`recommended-section-${index}`} style={styles.RecommendedItemContainer} onPress={() => onOptionPress(option)}>
              <View style={styles.RecommendedIconContainer}>
                <CustomImage height={30} width={30} source={images[option.imageId]} resizeMode={'contain'}/>
                {isDown ? <CustomImage style={styles.LowSuccessRateImage} source={images['image_maintenance_icon']} resizeMode={'contain'} /> : null}
              </View>
              <CustomText style={styles.RecommendedText}>{option.displayName}</CustomText>
            </CustomTouchableOpacity>
            {
              index < (optionList.length - 1) ? (
                <View style={styles.DashContainer}>
                  {Array(50).fill(0).map((_, i) => <View key={`dash-${i}`} style={styles.Dash} />)}
                </View>
              ) : null
            }
          </Fragment>
        )
      }

      case 'upi': {
        return (
          <CustomTouchableOpacity key={index} style={styles.UpiIconContainer} onPress={() => { onOptionPress(option) }}>
            {
              imageSource
                ? <CustomImage source={imageSource} height={20} width={70} resizeMode={'contain'}/>
                : <CustomText style={styles.OptionNameUpi}>{option.name}</CustomText>
            }
            {isDown ? <CustomImage style={styles.LowSuccessRateImage} source={images['image_maintenance_icon']} resizeMode={'contain'} /> : null}
          </CustomTouchableOpacity>
        )
      }

      case 'netbanking': {
        return (
          <View key={index} style={styles.InternetBanking}>
            <CustomTouchableOpacity style={styles.NetBankingIconContainer} onPress={() => { onOptionPress(option) }} key={`option-${index}`}>
              {
                imageSource
                  ? <CustomImage source={imageSource} height={25} width={25} />
                  : <CustomText style={styles.OptionName}>{option.name}</CustomText>
              }
              {isDown ? <CustomImage style={styles.LowSuccessRateImage} source={images['image_maintenance_icon']} resizeMode={'contain'} /> : null}
            </CustomTouchableOpacity>
            <CustomText style={styles.BankName}>{option.name}</CustomText>
          </View>
        )
      }

      case 'wallet': {
        return (
          <CustomTouchableOpacity key={index} style={styles.WalletsIconContainer} onPress={() => { onOptionPress(option) }}>
            {
              imageSource
                ? <CustomImage source={imageSource} height={25} width={25} />
                : <CustomText style={styles.OptionName}>{option.name}</CustomText>
            }
            {isDown ? <CustomImage style={styles.LowSuccessRateImage} source={images['image_maintenance_icon']} resizeMode={'contain'} /> : null}
          </CustomTouchableOpacity>
        )
      }

      default:
        return null
    }

  })

  return (
    <View style={styles.NetBankingContainer}>
      <View style={type === 'recommended' ? styles.RecommendedContainer : styles.BanksWrapper}>{options}</View>
      {
        blockedOptionText ? (
          <View style={styles.NoteContainer}>
            <CustomText style={styles.NoteBold}>NOTE:</CustomText>
            <CustomText numberOfLines={2} style={styles.Note}>
              {`${blockedOptionText} ${singularCheck} experiencing low success rate`}
            </CustomText>
          </View>
        ) : null
      }

      {
        showViewAll ? (
          <>
            <View style={styles.DashContainer}>
              {Array(50).fill(0).map((_, i) => <View key={`dash-${i}`} style={styles.Dash}/>)}
            </View>
            <CustomTouchableOpacity onPress={onMorePress} style={styles.ViewAllTextContainer}>
              <CustomText style={styles.ViewAllText}>View All</CustomText>
            </CustomTouchableOpacity>
          </>
        ) : null
      }
    </View>
  )
}
