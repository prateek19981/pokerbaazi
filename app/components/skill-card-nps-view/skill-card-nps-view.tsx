import { CareerStatsFilterTypeYear } from '@baazi-games/js-api-services'
import { useNavigation } from '@react-navigation/native'
import { memo } from 'react'
import { getImage, Lotties } from '@assets'
import { useStores } from '@models'
import { UserCareerStatsData } from '@services'
import { darkColors as defaultDarkColors, useTheme } from '@theme'
import { translate } from '@translate'

import {
  addCommasToNumber,
  convertNumberToCommasKLC,
  getPercentage, TRACK_EVENTS, trackEventCleverTap
} from '@utils'
import React, {
  FC,
  forwardRef,
  Fragment,
  ReactElement,
  Ref,
  useMemo
} from 'react'

import { CustomLottieView } from '../custom-lottie-view'

import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomPressable,
  CustomShadowedView,
  CustomText,
  CustomView
} from '../custom-native-components'

import { PreTimer } from './pre-timer/pre-timer.tsx'
import { makeStyles } from './skill-card-nps-view.styles.ts'

const statsDataTemplate = [
  { key: 'totalWinnings', title: 'Winnings', isKLC: true, isCurrency: true },
  { key: 'biggestScore', title: 'Biggest Score', isKLC: true, isCurrency: true },
  { key: 'tournamentsPlayed', title: 'Played', isComma: true },
  { key: 'tournamentsCashed', title: 'Cashed', isComma: true, isPercent: true, percentBaseKey: 'tournamentsPlayed' },
  { key: 'finalTables', title: 'Final Table', isComma: true },
  { key: 'totalMedals', title: 'Medals Won', isComma: true }
]

interface IStatsItemsProps {
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  isSelf: boolean
  isForceDark: boolean
  isCapturingViewShot?: boolean
  isNPS?: boolean
  staticData?: ObjectType
  selectedNPSYear?: string
  isActiveStatus?: boolean
}

const StatsItems: FC<IStatsItemsProps> = (props) => {
  const { isSelf, isForceDark, careerData, selfCareerData } = props

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(styleColors, isDark)

  const statsData = useMemo(() => statsDataTemplate.map((data) => {
    let valueFormatted = careerData[data.key]
    let selfValueFormatted = selfCareerData[data.key]

    if (data.isComma || data.isKLC) {
      if (data.isKLC) {
        valueFormatted = convertNumberToCommasKLC(valueFormatted)
        selfValueFormatted = convertNumberToCommasKLC(selfValueFormatted)
      } else {
        valueFormatted = addCommasToNumber(valueFormatted)
        selfValueFormatted = addCommasToNumber(selfValueFormatted)
      }
    }

    if (data.isKLC) {
      valueFormatted = convertNumberToCommasKLC(valueFormatted)
      selfValueFormatted = convertNumberToCommasKLC(selfValueFormatted)
    }

    if (data.isCurrency) {
      valueFormatted = `${translate('common.rupee')}${valueFormatted}`
      selfValueFormatted = `${translate('common.rupee')}${selfValueFormatted}`
    }

    return {
      ...data,
      percentValue: data.isPercent ? getPercentage(careerData[data.key], careerData[data.percentBaseKey]) + '%' : '',
      selfPercentValue: data.isPercent ? getPercentage(selfCareerData[data.key], selfCareerData[data.percentBaseKey]) + '%' : '',
      value: careerData[data.key],
      selfValue: selfCareerData[data.key],
      valueFormatted: careerData[data.key] ? valueFormatted : '0',
      selfValueFormatted: selfCareerData[data.key] ? selfValueFormatted : '0'
    }
  }), [careerData, selfCareerData])

  return (
    <CustomShadowedView style={styles.VersusStatItemsParentContainer}>
      {statsData.map((statsItem, index) => (
        <Fragment key={`item-${statsItem.key}`}>
          <CustomView key={`item-${statsItem.key}`} style={styles.VersusStatItemContainer}>
            {isSelf
              ? null
              : (
                <CustomView style={styles.VersusValueContainer}>
                  <CustomFastText style={styles.VersusData} numberOfLines={1}>
                    {statsItem.valueFormatted}
                  </CustomFastText>
                  {statsItem.isPercent && statsItem.value
                    ? (
                      <CustomFastText style={styles.VersusDataPercent}>{` (${statsItem.percentValue})`}</CustomFastText>
                    )
                    : null}
                </CustomView>
              )}
            <CustomView style={styles.VersusStatsLabelBackground}>
              <CustomFastText style={styles.VersusStatsLabel}>{statsItem.title}</CustomFastText>
            </CustomView>
            <CustomView style={styles.VersusValueSelfContainer}>
              <CustomFastText style={styles.VersusData} numberOfLines={1}>
                {statsItem.selfValueFormatted}
              </CustomFastText>
              {statsItem.isPercent && statsItem.selfValue
                ? (
                  <CustomFastText style={styles.VersusDataPercent}>{` (${statsItem.selfPercentValue})`}</CustomFastText>
                )
                : null}
            </CustomView>
          </CustomView>
          {index !== statsData.length - 1
            ? (
              <CustomView key={`divider-${statsItem.key}`} style={styles.DividerContainer}>
                {isSelf
                  ? null
                  : (
                    <>
                      <CustomView style={styles.DividerOpponent} />
                      <CustomView style={styles.DividerGap} />
                    </>
                  )}
                <CustomView style={isSelf ? styles.DividerSelf : styles.DividerSelfVersus} />
              </CustomView>
            )
            : null}
        </Fragment>
      ))}
    </CustomShadowedView>
  )
}

