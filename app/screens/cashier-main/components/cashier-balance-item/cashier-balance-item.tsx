import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomPressable, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { CashierBalanceItemProps } from './cashier-balance-item.props'
import { makeStyles } from './cashier-balance-item.styles'
import { getImage } from '@assets'

export const CashierBalanceItem: React.FunctionComponent<CashierBalanceItemProps> = (props) => {
  const {
    title,
    value,
    isRealMoney,
    actionButtonLabel,
    isActionButtonDisabled,
    note,
    containerStyle,
    onActionButtonPress,
    onInfoIconPress,
    expiryText,
    titlePng,
    icon
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={[styles.Container, containerStyle]}>
      <View style={styles.SubContainer}>
        {
          icon
            ? <View style={styles.CardIconOffsetContainer}><Icon name={icon} size={35} style={styles.IconContainer} /></View>
            : <CustomImage style={styles.TitleIcon} source={titlePng ? getImage(titlePng) : getImage('image_chip')} />
        }
        <View style={styles.TitleContainer}>
          <CustomText style={styles.ValueText}>
            {`${isRealMoney ? '\u20B9' : ''}${convertNumberToCommasKLC(value, false, true)}`}
          </CustomText>
          <CustomTouchableOpacity style={styles.Title} onPress={onInfoIconPress} >
            <CustomText numberOfLines={1} style={styles.TitleText}>{title}</CustomText>
            <Icon name={'info-icon-cashier'} size={16} style={styles.InfoIcon} color={colors.palette.greyA2} />
          </CustomTouchableOpacity>

        </View>
        <View style={styles.ActionButtonContainer}>
          {
            !!actionButtonLabel && (
              <CustomPressable
                useRn={true}
                style={isActionButtonDisabled ? { ...styles.ButtonContainer, ...styles.DisabledButton } : styles.ButtonContainer}
                onPress={onActionButtonPress}
              >
                <CustomText style={styles.ButtonText}>{actionButtonLabel}</CustomText>
              </CustomPressable>
            )
          }
        </View>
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
