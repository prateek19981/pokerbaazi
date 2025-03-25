import { Lotties } from '@assets'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

import { CustomFastText, CustomLinearGradient, CustomLottieView, CustomTouchableOpacity, Icon, StateRestrictNudge } from '@components'
import { TourneyDetailsPresets, TTourneyDetailsPreset } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import React from 'react'
import { View } from 'react-native'
import { SatelliteNudge } from '../sattelite-nudge/sattelite-nudge'
import { makeStyles } from './footer.styles'

interface FooterProps {
  shouldShowTicketAvailability: boolean
  buttonDetails: TTourneyDetailsPreset
  onButtonPress: () => Promise<void>
  buttonDisabled: boolean
  canUserRegister: boolean
  isBonusChipsAllowed: boolean
  isBreak?: boolean
  buyIn?: number
  isUserError?: boolean
  showMainSatelliteNudge?: boolean
}

export const Footer: React.FunctionComponent<FooterProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const {
    shouldShowTicketAvailability,
    buttonDetails,
    onButtonPress,
    buttonDisabled,
    canUserRegister,
    isUserError,
    isBonusChipsAllowed,
    isBreak = true,
    buyIn,
    showMainSatelliteNudge = false
  } = props
  const totalBuyIn = convertNumberToCommasKLC(Number(buyIn), true, false, true)

  const buttonLabel = `${buttonDetails?.label} `

  const isAllottingSeat = isBreak && buttonDetails?.label === TourneyDetailsPresets[7].label

  const breakText: string = isAllottingSeat
    ? 'Tournament is currently on a break. Seat will be allotted after the break ends'
    : 'Tournament is currently on a break'

  const stateRestrictionInfo = buyIn ? store.AppStateStore.getUserStateRestrictedInfo('TOURNAMENT_LOBBY') : {}
  const isRestrictionAllowed =  stateRestrictionInfo?.nudgeVisible
  const buyInDisabled = buttonDisabled || isUserError || (isRestrictionAllowed && stateRestrictionInfo?.isRestricted)

  return (
    <>
      {showMainSatelliteNudge ? <SatelliteNudge /> : null}
      {isBreak
        ? (
          <CustomLinearGradient
            colors={[colors.palette.redAE, colors.palette.redC2, colors.palette.redC6B]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.BreakContainer}
          >
            <CustomLottieView style={styles.BreakIcon} source={Lotties.AlarmClock} loop={true} autoPlay={true} speed={0.2} />
            <CustomFastText style={styles.BreakText}>{breakText}</CustomFastText>
          </CustomLinearGradient>
        )
        : null}
      <View style={[styles.Footer, isRestrictionAllowed && (stateRestrictionInfo?.isRestricted ? styles.FooterRestricted : styles.FooterWarning)] }>
        {isRestrictionAllowed && <StateRestrictNudge title={stateRestrictionInfo?.title} subTitle={stateRestrictionInfo?.subTitle} isRestricted={stateRestrictionInfo?.isRestricted} style={stateRestrictionInfo?.isRestricted ? styles.RestrictionNudge : styles.WarningNudge}/>}
        {buttonDetails
          ? (
            <CustomTouchableOpacity
              testID='games-lobby-tournaments-detail-footer-right-button'
              style={[styles.ButtonTriggerTableContainer, { backgroundColor: isUserError ? colors.palette.greyE9E : buttonDetails.backgroundColor }, stateRestrictionInfo?.isRestricted && styles.ButtonTriggerTableContainerDisabled]}
              onPress={onButtonPress}
              disabled={buyInDisabled}
            >
              <CustomFastText style={styles.ButtonTriggerTableText}>
                {buttonLabel}
                {canUserRegister
                  ? (
                    <CustomFastText style={[styles.ButtonTriggerBuyin, shouldShowTicketAvailability && styles.ButtonTriggerBuyinStrike]}>
                      ₹{totalBuyIn}
                    </CustomFastText>
                  )
                  : null}
                {shouldShowTicketAvailability && canUserRegister
                  ? (
                    <CustomFastText style={[styles.ButtonTriggerBuyin, styles.ButtonTriggerBuyinFreeTicket]}> Free</CustomFastText>
                  )
                  : null}
              </CustomFastText>
              {!buttonDisabled ? <Icon name={'ios-arrow-forward'} style={styles.ArrowIcon} size={16} color={colors.palette.white} /> : null}
            </CustomTouchableOpacity>
          )
          : null}
        {(canUserRegister && !isBonusChipsAllowed)
          ? (
            <CustomFastText style={styles.BonusNotAllowedText}>{translate('tourney.promoBalanceNotAllowed')}</CustomFastText>
          )
          : null}
      </View>
    </>
  )
}
