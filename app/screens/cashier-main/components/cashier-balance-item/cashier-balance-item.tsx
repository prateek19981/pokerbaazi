import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomButton, CustomTouchableOpacity, CustomText } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { CashierBalanceItemProps } from './cashier-balance-item.props'
import { makeStyles } from './cashier-balance-item.styles'

export const CashierBalanceItem: React.FunctionComponent<CashierBalanceItemProps> = (props) => {
  const {
    title,
    value,
    isRealMoney,
    actionButtonLabel,
    isActionButtonDisabled,
    TitleSvg,
    note,
    containerStyle,
    onActionButtonPress,
    onInfoIconPress,
    expiryText,
    titlePng
  } = props

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  return (
    <View style={[styles.Container, containerStyle]}>
      <View style={styles.SubContainer}>

        <View style={styles.TitleContainer}>
          <CustomTouchableOpacity style={styles.Title} onPress={onInfoIconPress} >
            {
              TitleSvg
                ? <TitleSvg style={styles.TitleIcon} />
                : <CustomImage style={styles.TitleIcon} source={titlePng ? images[titlePng] : images['image_chip']} />
            }
            <CustomText numberOfLines={1} style={styles.TitleText}>{title}</CustomText>
            <CustomImage style={styles.InfoIcon} source={images['image_info']} />
          </CustomTouchableOpacity>

          <View style={styles.ActionButtonContainer}>
            {
              !!actionButtonLabel && (
                <CustomButton
                  containerStyle={isActionButtonDisabled && styles.DisabledButton}
                  onPress={onActionButtonPress}
                  title={actionButtonLabel}
                />
              )
            }
          </View>
        </View>
        <CustomText style={styles.ValueText}>
          {`${isRealMoney ? '\u20B9' : ''}${convertNumberToCommasKLC(value, false, true)}`}
        </CustomText>
      </View>
      {
        !!note &&
        <View style={styles.NoteContainer}>
          <CustomText style={styles.NoteBold}>{translate('cashier.note')}</CustomText>
          {!!note && <CustomText style={styles.Note}>{note}</CustomText>}
          {!!(note && expiryText) && <CustomText style={styles.Note}> | </CustomText>}
          {!!expiryText && <CustomText style={styles.ExpiryText}>{expiryText}</CustomText>}
        </View>
      }
    </View>
  )
}
