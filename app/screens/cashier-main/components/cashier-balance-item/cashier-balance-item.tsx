import React from 'react'
import { Text, View } from 'react-native'

import { CustomImage, CustomButton, CustomTouchableOpacity } from '@components'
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
            <Text numberOfLines={1} style={styles.TitleText}>{title}</Text>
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
