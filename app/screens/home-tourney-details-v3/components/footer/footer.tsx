import { getImage, Lotties } from '@assets'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

import {
  CustomFastText,
  CustomImage,
  CustomLinearGradient,
  CustomLottieView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  StateRestrictNudge
} from '@components'
import { TOURNEY_DETAILS_STATUS, TOURNEY_LIST_STATUS, TourneyDetailsPresets, TTourneyDetailsPreset } from '@constants'
import { useTheme } from '@theme'
import { translate } from '@translate'
import React, { FC } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { makeStyles } from './footer.styles'
import { useStores } from '@models'

interface IBubbleProtectionComponentProps {
  tournamentStatus: number
  showBubbleProtectionModal: () => void
  isBubbleProtectionAllowed: boolean
}

const BubbleProtectionComponent: FC<IBubbleProtectionComponentProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { tournamentStatus = -1, showBubbleProtectionModal, isBubbleProtectionAllowed = false } = props

  if (tournamentStatus === TOURNEY_LIST_STATUS.REGISTERING && isBubbleProtectionAllowed) {
    return (
      <CustomTouchableOpacity style={styles.BubbleProtectionContainer} onPress={showBubbleProtectionModal}>
        <CustomImage source={getImage('bubble_icon_protection_offer')} style={styles.BubbleProtectionImage} />
      </CustomTouchableOpacity>
    )
  }
  return null
}

interface FooterProps {
  shouldShowTicketAvailability: boolean
  buttonDetails: TTourneyDetailsPreset
  onButtonPress: () => void
  canUserRegister: boolean
  isBonusChipsAllowed: boolean
  isBreak?: boolean
  buyIn?: number
  isUserError?: boolean
  isTicketOnly?: boolean
  showBubbleProtectionModal: () => void
  isBubbleProtectionAllowed: boolean
  tournamentStatus: number
  isLoading?: boolean
  hasStatusError?: boolean
  isFreeroll?: boolean
  tourneyStartTimestamp: number
  isLateReg: boolean
  isMultiDayFinalTourney?: boolean
  isUserRegistered?: boolean
}

