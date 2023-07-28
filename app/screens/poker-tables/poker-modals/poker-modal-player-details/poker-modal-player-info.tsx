import React, { ForwardedRef, forwardRef, Fragment, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import {
  AnimationType,
  CustomImage,
  CustomPressable,
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  Icon,
  IconAvatar,
  ModalType,
  SwipeModal
} from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, FlatList, formatDate, getAvatarIcon, images } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'

import { AllinOrFoldCircularStats } from '../../../allin-or-fold-circular-stats/allin-or-fold-circular-stats'
import { EmojiPreset } from './poker-modal-player-details.presets'

import { POPUP_WIDTH } from '../constants'
import { NO_OF_EMOJIS_PER_ROW, PROGRESS_WIDTH, styles } from './poker-modal-player-details.styles'

interface PlayerInfoProps {
  hideModal: any
  editPlayerNotes: any
  playerNoteTextRef: any
  colorLiterals: any
  onPressColorTag: any
  colorRefs: any
  onEmojiPress: any
  onThrowingObjectPress: any
  onInfoIconPress: any
  emojiData: any
  throwingObjects: any[]
  onPressWhatAreStats: () => void
}

interface PlayerInfoData {
  username: string,
  level: string,
  location: string,
  avatarId: number,
  isOpponent: boolean,
  isAnonymous: boolean,
  throwingObjectsEnabled: boolean,
  device: string
  stake: string | number
  stakeInKLC: string|number
  stakeInBB: string
  isTourney: boolean
  isAllInFold: boolean
}

interface PlayerInfoRef {
  show: () => void,
  hide: () => void,
  setPlayerInfoData: (infoData: PlayerInfoData) => void,
  setStatisticsData: (data, tourneyStats, isAllInFold) => void
}

const formatStatsData = data => key => `${data[key] ?? 0}%`

const statsInfo = [
  { title: 'VPIP', label: 'vpip' },
  { title: 'PFR', label: 'pfr' },
  { title: '3-Bet', label: 'threeBet' },
  { title: 'Fold to 3-Bet', label: 'foldToThreeBet' },
  { title: 'C-Bet', label: 'cbet' },
  { title: 'Fold to C-Bet', label: 'foldToCbet' },
  { title: 'Steal', label: 'steal' },
  { title: 'Check/Raise', label: 'checkRaise' }
]

const tournamentScoreRow = [
  { title: 'tournamentName', label: 'tournamentName' },
  { title: 'tournamentRank', label: 'tournamentRank' },
  { title: 'tournamentDate', label: 'tournamentDate' },
  { title: 'tournamentPrize', label: 'tournamentPrize' },
  { title: 'tournamentPrizeImage', label: 'tournamentPrizeImage' },
]

const tournamentStats = [
  [
    { ref: { current: null }, title: 'Total Winnings', label: 'totalWinnings', preFix: '₹', image: 'image_stats_total_cashes' },
    { ref: { current: null }, title: 'Tournaments Won', label: 'tournamentsWon', preFix: '', image: 'image_stats_tour_won' }
  ],
  [
    { ref: { current: null }, title: 'Tournaments Cashed', label: 'tournamentsCashed', preFix: '', image: 'image_stats_tour_cashed' },
    { ref: { current: null }, title: 'Tournaments Played', label: 'tournamentsPlayed', preFix: '', image: 'image_stats_tour_played' }
  ],
]

const tabs = ['Game Stats', 'Career Stats', 'Top Scores', 'Recent Scores']

interface ProgressBarProps { }

interface ProgressBarRef {
  updateShowDownProgress: (data) => void
}

const ProgressBar = memo(forwardRef((props: ProgressBarProps, ref: ForwardedRef<ProgressBarRef>) => {
  const wtsdProgress = useRef(null)
  const wsdProgress = useRef(null)
  const updateShowDownProgress = useRef((data) => {
    const isData = Object.keys(data).length !== 0
    const wtsdWidth = isData && data.wtsd
      ? data.wtsd * (PROGRESS_WIDTH / 100)
      : 0
    const wsdWidth = isData && data.wsd
      ? (data.wsd * data.wtsd / 100) * (PROGRESS_WIDTH / 100)
      : 0
    wtsdProgress.current?.setNativeProps({ width: wtsdWidth })
    wsdProgress.current?.setNativeProps({ width: wsdWidth })
  }).current

  useImperativeHandle(ref, () => ({ updateShowDownProgress }))

  return (
    <View>
      <View style={styles.ShowDownProgressBackground} />
      <View ref={wtsdProgress} style={[styles.OverlappedShowdownProgress, styles.WentToShowdownProgress]} />
      <View ref={wsdProgress} style={[styles.OverlappedShowdownProgress, styles.WonAtShowdownProgress]} />
    </View>
  )
}))

