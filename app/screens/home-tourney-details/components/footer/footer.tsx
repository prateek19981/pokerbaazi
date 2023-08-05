import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomPressable, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { appendTextForSingular, images } from '@utils'
import { useTheme } from '@theme'
import { makeStyles } from './footer.styles'
import { translate } from '@translate'
import { FooterProps } from './footer.props'

export const Footer: React.FunctionComponent<FooterProps> = (props: FooterProps) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { satelliteTourneyCount, onSatellitePress, shouldShowTicketAvailability, buttonDetails, onButtonPress, buttonDisabled, canUserRegister, isBonusChipsAllowed } = props
  return (
    <View style={styles.Footer}>
      <View style={styles.FooterLeftContainer}>
        {satelliteTourneyCount > 0 ? (
          <CustomTouchableOpacity
            style={styles.SatellitesButton}
            disabled={!satelliteTourneyCount}
            onPress={onSatellitePress}
          >
            <CustomImage source={images['image_satellites']} style={styles.SatellitesIconStyle} />
            <CustomText style={styles.SatellitesText}>{appendTextForSingular(satelliteTourneyCount, 'Satellite', 's')}</CustomText>
          </CustomTouchableOpacity>
        ) : null}
        {shouldShowTicketAvailability ? (
          <View style={styles.SatellitesButton}>
            <CustomImage source={images['image_satellite_icon']} style={styles.SatellitesIconStyle} />
            <CustomText style={styles.SatellitesText}>Ticket Available</CustomText>
          </View>
        ) : null}
      </View>
      <View style={styles.FooterRightContainer}>
        {buttonDetails ? (
          <CustomPressable
            testID='games-lobby-tournaments-detail-footer-right-button'
            animated={true}
            style={[styles.ButtonTriggerTableContainer, { backgroundColor: buttonDetails.backgroundColor }]}
            onPress={onButtonPress}
            disabled={buttonDisabled}
          >
            <CustomText style={styles.ButtonTriggerTableText}>{buttonDetails.label}</CustomText>
            {!buttonDisabled ? <Icon name={'ios-arrow-forward'} size={16} color={colors.palette.white} /> : null}
          </CustomPressable>
        ) : null}
        {(canUserRegister && !isBonusChipsAllowed) ? (
          <CustomText style={styles.BonusNotAllowedText}>{translate('tourney.promoBalanceNotAllowed')}</CustomText>
        ) : null}
      </View>
    </View>
  )
}