export const Footer: React.FunctionComponent<FooterProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const {
    showBubbleProtectionModal,
    tournamentStatus = -1,
    isBubbleProtectionAllowed = false,
    shouldShowTicketAvailability,
    buttonDetails,
    onButtonPress,
    canUserRegister,
    isUserError,
    isBonusChipsAllowed,
    isBreak = true,
    buyIn,
    isTicketOnly = false,
    isLoading = false,
    hasStatusError = false,
    tourneyStartTimestamp = 0,
    isLateReg = false,
    isMultiDayFinalTourney = false
  } = props

  const totalBuyIn = convertNumberToCommasKLC(Number(buyIn), true, false, true)

  const buttonLabel = `${buttonDetails?.label} `

  const isAllottingSeat = isBreak && buttonDetails?.label === TourneyDetailsPresets[TOURNEY_DETAILS_STATUS.ALLOTING_SEAT].label

  const stateRestrictionInfo = canUserRegister
    ? store.AppStateStore.getUserStateRestrictedInfo('TOURNAMENT_LOBBY', tourneyStartTimestamp, isLateReg)
    : {
      nudgeVisible: false,
      title: '',
      subTitle: '',
      isRestricted: false
    }

  const restrictionNudgeVisible = stateRestrictionInfo?.nudgeVisible
  const isRestricted = stateRestrictionInfo?.isRestricted

  const breakText: string = isAllottingSeat
    ? 'Tournament is currently on a break. Seat will be allotted after the break ends'
    : 'Tournament is currently on a break'

  const isPaused = tournamentStatus === TOURNEY_LIST_STATUS.PAUSED
  const pauseText = store.AppStaticConfigStore?.tournamentConfig?.tournamentPauseFooterLabel ?? ''

  if (isLoading || hasStatusError) {
    return (
      <CustomView style={styles.Footer}>
        <CustomTouchableOpacity
          disabled={isLoading}
          style={[styles.ButtonTriggerTableContainer, styles.retryBackgroundContainer]}
          onPress={onButtonPress}
        >
          {isLoading
            ? (
              <ActivityIndicator size={'small'} color={colors.palette.black212} />
            )
            : (
              <>
                <Icon style={styles.retryIcon} name="refresh" size={24} color={colors.palette.black212} />
                <CustomFastText style={styles.retryText}>{'Retry'}</CustomFastText>
              </>
            )}
        </CustomTouchableOpacity>
      </CustomView>
    )
  }

  return (
    <>
      {isBreak || isPaused
        ? (
          <CustomLinearGradient
            colors={[colors.palette.redAE, colors.palette.redC2, colors.palette.redC6B]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.BreakContainer}
          >
            {isPaused ? <CustomImage style={styles.PauseIcon} source={getImage('stop_watch')} /> : <CustomLottieView style={styles.BreakIcon} source={Lotties.AlarmClock} loop={true} autoPlay={true} speed={0.2} />}
            <CustomFastText style={styles.BreakText}>{isPaused ? pauseText : breakText}</CustomFastText>
          </CustomLinearGradient>
        )
        : null}

      <View style={[styles.FooterContainer, { backgroundColor: colors.palette.green036 }]}>
        {restrictionNudgeVisible && (
          <StateRestrictNudge
            title={stateRestrictionInfo?.title}
            subTitle={stateRestrictionInfo?.subTitle}
            isRestricted={stateRestrictionInfo?.isRestricted}
            style={stateRestrictionInfo?.isRestricted ? styles.RestrictionNudge : styles.WarningNudge}
          />
        )}

        <View style={styles.Footer}>
          {buttonDetails
            ? (
              <>
                <BubbleProtectionComponent
                  isBubbleProtectionAllowed={isBubbleProtectionAllowed}
                  showBubbleProtectionModal={showBubbleProtectionModal}
                  tournamentStatus={tournamentStatus}
                />
                <CustomTouchableOpacity
                  testID="games-lobby-tournaments-detail-footer-right-button"
                  style={[
                    styles.ButtonTriggerTableContainer,
                    { backgroundColor: isUserError || isRestricted ? colors.palette.greyE9E : buttonDetails.backgroundColor }
                  ]}
                  onPress={onButtonPress}
                  disabled={buttonDetails.disabled || isUserError || isRestricted}
                >
                  <CustomText style={[styles.ButtonTriggerTableText, { color: buttonDetails?.label === TourneyDetailsPresets[TOURNEY_DETAILS_STATUS.MULTIDAY_QUALIFIED].label ? colors.palette.greenB5D : colors.palette.white }]}>
                    {buttonLabel}
                    {canUserRegister && !isTicketOnly
                      ? (
                        <CustomText style={[styles.ButtonTriggerBuyin, shouldShowTicketAvailability && styles.ButtonTriggerBuyinStrike]}>
                          ₹{totalBuyIn}
                        </CustomText>
                      )
                      : null}
                    {shouldShowTicketAvailability && canUserRegister && !isTicketOnly
                      ? (
                        <CustomText style={[styles.ButtonTriggerBuyin, styles.ButtonTriggerBuyinFreeTicket]}> Free</CustomText>
                      )
                      : null}
                  </CustomText>
                  {!buttonDetails.disabled && !isMultiDayFinalTourney
                    ? (
                      <Icon name={'ios-arrow-forward'} style={styles.ArrowIcon} size={16} color={colors.palette.white} />
                    )
                    : null}
                </CustomTouchableOpacity>
              </>
            )
            : null}
          {canUserRegister && !isBonusChipsAllowed && !isTicketOnly && !isRestricted
            ? (
              <CustomFastText style={styles.BonusNotAllowedText}>{translate('tourney.promoBalanceNotAllowed')}</CustomFastText>
            )
            : null}
        </View>
      </View>
    </>
  )
}
