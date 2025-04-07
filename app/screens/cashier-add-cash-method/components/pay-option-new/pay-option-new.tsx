import React, { Fragment } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, ProcessingFeeStrip } from '@components'
import { payOptionImageName } from '@utils'
import { PaymentMethodModes, PaymentMethodSections } from '@constants'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './pay-option-new.styles'
import { SVGS, getImage } from '@assets'
interface PayOptionProps {
  title: string
  optionList?: any
  type?: string
  showViewAll?: boolean
  blockedOption?: string[]
  onOptionPress: (option) => void
  selectedCashMethod: any
  showProcessingFees: boolean
  onMorePress?: () => void
  onInfoIconPress?: () => void
  recommendedPaymentType?: '' | PaymentMethodModes.WALLET | PaymentMethodModes.UPI | PaymentMethodModes.NETBANKING
  fluctuateOption?: string[]
  iconName: string
}

const getBlockedOptionText = (newOption) => {
  const options = [...newOption]
  const length = options?.length || 0
  if (length > 1) {
    options[length - 2] = options[length - 2] + ' and ' + options[length - 1]
    options.pop()
  }
  return options?.join(', ') || ''
}

const MaintenanceIcon = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return <CustomImage style={styles.LowSuccessRateImage} source={getImage('warning-white-border')} contentFit={'contain'} />
}

const DashLine = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.DashContainer}>
      {Array(50)
        .fill(0)
        .map((_, i) => (
          <View key={`dash-${i}`} style={styles.Dash} />
        ))}
    </View>
  )
}