interface INPSTimerProps {
  isForceDark?: boolean
  isEndDateOver: boolean
}

const NPSTimer: FC<INPSTimerProps> = memo((props) => {
  const { isForceDark, isEndDateOver } = props
  const navigation = useNavigation()
  const store = useStores()

  const npsTimer = useMemo(() => store.AppStaticConfigStore.myCareerConfig?.npsTimerConfig,
    [store.AppStaticConfigStore.myCareerConfig?.npsTimerConfig]
  )
  const npsTournamentTab = store.AppStaticConfigStore.myCareerConfig?.npsVisitTournamentButtonConfig

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(styleColors, isDark)

  const [toggleTimer, setToggleTimer] = React.useState<boolean>(false)

  // Check if endDate has already passed
  const hasEndDatePassed = useMemo(() => {
    const currentDate = new Date()
    const endDate = npsTimer?.endDate ? new Date(npsTimer.endDate) : null
    return endDate && endDate <= currentDate
  }, [npsTimer?.endDate, isEndDateOver])

  // Check if user is in the pre-phase (before startDate)
  const isPrePhase = useMemo(() => {
    if (toggleTimer) {
      return false // Pre-phase is over if toggleTimer is true
    }

    const currentDate = new Date()
    const startDate = npsTimer?.startDate ? new Date(npsTimer.startDate) : null
    return startDate && currentDate < startDate
  }, [npsTimer.startDate, toggleTimer])

  if (hasEndDatePassed) {
    return null // Don't render anything if the event has ended
  }

  const navigateTo = (): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_CAREER_NPS_VISIT_TOURNAMENT_CLICKED, store?.AuthStore)
    navigation.navigate('HomeTourney', { screen: npsTournamentTab?.tabItem, shouldGoBack: true })
  }

  return (
    <React.Fragment>
      <CustomView style={styles.NPSMedalLogoContainer}>
        <CustomImage source={getImage('image_nps')} style={styles.NPSGradientIcon} />
        <CustomImage source={getImage('image_nps_medals')} style={styles.NPSMedalsIcon} />
        <CustomImage source={getImage('image_2025')} style={styles.NPSYearGradientIcon} />
      </CustomView>

      {isPrePhase
        ? (
          <CustomView style={styles.NPSTimerContainer}>
            <CustomImageBackground source={getImage('image_nps_timer_rectangle')} style={styles.NPSTimerContainerBG}>
              <CustomText style={styles.NPSTimerText}>Will be live in</CustomText>
              <CustomView style={styles.NPSTimer}>
                <PreTimer cooldownDate={npsTimer?.startDate} timerEndHandler={setToggleTimer} />
              </CustomView>
            </CustomImageBackground>
          </CustomView>
        ) :
        (
          <CustomView style={styles.NPSLiveContainer}>
            <CustomView style={styles.NPSLiveInnerContainer}>
              <CustomImage source={getImage('image_is_live_now_right_arrow')} style={styles.NPSLiveArrow} />
              <CustomText style={styles.NPSLiveText}>live now</CustomText>
              <CustomImage source={getImage('image_is_live_now_left_arrow')} style={styles.NPSLiveArrow} />
            </CustomView>
            <CustomText style={styles.NPSDataUpdateInfo}>Play at least 1 NPS Tournament to generate your stats</CustomText>
          </CustomView>
        )
      }

      <CustomPressable testID={'nps-tournament-tab'} style={styles.NPSTournamentButton} onPress={navigateTo}>
        <CustomText style={styles.NPSTournamentButtonLabel}>Visit NPS Tournaments</CustomText>
      </CustomPressable>
    </React.Fragment>
  )
})

