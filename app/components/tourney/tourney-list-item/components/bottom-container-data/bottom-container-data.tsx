import { getImage } from '@assets'
import { IconHeader } from '@components'
import { config } from '@config'
import { TOURNEY_LIST_STATUS, TOURNEY_LISTING_STATUS, TourneyDetailsTabName } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'

import { appendTextForSingular, convertNumberToCommasKLC, getSuperScript, images } from '@utils'
import React, { FC, JSX, memo, useCallback } from 'react'
import { View } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'

import { CustomFastText, CustomImage } from '../../../../custom-native-components'
import { makeStyles } from '../../tourney-list-item.styles'
import { TOURNAMENT_TYPE_MAP } from '@services'

interface IFirstPrizeTicketProps {
  prize: number | string | boolean
  isMultiDay: boolean
}

const FirstPrizeTicket: FC<IFirstPrizeTicketProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { prize, isMultiDay } = props

  if (isMultiDay) return null

  return (
    <>
      {Number(prize) > 1
        ? (
          <View style={styles.MultipleTicketsContainer}>
            <CustomFastText style={styles.FirstPrizeTicketText}>1</CustomFastText>
            <CustomFastText style={styles.FirstPrizeTicketSuperScriptText}>st</CustomFastText>
            <CustomFastText style={styles.FirstPrizeTicketText}>{` - ${prize}`}</CustomFastText>
            <CustomFastText style={styles.FirstPrizeTicketSuperScriptText}>{getSuperScript(Number(prize))}</CustomFastText>
          </View>
        )
        : (
          <CustomImage style={styles.FirstPrizeIcon} source={getImage('first_rank_icon_yellow_fill')} />
        )}
      <CustomImage source={getImage('tournament_icon_satellite')} style={styles.FirstPrizeTicketIcon} />
    </>
  )
}

const FirstPrizeAmount = ({ firstRankPrize, isPoints, showImage }): JSX.Element | null => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  if (!firstRankPrize) return null

  return (
    <>
      {
        !showImage && <CustomImage style={styles.FirstPrizeIcon} source={getImage('first_rank_icon_yellow_fill')} />
      }

      <CustomFastText style={[styles.FirstPrizeText, showImage && styles.MarginLeft]}>{`${isPoints ? '' : '₹'}${convertNumberToCommasKLC(firstRankPrize, false, true, true)}${isPoints ? ' (pts)' : ''}`}</CustomFastText>
    </>
  )
}

export const FeaturedIcon = (): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.FeaturedContainer}>
      <View style={styles.RibbonLower} />
      <CustomImage source={images.image_ribbon_upper} style={styles.RibbonUpper} />
      <CustomFastText style={styles.FeaturedText}>{translate('tourney.featured')}</CustomFastText>
    </View>
  )
}

interface INGEDebugInfoProps {
  tourney: TourneyType
}

export const NGEDebugInfo: FC<INGEDebugInfoProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { tourney } = props

  return (
    <View style={styles.NGEBetaInfoContainer}>
      <CustomFastText style={styles.NGEBetaInfoText} numberOfLines={1}>
        {`${tourney.lobbyName}`}
      </CustomFastText>
      <CustomFastText style={styles.NGEBetaInfoText} numberOfLines={1}>
        {`${tourney?.serverUrl?.split(';')[0]?.split('.')[0]}`}
      </CustomFastText>
    </View>
  )
}

const getTimeHelperText = (completionTime: number, timeHelperTemplate: string, timeHelperTemplateReplaceKey: string): string => {
  if (completionTime && timeHelperTemplate && timeHelperTemplateReplaceKey && timeHelperTemplate.includes(timeHelperTemplateReplaceKey)) {
    let timeHelperDuration = appendTextForSingular(completionTime, 'min', 's')
    if (completionTime >= 60) {
      const hrs = Math.round(completionTime / 60)
      timeHelperDuration = appendTextForSingular(hrs, 'hr', 's')
    }

    if (timeHelperDuration) {
      return timeHelperTemplate.replace(timeHelperTemplateReplaceKey, timeHelperDuration)
    }
  }
  return ''
}