export const PayOption: React.FunctionComponent<PayOptionProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const {
    title,
    optionList,
    type,
    blockedOption = [],
    showViewAll,
    onMorePress,
    onOptionPress,
    selectedCashMethod,
    onInfoIconPress,
    showProcessingFees,
    recommendedPaymentType,
    fluctuateOption = [],
    iconName
  } = props

  const singularCheckFluctuate = [...fluctuateOption]?.length > 1 ? 'are' : 'is'
  const blockedOptionTextFluctuate = getBlockedOptionText(fluctuateOption)

  const singularCheck = [...blockedOption]?.length > 1 ? 'are' : 'is'
  const blockedOptionText = getBlockedOptionText(blockedOption)
  const { paymentModesCustomIcons } = store.AppStaticConfigStore.cashierConfig
  const isSelectedMethodFluctuating  = [...fluctuateOption].includes(selectedCashMethod?.name || '')

  let finalMessage = ''
  if ([...blockedOption]?.length && !isSelectedMethodFluctuating && !selectedCashMethod?.name) {
    finalMessage = `${blockedOptionText} ${singularCheck} currently unavailable. Please choose another option to complete your payment.`
  }
  if ([...fluctuateOption]?.length && isSelectedMethodFluctuating) {
    const fluctuateMessage = `${blockedOptionTextFluctuate} ${singularCheckFluctuate} currently experiencing low success rates. We recommend using an alternative method for a smoother experience.`
    finalMessage = finalMessage ? `${finalMessage}\n\n${fluctuateMessage}` : fluctuateMessage
  }

  const showProcessingFeeStrip = onInfoIconPress && selectedCashMethod && showProcessingFees

  const renderStatusBadge = (option: ObjectType) => {
    if (option?.isDown || option?.isFluctuate) {
      return <CustomText style={styles.LowSuccessStyle}>{option.isDown ? 'Currently unavailable' : 'Low success rate'}</CustomText>
    }
    return <></>
  }

  const options = optionList?.map((option, index) => {
    const imageUrl = paymentModesCustomIcons?.[option.code]?.[isDark ? 'dark' : 'light']
    const imageSource = imageUrl ? { uri: imageUrl } : getImage(payOptionImageName(option.name, type))

    switch (type) {
      case PaymentMethodSections.RECOMMENDED: {
        const isSelected = selectedCashMethod?.code === option?.code
        return (
          <Fragment key={`recommended-section-${index}`}>
            {index !== 0 ? <DashLine /> : null}
            <CustomTouchableOpacity
              style={[
                isSelected ? styles.OptionItemContainerSelected : styles.OptionItemContainerNotSelected,
                option.isDown ? styles.disabledMethodStyle : {}
              ]}
              onPress={() => onOptionPress(option)}
              disabled={option.isDown}
            >
              <View style={styles.IconContainer}>
                <CustomImage height={30} width={30} source={getImage(option.imageId)} contentFit={'contain'} />
                {option.isDown || option.isFluctuate ? <MaintenanceIcon /> : null}
              </View>
              <CustomView style={styles.OptionTextContainer}>
                <CustomText style={styles.RecommendedText}>{option.displayName}</CustomText>
                {renderStatusBadge(option)}
              </CustomView>
              <View style={styles.FlexGap} />
              {isSelected ? <SVGS.CheckedIcon /> : null}
            </CustomTouchableOpacity>
          </Fragment>
        )
      }

      case PaymentMethodSections.UPI: {
        const isSelected = selectedCashMethod?.code === option?.code
        return (
          <View key={`upi-section-${index}`} style={styles.OptionUpiContainer}>
            <CustomTouchableOpacity
              style={[
                isSelected ? styles.UpiIconContainerSelected : styles.UpiIconContainerNotSelected,
                option.isDown ? styles.disabledMethodStyle : {}
              ]}
              onPress={() => {
                onOptionPress(option)
              }}
              disabled={option.isDown}
            >
              {imageSource
                ? (
                  <CustomImage source={imageSource} height={20} width={70} contentFit={'contain'} />
                )
                : (
                  <CustomText numberOfLines={2} style={styles.PlaceholderOptionNameUPI}>
                    {option.name}
                  </CustomText>
                )}
              {option.isDown || option.isFluctuate ? <MaintenanceIcon /> : null}
              {isSelected
                ? (
                  <View style={styles.CheckedNB}>
                    <SVGS.CheckedIcon height={20} width={20} />
                  </View>
                )
                : null}
            </CustomTouchableOpacity>
          </View>
        )
      }

      case PaymentMethodSections.NETBANKING: {
        const isSelected = selectedCashMethod?.code === option?.code
        return (
          <View key={`netbanking-section-${index}`} style={styles.OptionNBItemContainer}>
            <CustomTouchableOpacity
              style={[
                isSelected ? styles.IconContainerSelected : styles.IconContainerNotSelected,
                option.isDown ? styles.disabledMethodStyle : {}
              ]}
              onPress={() => {
                onOptionPress(option)
              }}
              disabled={option.isDown}
            >
              {imageSource
                ? (
                  <CustomImage source={imageSource} height={25} width={25} />
                )
                : (
                  <CustomText style={styles.PlaceholderOptionName}>{option.name}</CustomText>
                )}
              {option.isDown || option.isFluctuate ? <MaintenanceIcon /> : null}
              {isSelected
                ? (
                  <View style={styles.CheckedNB}>
                    <SVGS.CheckedIcon height={20} width={20} />
                  </View>
                )
                : null}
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
            <CustomTouchableOpacity
              key={`wallet-section-${index}`}
              style={[
                isSelected ? styles.OptionItemContainerSelected : styles.OptionItemContainerNotSelected,
                option.isDown ? styles.disabledMethodStyle : {}
              ]}
              onPress={() => {
                onOptionPress(option)
              }}
              disabled={option.isDown}
            >
              <View key={index} style={styles.IconContainer}>
                {imageSource
                  ? (
                    <CustomImage source={imageSource} height={25} width={25} />
                  )
                  : (
                    <CustomText style={styles.PlaceholderOptionName}>{option.name}</CustomText>
                  )}
                {option.isDown || option.isFluctuate ? <MaintenanceIcon /> : null}
              </View>
              <CustomView style={styles.OptionTextContainer}>
                <CustomText style={styles.BankName} numberOfLines={1}>
                  {option.name}
                </CustomText>
                {renderStatusBadge(option)}
              </CustomView>
              <View style={styles.FlexGap} />
              {isSelected ? <SVGS.CheckedIcon /> : null}
            </CustomTouchableOpacity>
          </Fragment>
        )
      }

      default:
        return null
    }
  })
  const getContainerStyle = (type) =>
    type === PaymentMethodSections.RECOMMENDED
      ? null
      : type === PaymentMethodSections.NETBANKING
        ? styles.SubContainerNB
        : type === PaymentMethodSections.UPI
          ? styles.SubContainerUPI
          : styles.SubContainer

  return (
    <>
      <CustomView style={styles.SectionTitleWrapper}>
        {iconName && <CustomImage source={getImage('upi_logo')} style={styles.TitleLogo} />}
        <CustomText style={styles.SectionTitle}>{title}</CustomText>
      </CustomView>
      <View style={styles.Container}>
        <View style={getContainerStyle(type)}>{options}</View>
        {
          // type: all payment modes type
          showProcessingFeeStrip
            ? (
              <ProcessingFeeStrip
                containerStyle={styles.StripContainer}
                cashMethod={
                  type === PaymentMethodSections.RECOMMENDED ? (recommendedPaymentType as PaymentMethodModes) : (type as PaymentMethodModes)
                }
                onInfoIconPress={onInfoIconPress}
              />
            )
            : null
        }
        {finalMessage
          ? (
            <View style={styles.NoteContainer}>
              <CustomText style={styles.Note}>{finalMessage}</CustomText>
            </View>
          )
          : null}

        {showViewAll
          ? (
            <>
              <DashLine />
              <CustomTouchableOpacity onPress={onMorePress} style={styles.ViewAllTextContainer}>
                <CustomText style={styles.ViewAllText}>View All</CustomText>
              </CustomTouchableOpacity>
            </>
          )
          : null}
      </View>
    </>
  )
}
