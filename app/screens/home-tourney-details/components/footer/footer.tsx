import React from 'react'
import { View } from 'react-native'

import { CustomLinearGradient, CustomLottieView, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './footer.styles'
import { translate } from '@translate'
import { FooterProps } from './footer.props'
import { TourneyDetailsPresets } from '@constants'
import { SatelliteNudge } from '../sattelite-nudge/sattelite-nudge'
import BreakLottie from '../../assets/alarm-clock.json'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

export const Footer: React.FunctionComponent<FooterProps> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { shouldShowTicketAvailability, buttonDetails, onButtonPress, buttonDisabled, canUserRegister, isUserError, isBonusChipsAllowed, isBreak = true, buyIn, showMainSatelliteNudge = false } = props
  const totalBuyIn = convertNumberToCommasKLC(Number(buyIn), true, false, true)

  const buttonLabel = `${buttonDetails?.label} `

  const isAllottingSeat = isBreak && buttonDetails?.label === TourneyDetailsPresets[7].label

  const breakText = isAllottingSeat
    ? 'Tournament is currently on a break. Seat will be allotted after the break ends'
    : 'Tournament is currently on a break'

  return (
    <>
      {showMainSatelliteNudge ? <SatelliteNudge /> : null}
      {isBreak
        ? <CustomLinearGradient
          colors={[colors.palette.redAE, colors.palette.redC2, colors.palette.redC6B]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.BreakContainer}
        >
          <CustomLottieView style={styles.BreakIcon} source={BreakLottie} loop={true} autoPlay={true} speed={0.2} />
          <CustomText style={styles.BreakText}>{breakText}</CustomText>
        </CustomLinearGradient>
        : null
      }
      <View style={styles.Footer}>
        {buttonDetails ?
          (
            <CustomTouchableOpacity
              testID='games-lobby-tournaments-detail-footer-right-button'
              style={[styles.ButtonTriggerTableContainer, { backgroundColor: isUserError ? colors.palette.greyE9E : buttonDetails.backgroundColor }]}
              onPress={onButtonPress}
              disabled={buttonDisabled || isUserError}
            >
              <CustomText style={styles.ButtonTriggerTableText}>
                {buttonLabel}
                {canUserRegister
                  ? <CustomText style={[styles.ButtonTriggerBuyin, shouldShowTicketAvailability && styles.ButtonTriggerBuyinStrike]}>₹{totalBuyIn}</CustomText>
                  : null
                }
                {shouldShowTicketAvailability && canUserRegister
                  ? <CustomText style={[styles.ButtonTriggerBuyin, styles.ButtonTriggerBuyinFreeTicket]}> Free</CustomText>
                  : null
                }
              </CustomText>
              {!buttonDisabled ? <Icon name={'ios-arrow-forward'} style={styles.ArrowIcon} size={16} color={colors.palette.white} /> : null}
            </CustomTouchableOpacity>
          )
          : null}
        {(canUserRegister && !isBonusChipsAllowed)
          ? (
            <CustomText style={styles.BonusNotAllowedText}>{translate('tourney.promoBalanceNotAllowed')}</CustomText>
          )
          : null}
      </View>
    </>
  )
}