interface ITimeHelperProps {
  testID: string
  timeHelperText: string
}

const TimeHelper: FC<ITimeHelperProps> = (props) => {
  const { testID, timeHelperText = '' } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (timeHelperText) {
    return (
      <View style={styles.TimeHelperTextContainer}>
        <CustomFastText testID={`${testID}-footer-right`} style={styles.TimeHelperText}>
          {timeHelperText}
        </CustomFastText>
      </View>
    )
  }
  return null
}

interface ISatellitesProps {
  testID: string
  satelliteText: string
  tourney: TourneyType
  onPress: (tourney: TourneyType, initialTabName?: TourneyDetailsTabName) => void
}

const Satellites: FC<ISatellitesProps> = (props) => {
  const { testID, onPress, tourney, satelliteText = '' } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const onArrowPress = useCallback((): void => {
    onPress(tourney, TourneyDetailsTabName.SatellitesTab)
  }, [tourney, onPress])

  if (satelliteText) {
    return (
      <TouchableOpacity style={styles.SatelliteTextContainer} onPress={onArrowPress} activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
        <CustomFastText testID={`${testID}-footer-right`} style={styles.TimeHelperText}>
          {satelliteText}
        </CustomFastText>
        <IconHeader icon={'header-back'} size={16} color={isDark ? colors.palette.greyA2 : colors.palette.grey34} style={styles.Arrow} />
      </TouchableOpacity>
    )
  }
  return null
}

interface BottomContainerDataProps {
  prize: number | string | boolean
  testID: string
  isNewListing?: boolean
  tourney: TourneyType
  onPress: (tourney: TourneyType, initialTabName?: TourneyDetailsTabName) => void
  dimmed?: boolean
}

const BottomContainerDataComponent: FC<BottomContainerDataProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { timeHelperTemplate = '', timeHelperTemplateReplaceKey = '' } = store.AppStaticConfigStore.tournamentConfig

  const { prize, testID, isNewListing = false, tourney, onPress, dimmed } = props

  const { status = 0, firstRankPrize, isPrizeTicket, completionTime, isMultiDay = false, satelliteCount = 0, isFinalDay = false } = tourney

  const STATUS_ENUM = isNewListing ? TOURNEY_LISTING_STATUS : TOURNEY_LIST_STATUS
  const isRightTextAllowed = [STATUS_ENUM.ANNOUNCED, STATUS_ENUM.REGISTERING].includes(status)

  const satelliteText: string =
    isRightTextAllowed && satelliteCount > 0 ? `${satelliteCount} ${isFinalDay ? 'qualifier' : 'satellite'}${satelliteCount > 1 ? 's' : ''}` : ''

  const timeHelperText = isRightTextAllowed ? getTimeHelperText(Number(completionTime || 0), timeHelperTemplate, timeHelperTemplateReplaceKey) : ''
  const isPSLTourney = tourney?.tournamentType === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT

  return (
    <View style={styles.CardBottomContainer}>
      <View testID={`${testID}-footer-left`} style={styles.CardBottomFirstPrize}>
        {isPrizeTicket && !dimmed
          ? <FirstPrizeTicket prize={prize} isMultiDay={isMultiDay} />
          : <FirstPrizeAmount firstRankPrize={firstRankPrize} isPoints={isPSLTourney} showImage={dimmed}/>
        }
      </View>
      <View testID={`${testID}-footer-right`} style={styles.CardBottomRightContainer}>
        <TimeHelper timeHelperText={timeHelperText} testID={testID} />
        {(timeHelperText && satelliteText)
          ? <View style={styles.SeparatorView} />
          : null
        }
        <Satellites tourney={tourney} satelliteText={satelliteText} onPress={onPress} testID={testID} />
      </View>
    </View>
  )
}

export const BottomContainerData = memo(BottomContainerDataComponent)