const NPSOverall: FC<IStatsItemsProps> = (props) => {
  const { isForceDark, staticData, selectedNPSYear } = props

  const navigation = useNavigation()
  const store = useStores()
  const [now, setNow] = React.useState(new Date())
  const timerIntervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null)

  const npsTimer = useMemo(() => store.AppStaticConfigStore.myCareerConfig?.npsTimerConfig,
    [store.AppStaticConfigStore.myCareerConfig?.npsTimerConfig]
  )

  const npsTournamentTab = store.AppStaticConfigStore.myCareerConfig?.npsVisitTournamentButtonConfig

  const currentYear = now.getFullYear()

  const isBeforeNPSStart = React.useMemo(() => {
    const startDate = new Date(npsTimer.startDate) // End of 22nd February 2025

    return now <= startDate
  }, [now])

  const isBeforeNPSStart2025 = isBeforeNPSStart && selectedNPSYear === CareerStatsFilterTypeYear.YEAR_2025

  const isSelectedNPSYearDuringDate = useMemo(() => {
    if (!npsTimer || !selectedNPSYear) return false

    const startDate = new Date(npsTimer.startDate)
    const endDate = new Date(npsTimer.endDate)

    return Number(selectedNPSYear) === currentYear && now >= startDate && now <= endDate
  }, [npsTimer, selectedNPSYear, currentYear, now])

  // Check if endDate has already passed
  const hasEndDatePassed = useMemo(() => {
    const endDate = npsTimer?.endDate ? new Date(npsTimer.endDate) : null
    return !!(endDate && endDate <= now)
  }, [npsTimer?.endDate, now])

  React.useEffect(() => {
    if (!hasEndDatePassed) {
      timerIntervalRef.current = setInterval(() => {
        setNow(new Date())
      }, 1000)
    }
    if (hasEndDatePassed) {
      clearInterval(timerIntervalRef.current as unknown as number)
    }
  }, [hasEndDatePassed])

  React.useEffect(() => (): void => {
    clearInterval(timerIntervalRef.current as unknown as number)
  }, [])

  // Check if user is in the pre-phase (before startDate)
  const isPrePhase = useMemo(() => {
    const startDate = npsTimer?.startDate ? new Date(npsTimer.startDate) : null
    return startDate && now < startDate
  }, [now, npsTimer.startDate])

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(styleColors, isDark)

  const staticDataExtended = [
    { key: 'promisedGTD', label: 'Promised GTD' },
    { key: 'finalGTD', label: 'Final GTD' },
    { key: 'events', label: 'Events' },
    { key: 'medals', label: 'Medals' },
    { key: 'participants', label: 'Participants' },
    { key: 'leaderboardPrizePool', label: 'Leaderboard Prize Pool' }
  ]

  const renderStats = useMemo(() => (
    <>
      {staticDataExtended.reduce<ReactElement[]>((rows, item, index) => {
        if (index % 2 === 0) {
          rows.push(
            <CustomView key={index} style={styles.InActiveUserContainer}>
              <CustomView style={styles.InActiveUserContentContainer}>
                <CustomText style={styles.InActiveUserContentValue}>
                  {['promisedGTD', 'finalGTD', 'leaderboardPrizePool'].includes(item.key) ? translate('common.rupee') : ''}
                  {convertNumberToCommasKLC(String(staticData?.[item.key] ?? ''))}
                </CustomText>
                <CustomText style={styles.InActiveUserContentLabel}>
                  {item.label}
                </CustomText>
              </CustomView>

              {index + 1 < staticDataExtended.length && (
                <CustomView style={{...styles.InActiveUserContentContainer, ...styles.InActiveUserContentContainerMR}}>
                  <CustomText style={styles.InActiveUserContentValue}>
                    {['promisedGTD', 'finalGTD', 'leaderboardPrizePool'].includes(staticDataExtended[index + 1].key) ? translate('common.rupee') : ''}
                    {convertNumberToCommasKLC(String(staticData?.[staticDataExtended[index + 1].key] ?? ''))}
                  </CustomText>
                  <CustomText style={styles.InActiveUserContentLabel}>
                    {staticDataExtended[index + 1].label}
                  </CustomText>
                </CustomView>
              )}
            </CustomView>
          )
        }
        return rows
      }, [])}
    </>
  ), [staticData, staticDataExtended])

  const navigateTo = (): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_CAREER_NPS_VISIT_TOURNAMENT_CLICKED, store?.AuthStore)
    navigation.navigate('HomeTourney', { screen: npsTournamentTab?.tabItem, shouldGoBack: true })
  }

  return (
    <CustomView style={styles.NPSNeverPlayedContainer}>
      {isSelectedNPSYearDuringDate || isBeforeNPSStart2025
        ? (
          <CustomImageBackground style={styles.NPSDuringCurrentYear} source={getImage('image_during_bg_nps')}>
            <CustomLottieView
              style={styles.NPSDuringCurrentYearLottie}
              source={Lotties.NPSDuring}
              resizeMode={'contain'}
              loop={true}
              autoPlay={true}
            />
            <CustomText style={styles.NPSDuringCurrentYearTitle}>NATIONAL POKER SERIES 2025</CustomText>
            <CustomView style={styles.NPSDuringCurrentYearLiveNowTextContainer}>
              <CustomImage source={getImage('image_nps_during_left_arrow')} style={styles.NPSDuringCurrentYearLeftArrow} />
              <CustomText style={styles.NPSDuringCurrentYearLiveText}>{isBeforeNPSStart2025 ? 'LIVE SOON' : 'LIVE NOW'}</CustomText>
              <CustomImage source={getImage('image_nps_during_right_arrow')} style={styles.NPSDuringCurrentYearLeftArrow} />
            </CustomView>
            <CustomText style={styles.NPSDuringCurrentYearSubTitle}>JOURNEY TO GOLD AWAITS</CustomText>
            <CustomPressable testID={'nps-tournament-tab'} style={styles.NPSDuringCurrentYearTournamentsButton} onPress={navigateTo}>
              <CustomText style={styles.NPSDuringCurrentYearTournamentText}>Visit NPS Tournaments</CustomText>
            </CustomPressable>
          </CustomImageBackground>
        )
        : (
          <>
            <CustomShadowedView style={styles.NPSNeverPlayedInnerContainer}>
              {(Number(selectedNPSYear) !== currentYear || (Number(selectedNPSYear) === currentYear && !isPrePhase)) && (
                <CustomView style={styles.MissedInfoContainer}>
                  <CustomImage source={getImage('image_nps_not_played')} style={styles.MissedInfoImage} />
                  <CustomView style={styles.MissedInfoTextContainer}>
                    <CustomText style={styles.MissedInfoText}>You missed NPS {selectedNPSYear !== CareerStatsFilterTypeYear.ALL ? selectedNPSYear : ''}</CustomText>
                    <CustomText style={styles.MissedInfoSubTitleText}>Checkout the overview</CustomText>
                  </CustomView>
                </CustomView>)}
              {renderStats}
            </CustomShadowedView>
            {selectedNPSYear === CareerStatsFilterTypeYear.ALL ? <NPSTimer isEndDateOver={hasEndDatePassed} /> : null}
          </>
        )}
    </CustomView>
  )
}