export const PlayerInfo = memo(forwardRef((props: PlayerInfoProps, ref: ForwardedRef <PlayerInfoRef>) => {
  const {
    hideModal,
    colorLiterals,
    onPressColorTag,
    colorRefs,
    playerNoteTextRef,
    editPlayerNotes,
    onEmojiPress,
    emojiData,
    throwingObjects,
    onInfoIconPress,
    onThrowingObjectPress,
    onPressWhatAreStats
  } = props

  const store = useStores()

  const playerInfoModalRef = useRef(null)
  const avatarRef = useRef(null)
  const playerStatsViewRef = useRef(null)
  const lottiesViewRef = useRef(null)
  const throwingObjectsRef = useRef(null)
  const opponentViewRef = useRef(null)
  const editAvatarRef = useRef(null)
  const userNameRef = useRef(null)
  const userLocationRef = useRef(null)
  const userDeviceRef = useRef(null)
  const userLevelRef = useRef(null)
  const stakeRef = useRef(null)
  const stakeInBBRef = useRef(null)
  const wonShowDownStatRef = useRef(null)
  const wentToShowDownStatRef = useRef(null)
  const showDownProgressRef = useRef(null)
  const tabRef = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null)
  ]
  const gameStatTabRef = useRef(null)
  const tournamentStatTabRef = useRef(null)
  const tournamentTopScoresTabRef = useRef(null)
  const tournamentRecentsTabRef = useRef(null)
  const tabBarRef = useRef(null)
  const allInFoldStatRef = useRef(null)
  const circularCareerStats = useRef(null)
  const { myCareerConfig } = store.AppStaticConfigStore

  const navigation = useNavigation()

  const setLocation = useRef(location => {
    userLocationRef.current?.setNativeProps({ text: location })
  }).current

  const setIsOpponent = useRef((isOpponent: boolean, isAnonymous: boolean, throwingObjectsEnabled: boolean) => {
    opponentViewRef.current && opponentViewRef.current.setNativeProps({ display: (isOpponent && !isAnonymous) ? 'flex' : 'none' })
    editAvatarRef.current && editAvatarRef.current.setNativeProps(isOpponent ? { display: 'none', position: 'relative' } : { display: 'flex', position: 'absolute' })
    lottiesViewRef.current && lottiesViewRef.current.setNativeProps({ display: isOpponent ? 'none' : 'flex' })
    throwingObjectsRef.current && throwingObjectsRef.current.setNativeProps({ display: (isOpponent && throwingObjectsEnabled) ? 'flex' : 'none' })
    playerStatsViewRef.current && playerStatsViewRef.current.setNativeProps({ display: (isOpponent && isAnonymous) ? 'none' : 'flex' })
  }).current

  const statsData = useRef(statsInfo.map((item, index) => {
    return {
      title: item.title,
      label: item.label,
      ref: { current: null },
      hasSeparator: index !== statsInfo.length - 1 && index !== 3
    }
  })).current

  const tournamentTopScores = [
    useRef(
      {
        ref: { current: null },
        data: tournamentScoreRow.map((item) => {
          return {
            title: item.title,
            label: item.label,
            ref: { current: null },
          }
        })
      }
    ).current,
    useRef(
      {
        ref: { current: null },
        data: tournamentScoreRow.map((item) => {
          return {
            title: item.title,
            label: item.label,
            ref: { current: null },
          }
        })
      }
    ).current,
    useRef(
      {
        ref: { current: null },
        data: tournamentScoreRow.map((item) => {
          return {
            title: item.title,
            label: item.label,
            ref: { current: null },
          }
        })
      }
    ).current,
    useRef(
      {
        ref: { current: null },
        data: tournamentScoreRow.map((item) => {
          return {
            title: item.title,
            label: item.label,
            ref: { current: null },
          }
        })
      }
    ).current,
    useRef(
      {
        ref: { current: null },
        data: tournamentScoreRow.map((item) => {
          return {
            title: item.title,
            label: item.label,
            ref: { current: null },
          }
        })
      }
    ).current
  ]

  const tournamentRecentScores = [
    useRef(
      {
        ref: { current: null },
        data: tournamentScoreRow.map((item) => {
          return {
            title: item.title,
            label: item.label,
            ref: { current: null },
          }
        })
      }
    ).current,
    useRef(
      {
        ref: { current: null },
        data: tournamentScoreRow.map((item) => {
          return {
            title: item.title,
            label: item.label,
            ref: { current: null },
          }
        })
      }
    ).current,
    useRef(
      {
        ref: { current: null },
        data: tournamentScoreRow.map((item) => {
          return {
            title: item.title,
            label: item.label,
            ref: { current: null },
          }
        })
      }
    ).current,
    useRef(
      {
        ref: { current: null },
        data: tournamentScoreRow.map((item) => {
          return {
            title: item.title,
            label: item.label,
            ref: { current: null },
          }
        })
      }
    ).current,
    useRef(
      {
        ref: { current: null },
        data: tournamentScoreRow.map((item) => {
          return {
            title: item.title,
            label: item.label,
            ref: { current: null },
          }
        })
      }
    ).current
  ]

  const infoField = useRef((fieldName) => (
      <View style={styles.RowAlignedText} pointerEvents={'none'}>
        <CustomText style={styles.CategoryText}>{fieldName}</CustomText>
        <Icon name={'info-icon-big'} color={colors.palette.grey9A} size={10} />
      </View>
  )).current

  const StatsRow = useRef(() => {
    return (
        <Fragment>
          <View style={styles.HorizontalLine}/>
          <View style={styles.SecondRowStatView}>
            {
              statsData.map((item) => (
              <Fragment key={item.title}>
                <CustomPressable
                  useRn={true}
                  animationType={AnimationType.OPACITY}
                  style={styles.SeparateStatView}
                  key={item.title}
                  onPress={() => { onInfoIconPress(item.title) }}
                >
                  <CustomTextInput
                    ref={item.ref}
                    style={styles.PercentageText}
                    editable={false}
                    underlineColorAndroid={null}
                    defaultValue={'0%'}
                    pointerEvents={'none'}
                  />
                  {infoField(item.title)}
                </CustomPressable>
                {item.hasSeparator ? <View style={styles.Separator} /> : null}
              </Fragment>
              ))
            }
          </View>
        </Fragment>
    )
  }).current

  const onTabChange = useRef((index) => {
    if (index === 0) {
      tabRef[3].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tabRef[2].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tabRef[1].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tabRef[0].current?.setNativeProps({ backgroundColor: colors.palette.blueE7 })
      gameStatTabRef.current?.setNativeProps({ display: 'flex' })
      tournamentStatTabRef.current?.setNativeProps({ display: 'none' })
      tournamentTopScoresTabRef.current?.setNativeProps({ display: 'none' })
      tournamentRecentsTabRef.current?.setNativeProps({ display: 'none' })
    } else if (index === 1) {
      tabRef[3].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tabRef[2].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tabRef[0].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tabRef[1].current?.setNativeProps({ backgroundColor: colors.palette.blueE7 })
      gameStatTabRef.current?.setNativeProps({ display: 'none' })
      tournamentTopScoresTabRef.current?.setNativeProps({ display: 'none' })
      tournamentRecentsTabRef.current?.setNativeProps({ display: 'none' })
      tournamentStatTabRef.current?.setNativeProps({ display: 'flex' })
    } else if (index === 2) {
      tabRef[3].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tabRef[0].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tabRef[1].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tabRef[2].current?.setNativeProps({ backgroundColor: colors.palette.blueE7 })
      tournamentTopScoresTabRef.current?.setNativeProps({ display: 'flex' })
      gameStatTabRef.current?.setNativeProps({ display: 'none' })
      tournamentRecentsTabRef.current?.setNativeProps({ display: 'none' })
      tournamentStatTabRef.current?.setNativeProps({ display: 'none' })
    } else if (index === 3) {
      tabRef[3].current?.setNativeProps({ backgroundColor: colors.palette.blueE7 })
      tabRef[0].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tabRef[1].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tabRef[2].current?.setNativeProps({ backgroundColor: colors.palette.black1C })
      tournamentRecentsTabRef.current?.setNativeProps({ display: 'flex' })
      gameStatTabRef.current?.setNativeProps({ display: 'none' })
      tournamentTopScoresTabRef.current?.setNativeProps({ display: 'none' })
      tournamentStatTabRef.current?.setNativeProps({ display: 'none' })
    }
  }).current

  const setStatisticsData = useRef((stats) => {
    if (stats) {
      const { careerStats, tourneyStats, isAllInFold } = stats
      const recentActivities = tourneyStats?.recentActivities || null
      const topScores = tourneyStats?.topScores || null
      const _formatStatsData = formatStatsData(careerStats)
      statsData.forEach(item => {
        item.ref.current?.setNativeProps({ text: _formatStatsData(item.label) })
      })
      if (tourneyStats) {
        tabBarRef.current?.setNativeProps({ display: 'flex' })
        tournamentStats.forEach(row => {
          row.forEach(item => {
            const text = `${item.preFix}${convertNumberToCommasKLC(tourneyStats[item.label] || 0, false, true)}`
            item.ref.current?.setNativeProps({ text })
          })
        })
        if (topScores) {
          tournamentTopScores.forEach((item) => {
            item.ref.current?.setNativeProps({ display: 'none' })
          })
          topScores.forEach((topScore, topScoreIndex) => {
            const tournamentName = String(topScore?.tournamentName)?.length > 28
              ? String(topScore?.tournamentName || '')?.split('').splice(0, 25).join('') + '...'
              : String(topScore?.tournamentName || '')
            const tournamentTopScore = [
              tournamentName,
              String(topScore?.rank || ''),
              topScore?.date ? formatDate(topScore?.date, DATE_FORMAT.Do_MMM_YYYY) : '',
              topScore?.prizeCoinTypeId === 8 ? 'Ticket' : convertNumberToCommasKLC(topScore?.prize || 0, true, false, true).toString(),
              topScore?.prizeCoinTypeId === 8 ? images['image_ticket_icon'] : images['image_stats_tour_cashed']
            ]
            tournamentTopScores[topScoreIndex].data.forEach((item, itemIndex) => {
              if (itemIndex <= 3) {
                item.ref.current?.setNativeProps({ text: tournamentTopScore[itemIndex] })
              } else if (itemIndex === 4) {
                item.ref.current?.setNativeProps({ source: tournamentTopScore[itemIndex] })
              }
            })
            tournamentTopScores[topScoreIndex].ref.current?.setNativeProps({ display: 'flex' })
          })
        } else {
          tournamentTopScores.forEach((item) => {
            item.ref.current?.setNativeProps({ display: 'none' })
          })
        }
        if (recentActivities) {
          tournamentRecentScores.forEach((item) => {
            item.ref.current?.setNativeProps({ display: 'none' })
          })
          recentActivities.forEach((recentScore, recentScoreIndex) => {
            const tournamentName = String(recentScore?.tournamentName)?.length > 28
              ? String(recentScore?.tournamentName || '')?.split('').splice(0, 25).join('') + '...'
              : String(recentScore?.tournamentName || '')
            const tournamentRecentScore = [
              tournamentName,
              String(recentScore?.rank || ''),
              recentScore?.date ? formatDate(recentScore?.date, DATE_FORMAT.Do_MMM_YYYY) : '',
              recentScore?.prizeCoinTypeId === 8 ? 'Ticket' : convertNumberToCommasKLC(recentScore?.prize || 0, true, false, true).toString(),
              recentScore?.prizeCoinTypeId === 8 ? images['image_ticket_icon'] : images['image_stats_tour_cashed']
            ]
            tournamentRecentScores[recentScoreIndex].data.forEach((item, itemIndex) => {
              if (itemIndex <= 3) {
                item.ref.current?.setNativeProps({ text: tournamentRecentScore[itemIndex] })
              } else if (itemIndex === 4) {
                item.ref.current?.setNativeProps({ source: tournamentRecentScore[itemIndex] })
              }
            })
            tournamentRecentScores[recentScoreIndex].ref.current?.setNativeProps({ display: 'flex' })
          })
        } else {
          tournamentRecentScores.forEach((item) => {
            item.ref.current?.setNativeProps({ display: 'none' })
          })
        }
      } else {
        tabBarRef.current?.setNativeProps({ display: 'none' })
      }
      wentToShowDownStatRef.current?.setNativeProps({ text: _formatStatsData('wtsd') })
      wonShowDownStatRef.current?.setNativeProps({ text: _formatStatsData('wsd') })
      showDownProgressRef.current.updateShowDownProgress(careerStats)
      !isAllInFold && onTabChange(0)
      isAllInFold && circularCareerStats.current.updateCareerStatisticsData(careerStats)
    } else {

    }
  }).current

  const setPlayerInfoData = useRef((infoData: PlayerInfoData) => {
    // Setting username
    userNameRef.current?.setNativeProps({ text: infoData.username })

    // Setting whether the user is opponent and anonymous or not
    setIsOpponent(infoData.isOpponent, infoData.isAnonymous, infoData.throwingObjectsEnabled)

    // Setting user level
    userLevelRef.current?.setNativeProps({ text: '' }) // ?? Why always empty

    // Setting location
    setLocation(infoData.location)

    // Setting user device type
    const device = infoData.device ? `Device: ${infoData.device}` : ''
    userDeviceRef.current?.setNativeProps({ text: device })

    // Setting user avatar id
    avatarRef.current.setIcon(getAvatarIcon(infoData.avatarId, store))

    // Setting user stake
    stakeRef.current?.setNativeProps({ text: `₹${infoData.stakeInKLC}` })
    stakeInBBRef.current?.setNativeProps({ text: `(${infoData.stakeInBB})` })

    tournamentStatTabRef.current?.setNativeProps({ display: 'none' })
    tournamentTopScoresTabRef.current?.setNativeProps({ display: 'none' })
    tournamentRecentsTabRef.current?.setNativeProps({ display: 'none' })
    if (infoData.isTourney) {
      tabBarRef.current?.setNativeProps({ display: 'flex' })
    } else {
      tabBarRef.current?.setNativeProps({ display: 'none' })
    }

    if (infoData.isAllInFold) {
      allInFoldStatRef.current?.setNativeProps({ display: 'flex' })
      gameStatTabRef.current?.setNativeProps({ display: 'none' })
    } else {
      allInFoldStatRef.current?.setNativeProps({ display: 'none' })
      gameStatTabRef.current?.setNativeProps({ display: 'flex' })
    }
  }).current

  const show = useRef(() => {
    playerInfoModalRef.current?.show()
  }).current

  const hide = useRef(() => {
    playerInfoModalRef.current?.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide, setPlayerInfoData, setStatisticsData }))

  const ColorTags = useRef(() => (
      <View style={styles.ColorContainer}>
        {
          colorLiterals.map((colour, index) => (
          <CustomTouchableOpacity
            key={colour}
            onPress={() => onPressColorTag(index)}
            activeOpacity={1}
            style={index === 0 ? {} : [styles.ColorTag, { backgroundColor: colour }]}
          >
            {
              index === 0 ? (
                <CustomImage source={images['image_no_color']} style={styles.NoColorImage} />
              ) : (
                <CustomImage
                  ref={ref => { colorRefs[index] = ref }}
                  source={images['image_color_tick_game_table']}
                  style={styles.ColorTickImage}
                />
              )
            }
          </CustomTouchableOpacity>
          ))
        }
      </View>
  )).current

  const ShowDownProgress = useRef(() => (
      <View style={styles.ProgressBarContainer}>
        <ProgressBar ref={showDownProgressRef}/>
        <View style={styles.ShowDownProgressContainer}>
          <CustomTouchableOpacity style={styles.RowAlignedText} onPress={() => { onInfoIconPress('WTSD') }}>
            <Icon name={'info-icon-big'} color={colors.palette.yellow42} size={10} />
            <CustomText style={styles.OrangeProgressBarText}>WTSD</CustomText>
            <CustomTextInput ref={wentToShowDownStatRef} style={styles.OrangePercentageText} editable={false} underlineColorAndroid={null}/>
          </CustomTouchableOpacity>
            <CustomTouchableOpacity style={styles.RowAlignedText} onPress={() => { onInfoIconPress('WSD') }}>
            <Icon name={'info-icon-big'} color={colors.palette.blueE3} size={10} />
            <CustomText style={styles.BlueProgressBarText}>WSD</CustomText>
            <CustomTextInput ref={wonShowDownStatRef} style={styles.BluePercentageText} editable={false} underlineColorAndroid={null}/>
          </CustomTouchableOpacity>
        </View>
        {
        (myCareerConfig?.showWhatAreStats && myCareerConfig?.whatAreStatsLink && myCareerConfig?.whatAreStatsText)
          ? <CustomTouchableOpacity onPress={onPressWhatAreStats} style={styles.WhatAreStats}>
              <View style={styles.WhatAreStatsPlayContainer}>
                <Icon name='media-play' size={8} color={colors.palette.white} />
              </View>
              <CustomText style={styles.WhatAreStatsText}>{myCareerConfig?.whatAreStatsText}</CustomText>
              <Icon name='ios-arrow-forward' size={15} color={colors.palette.grey9A} />
            </CustomTouchableOpacity>
          : null
      }
      </View>
  )).current

  const PlayerStats = useRef(() => {
    return (
      <>
        <View ref={tabBarRef} style={styles.TabContainer}>
          {
            tabs.map((tab, index) => {
              return (
                <CustomTouchableOpacity onPress={() => onTabChange(index)} key={tab} style={styles.TabLabelContainer}>
                  <View style={styles.TabLabelContainer}>
                    <CustomText style={styles.TabLabelText}>{tab}</CustomText>
                  </View>
                  <View ref={tabRef[index]} style={styles.ActiveTabIndicator} />
                </CustomTouchableOpacity>
              )
            })
          }
        </View>
        <View ref={allInFoldStatRef}>
          <AllinOrFoldCircularStats ref={circularCareerStats} infoField={infoField} onInfoIconPress={onInfoIconPress}/>
        </View>
        <View ref={gameStatTabRef} style={styles.StatisticContainer}>
          <StatsRow/>
          <ShowDownProgress/>
        </View>
        <View ref={tournamentStatTabRef} style={styles.TournamentStatisticContainer}>
          {
            tournamentStats.map((row, rowIndex) => {
              return (
                <View key={rowIndex} style={[styles.InfoDataRowWrapper, rowIndex !== 0 && styles.TopBorder]}>
                  {
                    row.map((item, index) => {
                      return (
                        <View key={index} style={[styles.DataItemContainer, index !== 0 && styles.LeftBorder]}>
                          <CustomImage source={images[item.image]} style={styles.StatsImage} />
                          <CustomTextInput
                            ref={item.ref}
                            style={styles.PercentageText}
                            editable={false}
                            underlineColorAndroid={null}
                            defaultValue={'0'}
                          />
                          <CustomText style={styles.CategoryText}>{item.title}</CustomText>
                        </View>
                      )
                    })
                  }
                </View>
              )
            })
          }
        </View>
        <ScrollView ref={tournamentTopScoresTabRef} style={styles.TournamentTopScoresContainer}>
          {
            tournamentTopScores.map((row, rowIndex) => {
              return (
                <View ref={row.ref} style={styles.TournamentScoreContainer} key={`top-score${rowIndex}`}>
                  <View style={styles.TournamentScoreNameDateContainer}>
                    <CustomTextInput style={styles.TournamentNameText} numberOfLines={1} ref={row.data[0].ref} editable={false}
                      underlineColorAndroid={null}
                      defaultValue={'-'}/>
                    <CustomTextInput style={styles.TournamentDateText} ref={row.data[2].ref} editable={false}
                      underlineColorAndroid={null}
                      defaultValue={'-'}/>
                  </View>
                  <View style={styles.TournamentScorePrizeContainer}>
                    <CustomImage ref={row.data[4].ref} source={images['image_stats_tour_cashed']} style={styles.TournamentPrizeImage} />
                    <CustomTextInput style={styles.TournamentPrizeText} ref={row.data[3].ref} editable={false} underlineColorAndroid={null} defaultValue={'0'} />
                  </View>
                  <View style={styles.TournamentRankContainer}>
                    <CustomTextInput style={styles.TournamentRankValueText} ref={row.data[1].ref} editable={false} underlineColorAndroid={null} defaultValue={'0'} />
                    <CustomText style={styles.TournamentRankLabelText}>Rank</CustomText>
                  </View>
                </View>
              )
            })
          }
        </ScrollView>
        <ScrollView ref={tournamentRecentsTabRef} style={styles.TournamentRecentScoresContainer}>
          {
            tournamentRecentScores.map((row, rowIndex) => {
              return (
                <View ref={row.ref} style={styles.TournamentScoreContainer} key={`recent-score${rowIndex}`}>
                  <View style={styles.TournamentScoreNameDateContainer}>
                    <CustomTextInput style={styles.TournamentNameText} numberOfLines={1} ref={row.data[0].ref} editable={false}
                      underlineColorAndroid={null}
                      defaultValue={'-'}/>
                    <CustomTextInput style={styles.TournamentDateText} ref={row.data[2].ref} editable={false}
                      underlineColorAndroid={null}
                      defaultValue={'-'}/>
                  </View>
                  <View style={styles.TournamentScorePrizeContainer}>
                    <CustomImage ref={row.data[4].ref} source={images['image_stats_tour_cashed']} style={styles.TournamentPrizeImage} />
                    <CustomTextInput style={styles.TournamentPrizeText} ref={row.data[3].ref} editable={false} underlineColorAndroid={null} defaultValue={'0'} />
                  </View>
                  <View style={styles.TournamentRankContainer}>
                    <CustomTextInput style={styles.TournamentRankValueText} ref={row.data[1].ref} editable={false} underlineColorAndroid={null} defaultValue={'0'} />
                    <CustomText style={styles.TournamentRankLabelText}>Rank</CustomText>
                  </View>
                </View>
              )
            })
          }
        </ScrollView>
      </>
    )
  }).current

  const renderThrowingObjectItem = useRef(({ item }) => {
    return (
      <CustomTouchableOpacity activeOpacity={1} onPress={() => onThrowingObjectPress(item.id)}>
        <CustomImage style={styles.ThrowObjectIcon} source={item.image} />
      </CustomTouchableOpacity>
    )
  }).current

  const ThrowingObjects = () => {
    return (
      <>
        <FlatList
          horizontal={true}
          data={throwingObjects}
          renderItem={renderThrowingObjectItem}
          keyExtractor={item => `${item.id}`}
          showsHorizontalScrollIndicator={false}
        />
      </>
    )
  }

  const OpponentDetails = useRef(() => (
    <View style={styles.NotesContainer}>
      <ScrollView style={styles.NotesInput} showsVerticalScrollIndicator={false}>
        <CustomTouchableOpacity onPress={editPlayerNotes} activeOpacity={1}>
          <CustomTextInput
            pointerEvents={'none'}
            editable={false}
            ref={playerNoteTextRef}
            style={styles.NotesPlaceholder}
            placeholder={translate('pokerTable.typePlayerNotes')}
            placeholderTextColor={colors.palette.grey83}
            underlineColorAndroid={null}
            multiline={true}
            textAlignVertical={'top'}
          />
        </CustomTouchableOpacity>
      </ScrollView>
      <ColorTags/>
      <CustomText style={styles.StaticText}>{translate('pokerTable.colorTagPlayer')}</CustomText>
    </View>
  )).current

  const renderItem = useRef(({ item }) => {
    return (
      <CustomTouchableOpacity disabled={item.disabled} activeOpacity={1} style={styles.EmojiContainer} onPress={() => onEmojiPress(item.id)}>
        <CustomImage style={styles.LottieIcon} source={item.image} tintColor={item.disabled ? colors.palette.grey2B : null} />
      </CustomTouchableOpacity>
    )
  }).current

  const EmojiListEmptyComponent = () => {
    return (
      <View style={styles.EmojiListEmptyTextContainer}>
        <CustomText style={styles.ComingSoon}>New Emoji's Coming Soon</CustomText>
      </View>
    )
  }
  const Emojis = () => {
    const emojiConfig = store.AppStaticConfigStore.emojiConfig
    const [selectedSectionId, setSelectedSectionId] = useState(store.PokerTables.selectedEmojiSectionId)

    const emojiList = emojiData.filter(emoji => emojiConfig.sections[selectedSectionId].emojis.includes(emoji.id))
    const emptyEmojiList = !emojiList?.length ? emojiData.map((emoji) => ({ ...emoji, disabled: true })) : []

    const width = POPUP_WIDTH / Object.keys(emojiConfig?.sections).length

    useEffect(() => {
      store.PokerTables.setSelectedEmojiSectionId(selectedSectionId)
    }, [selectedSectionId])

    return (
      <>
        <View style={styles.LottieHeaderContainer}>
          {
            Object.keys(emojiConfig?.sections).map(sectionKey => {
              let imageUrl = emojiConfig?.sections[sectionKey].imageUrl
              if (!imageUrl) {
                const sectionConfig = EmojiPreset.emojis.find(item => item.id === Number(emojiConfig?.sections[sectionKey].imageId))
                imageUrl = sectionConfig?.image || EmojiPreset.emojis[0].image
              } else {
                imageUrl = { uri: imageUrl }
              }
              return (
                <CustomTouchableOpacity
                  style={[
                    styles.LottieHeaderButton,
                    sectionKey === selectedSectionId ? styles.SelectedLottieHeaderIconContainer : null,
                    { width }
                  ]}
                  key={sectionKey}
                  onPress={() => setSelectedSectionId(sectionKey)}
                >
                  <CustomImage resizeMode={'contain'} style={styles.LottieHeaderIcon} source={imageUrl} />
                </CustomTouchableOpacity>
              )
            })
          }
        </View>
        {
          emojiList.length ? (
            <FlatList
              data={emojiList}
              numColumns={NO_OF_EMOJIS_PER_ROW}
              renderItem={renderItem}
              keyExtractor={item => `${item.id}`}
              maxToRenderPerBatch={NO_OF_EMOJIS_PER_ROW * 2}
              columnWrapperStyle={styles.EmojiColumnContainer}
            />
          ) : (
            <View style={styles.EmptyEmojiContainer}>
              <EmojiListEmptyComponent/>
              <FlatList
                data={emptyEmojiList.slice(0, 8)}
                numColumns={4}
                renderItem={renderItem}
                keyExtractor={item => `${item.id}`}
                maxToRenderPerBatch={8}
                columnWrapperStyle={styles.EmojiColumnContainer}
                scrollEnabled={false}
              />
            </View>
          )
        }
      </>
    )
  }

  const onPressUserInfo = () => {
    hideModal()
    requestAnimationFrame(() => {
      navigation.navigate('HomeNavigator', { screen: 'DrawerMyInfoModal', params: { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } } })
    })
  }

  return (
      <SwipeModal
        ref={playerInfoModalRef}
        onBackdropPress={hideModal}
        showHeader={false}
        tag={'PokerModalPlayerDetails PlayerInfo'}
        modalType={ModalType.NON_ANIMATED}
      >
        <View style={styles.Container}>
          <View style={styles.SubUserDetailContainer}>
            <View style={styles.ImageContainer}>
              <View style={styles.BlackImageContainer} />
              <IconAvatar ref={avatarRef} icon={getAvatarIcon(0, store)} style={styles.PlayerIconStyle} />
              <CustomImage style={styles.SunFlareImage} source={images['image_sun_flare']} />
              <CustomTouchableOpacity ref={editAvatarRef} style={styles.EditAvatarContainer} onPress={onPressUserInfo}>
                <CustomImage source={images['image_edit_avatar']} style={styles.EditAvatar}/>
              </CustomTouchableOpacity>
            </View>
            <View style={styles.UserDetailView}>
              <View style={styles.UserNameLevelContainer}>
                <View style={styles.InnerContainer}>
                  <CustomTextInput ref={userNameRef} style={styles.UserDetailText} editable={false} underlineColorAndroid={null}/>
                  <CustomTextInput ref={userLevelRef} style={styles.UserGroupText} editable={false} underlineColorAndroid={null}/>
                </View>
                <CustomTextInput ref={userLocationRef} style={styles.UserDetailText} editable={false} underlineColorAndroid={null}/>
              </View>
              <View style={styles.DeviceDetailContainer}>
                <View style={styles.InnerContainer}>
                  <CustomTextInput ref={stakeRef} style={[styles.UserDetailText, styles.StakeText]} editable={false} underlineColorAndroid={null} />
                  <CustomTextInput ref={stakeInBBRef} style={[styles.UserGroupText, styles.StakeInBBText]} editable={false} underlineColorAndroid={null} />
                </View>
                <CustomTextInput ref={userDeviceRef} style={styles.DeviceText} editable={false} underlineColorAndroid={null}/>
              </View>
            </View>
          </View>

          <View testID='game-table-player-info-player-stats' ref={playerStatsViewRef} style={styles.PlayerStatsContainer}>
            <PlayerStats/>
          </View>

          <View testID='game-table-player-info-opponents-details' ref={opponentViewRef}>
            <OpponentDetails/>
          </View>

          <View ref={throwingObjectsRef} style={styles.ThrowableContainer}>
            <ThrowingObjects/>
          </View>

          <View testID='game-table-player-info-emoji' ref={lottiesViewRef} style={styles.LottieContainer}>
            <Emojis/>
          </View>

        </View>
      </SwipeModal>
  )
}))
