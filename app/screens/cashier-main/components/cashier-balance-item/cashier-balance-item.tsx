import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { CustomImage, CustomButton } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { translate } from '@translate'
import { config } from '@config'

import { CashierBalanceItemProps } from './cashier-balance-item.props'
import { makeStyles } from './cashier-balance-item.styles'
import { useTheme } from '@theme'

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
    expiryText
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors)

  return (
    <View style={[styles.Container, containerStyle]}>
      <View style={styles.SubContainer}>

        <View style={styles.TitleContainer}>
          <TouchableOpacity style={styles.Title} onPress={onInfoIconPress} activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
            {
              TitleSvg
                ? <TitleSvg style={styles.TitleIcon} />
                : <CustomImage style={styles.TitleIcon} source={images['image_chip']} />
            }
            <Text numberOfLines={1} style={styles.TitleText}>{title}</Text>
            <CustomImage style={styles.InfoIcon} source={images['image_info']} />
          </TouchableOpacity>

          <View style={styles.ActionButtonContainer}>
            {
              !!actionButtonLabel && (
                <CustomButton
                  style={isActionButtonDisabled && styles.DisabledButton}
                  onPress={onActionButtonPress}
                  label={actionButtonLabel}
                />
              )
            }
          </View>
        </View>
        <Text style={styles.ValueText}>
          {`${isRealMoney ? '\u20B9' : ''}${convertNumberToCommasKLC(value, false, true)}`}
        </Text>
      </View>
      {
        !!note &&
        <View style={styles.NoteContainer}>
          <Text style={styles.NoteBold}>{translate('cashier.note')}</Text>
          {!!note && <Text style={styles.Note}>{note}</Text>}
          {!!(note && expiryText) && <Text style={styles.Note}> | </Text>}
          {!!expiryText && <Text style={styles.ExpiryText}>{expiryText}</Text>}
        </View>
      }
    </View>
  )
}