export interface ISkillCardNPSViewRef {
  flipContainer: ((animate?: boolean) => Promise<void>) | undefined
  getCurrentFlipValue: () => number
}

interface ISkillCardFlipViewProps {
  ref?: Ref<ISkillCardNPSViewRef>
  isActiveStatus?: boolean
  isSelf: boolean
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  isForceDark?: boolean
  isCapturingViewShot?: boolean
  selectedNPSYear: string
}

export const SkillCardNPSView = forwardRef((props: ISkillCardFlipViewProps, ref: Ref<ISkillCardNPSViewRef>) => {
  const { isActiveStatus, isSelf, careerData, selfCareerData, isForceDark = false, isCapturingViewShot, selectedNPSYear } = props

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(styleColors, isDark)

  const store = useStores()
  const { NPSStaticData } = store.MyCareerStore

  return (
    <CustomView style={styles.FlipStatsContainer}>
      {(isActiveStatus || !isSelf)
        ? <StatsItems
          careerData={careerData}
          selfCareerData={selfCareerData}
          isSelf={isSelf}
          isForceDark={isForceDark}
        /> :
        <NPSOverall
          staticData={NPSStaticData}
          careerData={careerData}
          selfCareerData={selfCareerData}
          isSelf={isSelf}
          isForceDark={isForceDark}
          selectedNPSYear={selectedNPSYear}
        />
      }
      {/*isCapturingViewShot ?*/}
      {/*  <View style={styles.StatsDownloading}>*/}
      {/*    <View style={styles.StatsDownloadingInner}>*/}
      {/*      <ActivityIndicator size={'large'} />*/}
      {/*    </View>*/}
      {/*  </View>*/}
      {/*  : null}*/}
    </CustomView>
  )
})
