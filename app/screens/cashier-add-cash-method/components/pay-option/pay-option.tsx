import React, { Fragment } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { images, payOptionImageName } from '@utils'
import { PaymentMethodSections } from '@constants'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './pay-option.styles'

interface PayOptionProps {
  title: string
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

const MaintenanceIcon = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return <CustomImage style={styles.LowSuccessRateImage} source={images['image_maintenance_icon']} resizeMode={'contain'} />
}

const DashLine = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.DashContainer}>
      {Array(50).fill(0).map((_, i) => <View key={`dash-${i}`} style={styles.Dash}/>)}
    </View>
  )
}

export const PayOption: React.FunctionComponent<PayOptionProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { title, optionList, type, blockedOption = [], showViewAll, onMorePress, onOptionPress } = props
  const singularCheck = ([...blockedOption] || [])?.length > 1 ? 'are' : 'is'
  const blockedOptionText = getBlockedOptionText(blockedOption)

  const { paymentModesCustomIcons } = store.AppStaticConfigStore.cashierConfig

  const options = optionList?.map((option, index) => {

    const imageUrl = paymentModesCustomIcons?.[option.code]?.[isDark ? 'dark' : 'light']

    const imageSource = imageUrl ? { uri: imageUrl } : images[payOptionImageName(option.name, type)]

    switch (type) {
      case PaymentMethodSections.RECOMMENDED: {
        return (
          <Fragment key={`recommended-section-${index}`} >
            <CustomTouchableOpacity style={styles.RecommendedItemContainer} onPress={() => onOptionPress(option)}>
              <View style={styles.IconContainer}>
                <CustomImage height={30} width={30} source={images[option.imageId]} resizeMode={'contain'}/>
                {option.isDown ? <MaintenanceIcon /> : null}
              </View>
              <CustomText style={styles.RecommendedText}>{option.displayName}</CustomText>
            </CustomTouchableOpacity>
            {index < (optionList.length - 1) ? (<DashLine/>) : null}
          </Fragment>
        )
      }

      case PaymentMethodSections.UPI: {
        return (
          <View key={`upi-section-${index}`} style={styles.OptionItemContainer}>
            <CustomTouchableOpacity style={styles.UpiIconContainer} onPress={() => { onOptionPress(option) }}>
              {
                imageSource
                  ? <CustomImage source={imageSource} height={20} width={70} resizeMode={'contain'}/>
                  : <CustomText numberOfLines={2} style={styles.PlaceholderOptionNameUPI}>{option.name}</CustomText>
              }
              {option.isDown ? <MaintenanceIcon /> : null}
            </CustomTouchableOpacity>
          </View>
        )
      }

      case PaymentMethodSections.NETBANKING: {
        return (
          <View key={`netbanking-section-${index}`} style={styles.OptionItemContainer}>
            <CustomTouchableOpacity style={styles.IconContainer} onPress={() => { onOptionPress(option) }} key={`option-${index}`}>
              {
                imageSource
                  ? <CustomImage source={imageSource} height={25} width={25} />
                  : <CustomText style={styles.PlaceholderOptionName}>{option.name}</CustomText>
              }
              {option.isDown ? <MaintenanceIcon /> : null}
            </CustomTouchableOpacity>
            <CustomText style={styles.BankName} numberOfLines={1}>{option.name}</CustomText>
          </View>
        )
      }

      case PaymentMethodSections.WALLET: {
        return (
          <Fragment key={index}>
            <View key={`wallet-section-${index}`} style={styles.OptionItemContainer}>
                <CustomTouchableOpacity key={index} style={styles.IconContainer} onPress={() => { onOptionPress(option) }}>
                {
                  imageSource
                    ? <CustomImage source={imageSource} height={25} width={25} />
                    : <CustomText style={styles.PlaceholderOptionName}>{option.name}</CustomText>
                }
                {option.isDown ? <MaintenanceIcon /> : null}
              </CustomTouchableOpacity>
            </View>
          </Fragment>
        )
      }

      default:
        return null
    }

  })

  return (
    <>
      <CustomText style={styles.SectionTitle}>{title}</CustomText>
      <View style={styles.Container}>
        <View style={type === PaymentMethodSections.RECOMMENDED ? null : styles.SubContainer}>{options}</View>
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
              <DashLine/>
              <CustomTouchableOpacity onPress={onMorePress} style={styles.ViewAllTextContainer}>
                <CustomText style={styles.ViewAllText}>MORE</CustomText>
                <Icon name={'more-arrow'} size={12} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
              </CustomTouchableOpacity>
            </>
          ) : null
        }
      </View>
    </>
  )
}
