import React, { Fragment } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, ProcessingFeeStrip } from '@components'
import { images, payOptionImageName } from '@utils'
import { PaymentMethodModes, PaymentMethodSections } from '@constants'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './pay-option-new.styles'
import Checked from './assets/checked.svg'
interface PayOptionProps {
  title: string
  optionList?: any
  type?: string
  showViewAll?: boolean
  blockedOption?: string[]
  onOptionPress: (option) => void
  selectedCashMethod:any
  showProcessingFees: boolean
  onMorePress?: () => void
  onInfoIconPress?:()=> void
  recommendedPaymentType?: "" | PaymentMethodModes.WALLET | PaymentMethodModes.UPI | PaymentMethodModes.NETBANKING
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
  return <CustomImage style={styles.LowSuccessRateImage} source={images['image_maintenance_icon']} contentFit={'contain'} />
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

  const { title, optionList, type, blockedOption = [], showViewAll, onMorePress, onOptionPress, selectedCashMethod, onInfoIconPress, showProcessingFees, recommendedPaymentType } = props
  const singularCheck = ([...blockedOption] || [])?.length > 1 ? 'are' : 'is'
  const blockedOptionText = getBlockedOptionText(blockedOption)

  const { paymentModesCustomIcons } = store.AppStaticConfigStore.cashierConfig

  const showProcessingFeeStrip = onInfoIconPress && selectedCashMethod && showProcessingFees

  const options = optionList?.map((option, index) => {

    const imageUrl = paymentModesCustomIcons?.[option.code]?.[isDark ? 'dark' : 'light']
    const imageSource = imageUrl ? { uri: imageUrl } : images[payOptionImageName(option.name, type)]

    switch (type) {
      case PaymentMethodSections.RECOMMENDED: {
        const isSelected = selectedCashMethod?.code === option?.code
        return (
          <Fragment key={`recommended-section-${index}`}>
            {index !== 0 ? <DashLine /> : null}
            <CustomTouchableOpacity
            style={isSelected ? styles.OptionItemContainerSelected : styles.OptionItemContainerNotSelected}
            onPress={() => onOptionPress(option)}>
              <View style={styles.IconContainer}>
                <CustomImage height={30} width={30} source={images[option.imageId]} contentFit={'contain'} />
                {option.isDown ? <MaintenanceIcon /> : null}
              </View>
              <CustomText style={styles.RecommendedText}>{option.displayName}</CustomText>
              <View style={styles.FlexGap}/>
              {isSelected ? <Checked /> : null}
            </CustomTouchableOpacity>
            {/* {index < optionList.length - 1 ? <DashLine /> : null} */}
          </Fragment>
        )
      }

      case PaymentMethodSections.UPI: {
        const isSelected = selectedCashMethod?.code === option?.code
        return (
          <View key={`upi-section-${index}`} style={styles.OptionUpiContainer}>
            <CustomTouchableOpacity style={isSelected ? styles.UpiIconContainerSelected : styles.UpiIconContainerNotSelected} onPress={() => { onOptionPress(option) }}>
              {
                imageSource
                  ? <CustomImage source={imageSource} height={20} width={70} contentFit={'contain'}/>
                  : <CustomText numberOfLines={2} style={ styles.PlaceholderOptionNameUPI}>{option.name}</CustomText>
              }
              {option.isDown ? <MaintenanceIcon /> : null}
              {isSelected ? (
                <View style={styles.CheckedNB}>
                  <Checked height={20} width={20} />
                </View>
              ) : null}
            </CustomTouchableOpacity>
          </View>
        )
      }

      case PaymentMethodSections.NETBANKING: {
        const isSelected = selectedCashMethod?.code === option?.code
        return (
          <View key={`netbanking-section-${index}`} style={styles.OptionNBItemContainer}>
            <CustomTouchableOpacity
              style={isSelected ? styles.IconContainerSelected : styles.IconContainerNotSelected}
              onPress={() => {
                onOptionPress(option)
              }}
            >
              {imageSource ? (
                <CustomImage source={imageSource} height={25} width={25} />
              ) : (
                  <CustomText style={styles.PlaceholderOptionName}>{option.name}</CustomText>
              )}
              {option.isDown ? <MaintenanceIcon /> : null}
              {isSelected ? (
                <View style={styles.CheckedNB}>
                  <Checked height={20} width={20} />
                </View>
              ) : null}
            </CustomTouchableOpacity>
            <CustomText style={styles.BankNameNB} numberOfLines={1}>
              {option.name}
            </CustomText>
          </View>
        )
      }

      case PaymentMethodSections.WALLET: {
        const isSelected = selectedCashMethod?.code === option?.code
        return (
          <Fragment key={index}>
             {index !== 0 ? <DashLine /> : null}
            <CustomTouchableOpacity key={`wallet-section-${index}`} style={isSelected ? styles.OptionItemContainerSelected : styles.OptionItemContainerNotSelected}
              onPress={() => { onOptionPress(option) }}>
                <View key={index} style={styles.IconContainer} >
                {
                  imageSource
                    ? <CustomImage source={imageSource} height={25} width={25} />
                    : <CustomText style={styles.PlaceholderOptionName}>{option.name}</CustomText>
                }
                {option.isDown ? <MaintenanceIcon /> : null}
              </View>
              <CustomText style={styles.BankName} numberOfLines={1}>
                {option.name}
              </CustomText>
              <View style={styles.FlexGap}/>
              {isSelected ? <Checked /> : null}
            </CustomTouchableOpacity>
          </Fragment>
        )
      }

      default:
        return null
    }

  })
  const getContainerStyle = (type) => {
    return type === PaymentMethodSections.RECOMMENDED
      ? null
      : type === PaymentMethodSections.NETBANKING
        ? styles.SubContainerNB
        : type === PaymentMethodSections.UPI
          ? styles.SubContainerUPI
          : styles.SubContainer

  }

  return (
    <>
      <CustomText style={styles.SectionTitle}>{title}</CustomText>

      <View style={styles.Container}>
        <View style={getContainerStyle(type)}>
          {options}
          </View>
        {
          // type: all payment modes type
          showProcessingFeeStrip ? <ProcessingFeeStrip containerStyle={styles.StripContainer} cashMethod = { type === PaymentMethodSections.RECOMMENDED ? recommendedPaymentType as PaymentMethodModes : type as PaymentMethodModes} onInfoIconPress={onInfoIconPress}/>
            : null
        }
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
                <CustomText style={styles.ViewAllText}>View All</CustomText>
                {/* <Icon name={'more-arrow'} size={12} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/> */}
              </CustomTouchableOpacity>
            </>
          ) : null
        }
      </View>
    </>
  )
}
