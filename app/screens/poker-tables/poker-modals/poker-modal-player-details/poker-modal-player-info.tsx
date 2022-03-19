import React, { ForwardedRef, forwardRef, Fragment, memo, useImperativeHandle, useRef, useState } from 'react'
import { ScrollView, Text, TextInput, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { IconAvatar, SwipeModal, RNProgress, CustomImage, CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC, Device, FlatList, images } from '@utils'
import { colors, Icon } from '@theme'
import { translate } from '@translate'

import { styles } from './poker-modal-player-details.styles'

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
}

interface PlayerInfoRef {
  show: () => void,
  hide: () => void,
  setPlayerInfoData: (infoData: PlayerInfoData) => void,
  setStatisticsData: (data, tourneyStats) => void
}

const getAvatarIcon = avatarId => {
  avatarId = parseInt(avatarId)
  if (avatarId) {
    if (avatarId > 0 && avatarId <= 25) {
      return 'avatar-' + avatarId
    } else {
      return 'avatar-1'
    }
  } else {
    return 'avatar-1'
  }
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

const sampleTournamentScoreRef = { ref: { current: null } }
const tournamentStatsRowRef = {
  'tournamentName': sampleTournamentScoreRef,
  'date': sampleTournamentScoreRef,
  'rank': sampleTournamentScoreRef,
  'prize': sampleTournamentScoreRef
}

const topScoresStats = [
  tournamentStatsRowRef,
  tournamentStatsRowRef,
  tournamentStatsRowRef,
  tournamentStatsRowRef,
  tournamentStatsRowRef
]

interface ProgressBarProps { }

interface ProgressBarRef {
  updateShowDownProgress: (data) => void
}

const ProgressBar = memo(forwardRef((props: ProgressBarProps, ref: ForwardedRef<ProgressBarRef>) => {
  const [progress, setProgress] = useState({ wentToShowDownProgress: 0, wonShowDownProgress: 0 })
  const progressWidth = Device.horizontalScale(270)
  const updateShowDownProgress = useRef((data) => {
    const isData = Object.keys(data).length !== 0
    setProgress({
      wentToShowDownProgress: isData ? data.wtsd / 100 : 0,
      wonShowDownProgress: isData ? data.wsd * (data.wtsd / 100) * progressWidth / 100 : 0
    })
  }).current

  useImperativeHandle(ref, () => ({ updateShowDownProgress }))

  return (
    <View>
      <RNProgress.Bar
        progress={progress.wentToShowDownProgress}
        color={colors.palette.yellow42}
        borderColor={colors.palette.black}
        unfilledColor={colors.palette.black}
        width={progressWidth}
        height={7}
      />
      <View style={styles.OverlappedProgressView}>
        <RNProgress.Bar
          progress={1}
          color={colors.palette.blueE3}
          width={progress.wonShowDownProgress}
          height={5}
        />
      </View>
    </View>
  )
}))

export const PlayerInfo = memo(
  forwardRef((props: PlayerInfoProps, ref: ForwardedRef <PlayerInfoRef>) => {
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
      onThrowingObjectPress
    } = props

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

    const navigation = useNavigation()

    const setLocation = useRef(location => {
      userLocationRef.current.setNativeProps({ text: location })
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

    const infoField = useRef((fieldName) => (
      <CustomTouchableOpacity style={styles.RowAlignedText} onPress={() => { onInfoIconPress(fieldName) }}>
        <Text style={styles.CategoryText}>{fieldName}</Text>
        <Icon name={'info-icon-big'} color={colors.palette.grey9A} size={10} />
      </CustomTouchableOpacity>
    )).current

    const StatsRow = useRef(() => {
      return (
        <Fragment>
          <View style={styles.HorizontalLine}/>
          <View style={styles.SecondRowStatView}>
            {
              statsData.map((item) => (
              <Fragment key={item.title}>
                <View style={styles.SeparateStatView} key={item.title}>
                  <TextInput ref={item.ref}
                    style={styles.PercentageText}
                    editable={false}
                    underlineColorAndroid={null}
                    defaultValue={'0%'} />
                  {infoField(item.title)}
                </View>
                {item.hasSeparator && <View style={styles.Separator} />}
              </Fragment>
              ))
            }
          </View>
        </Fragment>
      )
    }).current

    const onTabChange = useRef((index) => {
      if (index === 0) {
        tabRef[3].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[2].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[1].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[0].current.setNativeProps({ backgroundColor: colors.palette.blueE7 })
        gameStatTabRef.current.setNativeProps({ display: 'flex' })
        tournamentStatTabRef.current.setNativeProps({ display: 'none' })
        tournamentTopScoresTabRef.current.setNativeProps({ display: 'none' })
        tournamentRecentsTabRef.current.setNativeProps({ display: 'none' })
      } else if (index === 1) {
        tabRef[3].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[2].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[0].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[1].current.setNativeProps({ backgroundColor: colors.palette.blueE7 })
        gameStatTabRef.current.setNativeProps({ display: 'none' })
        tournamentTopScoresTabRef.current.setNativeProps({ display: 'none' })
        tournamentRecentsTabRef.current.setNativeProps({ display: 'none' })
        tournamentStatTabRef.current.setNativeProps({ display: 'flex' })
      } else if (index === 2) {
        tabRef[3].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[0].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[1].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[2].current.setNativeProps({ backgroundColor: colors.palette.blueE7 })
        tournamentTopScoresTabRef.current.setNativeProps({ display: 'flex' })
        gameStatTabRef.current.setNativeProps({ display: 'none' })
        tournamentRecentsTabRef.current.setNativeProps({ display: 'none' })
        tournamentStatTabRef.current.setNativeProps({ display: 'none' })
      } else if (index === 3) {
        tabRef[3].current.setNativeProps({ backgroundColor: colors.palette.blueE7 })
        tabRef[0].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[1].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[2].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tournamentRecentsTabRef.current.setNativeProps({ display: 'flex' })
        gameStatTabRef.current.setNativeProps({ display: 'none' })
        tournamentTopScoresTabRef.current.setNativeProps({ display: 'none' })
        tournamentStatTabRef.current.setNativeProps({ display: 'none' })
      }
    }).current

    const setStatisticsData = useRef((stats) => {
      if (stats) {
        console.log('stats', stats)
        const { careerStats, tourneyStats } = stats
        const recentActivities = tourneyStats?.recentActivities || null
        const topScores = tourneyStats?.topScores || null
        console.log('recentActivities', recentActivities)
        console.log('topScores', topScores)
        const _formatStatsData = formatStatsData(careerStats)
        statsData.forEach(item => {
          item.ref.current.setNativeProps({ text: _formatStatsData(item.label) })
        })
        if (tourneyStats) {
          tabBarRef.current.setNativeProps({ display: 'flex' })
          tournamentStats.forEach(row => {
            row.forEach(item => {
              const text = `${item.preFix}${convertNumberToCommasKLC(tourneyStats[item.label] || 0, false, true)}`
              item.ref.current.setNativeProps({ text })
            })
          })
          topScores.forEach((topScore, index) => {
            console.log('topScore', topScore)
            const tournamentName = topScore?.tournamentName || ''
            const rank = topScore?.rank || ''
            const date = topScore?.date || ''
            const prize = topScore?.prize || ''
            topScoresStats[index].tournamentName.ref.current.setNativeProps({ text: tournamentName })
            topScoresStats[index].rank.ref.current.setNativeProps({ text: rank })
            topScoresStats[index].date.ref.current.setNativeProps({ text: date })
            topScoresStats[index].prize.ref.current.setNativeProps({ text: prize })

            console.log('index', index, topScoresStats[index])
          })
        } else {
          tabBarRef.current.setNativeProps({ display: 'none' })
        }
        wentToShowDownStatRef.current.setNativeProps({ text: _formatStatsData('wtsd') })
        wonShowDownStatRef.current.setNativeProps({ text: _formatStatsData('wsd') })
        showDownProgressRef.current.updateShowDownProgress(careerStats)
        onTabChange(0)
      } else {

      }
    }).current

    const setPlayerInfoData = useRef((infoData: PlayerInfoData) => {
      // Setting username
      userNameRef.current.setNativeProps({ text: infoData.username })

      // Setting whether the user is opponent and anonymous or not
      setIsOpponent(infoData.isOpponent, infoData.isAnonymous, infoData.throwingObjectsEnabled)

      // Setting user level
      userLevelRef.current.setNativeProps({ text: '' }) // ?? Why always empty

      // Setting location
      setLocation(infoData.location)

      // Setting user device type
      const device = infoData.device ? `Device: ${infoData.device}` : ''
      userDeviceRef.current.setNativeProps({ text: device })

      // Setting user avatar id
      avatarRef.current.setIcon(getAvatarIcon(infoData.avatarId))

      // Setting user stake
      stakeRef.current.setNativeProps({ text: `₹${infoData.stakeInKLC}` })
      stakeInBBRef.current.setNativeProps({ text: `(${infoData.stakeInBB})` })

      tournamentStatTabRef.current.setNativeProps({ display: 'none' })
      tournamentTopScoresTabRef.current.setNativeProps({ display: 'none' })
      tournamentRecentsTabRef.current.setNativeProps({ display: 'none' })
      if (infoData.isTourney) {
        tabBarRef.current.setNativeProps({ display: 'flex' })
      } else {
        tabBarRef.current.setNativeProps({ display: 'none' })
      }

    }).current

    const show = useRef(() => {
      playerInfoModalRef?.current && playerInfoModalRef.current.show()
    }).current

    const hide = useRef(() => {
      playerInfoModalRef?.current && playerInfoModalRef.current.hide()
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
        <CustomTouchableOpacity style={styles.RowAlignedText} onPress={() => { onInfoIconPress('WTSD') }}>
          <Icon name={'info-icon-big'} color={colors.palette.yellow42} size={10} />
          <Text style={styles.OrangeProgressBarText}>WTSD</Text>
        </CustomTouchableOpacity>
        <ProgressBar ref={showDownProgressRef}/>
        <CustomTouchableOpacity style={styles.RowAlignedText} onPress={() => { onInfoIconPress('WSD') }}>
          <Text style={styles.BlueProgressBarText}>WSD</Text>
          <Icon name={'info-icon-big'} color={colors.palette.blueE3} size={10} />
        </CustomTouchableOpacity>
        <View style={styles.ShowDownProgressContainer}>
          <TextInput ref={wentToShowDownStatRef} style={styles.OrangePercentageText} editable={false} underlineColorAndroid={null}/>
          <TextInput ref={wonShowDownStatRef} style={styles.BluePercentageText} editable={false} underlineColorAndroid={null}/>
        </View>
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
                      <Text style={styles.TabLabelText}>{tab}</Text>
                    </View>
                    <View ref={tabRef[index]} style={styles.ActiveTabIndicator} />
                  </CustomTouchableOpacity>
                )
              })
            }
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
                            <TextInput
                              ref={item.ref}
                              style={styles.PercentageText}
                              editable={false}
                              underlineColorAndroid={null}
                              defaultValue={'0'}
                            />
                            <Text style={styles.CategoryText}>{item.title}</Text>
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
              topScoresStats.map((row, rowIndex) => {
                console.log('row', row)
                console.log('row.tournamentName', row.tournamentName)
                return (
                  <View style={styles.TournamentScoreContainer} key={`top-score${rowIndex}`}>
                    <View style={styles.TournamentScoreNameDateContainer}>
                      <TextInput style={styles.TournamentNameText} numberOfLines={1} ref={row.tournamentName.ref} editable={false}
                        underlineColorAndroid={null}
                        defaultValue={'-'}/>
                      <TextInput style={styles.TournamentDateText} ref={row.date.ref} editable={false}
                        underlineColorAndroid={null}
                        defaultValue={'-'}/>
                    </View>
                    <View style={styles.TournamentScorePrizeContainer}>
                      <CustomImage source={images['image_stats_tour_cashed']} style={styles.TournamentPrizeImage} />
                      <Text style={styles.TournamentPrizeText} ref={row.prize.ref} />
                    </View>
                    <View style={styles.TournamentRankContainer}>
                      <Text style={styles.TournamentRankValueText} ref={row.rank.ref} />
                      <Text style={styles.TournamentRankLabelText}>Rank</Text>
                    </View>
                  </View>
                )
              })
            }
          </ScrollView>
          <ScrollView ref={tournamentRecentsTabRef} style={styles.TournamentRecentScoresContainer}>
            <View style={styles.TournamentScoreContainer}>
              <View style={styles.TournamentScoreNameDateContainer}>
                <Text style={styles.TournamentNameText} numberOfLines={1}>The Summit 25 LAC GTD RE fdfd dfdkkdf djfdfd dfdf </Text>
                <Text style={styles.TournamentDateText}>13th May 2021</Text>
              </View>
              <View style={styles.TournamentScorePrizeContainer}>
                <CustomImage source={images['image_stats_tour_cashed']} style={styles.TournamentPrizeImage} />
                <Text style={styles.TournamentPrizeText}>1.54L</Text>
              </View>
              <View style={styles.TournamentRankContainer}>
                <Text style={styles.TournamentRankValueText}>12</Text>
                <Text style={styles.TournamentRankLabelText}>Rank</Text>
              </View>
            </View>
            <View style={styles.TournamentScoreContainer}>
              <View style={styles.TournamentScoreNameDateContainer}>
                <Text style={styles.TournamentNameText} numberOfLines={1}>The Summit 25 LAC GTD RE fdfd dfdkkdf djfdfd dfdf </Text>
                <Text style={styles.TournamentDateText}>13th May 2021</Text>
              </View>
              <View style={styles.TournamentScorePrizeContainer}>
                <CustomImage source={images['image_stats_tour_cashed']} style={styles.TournamentPrizeImage} />
                <Text style={styles.TournamentPrizeText}>1.54L</Text>
              </View>
              <View style={styles.TournamentRankContainer}>
                <Text style={styles.TournamentRankValueText}>12</Text>
                <Text style={styles.TournamentRankLabelText}>Rank</Text>
              </View>
            </View>
            <View style={styles.TournamentScoreContainer}>
              <View style={styles.TournamentScoreNameDateContainer}>
                <Text style={styles.TournamentNameText} numberOfLines={1}>The Summit 25 LAC GTD RE fdfd dfdkkdf djfdfd dfdf </Text>
                <Text style={styles.TournamentDateText}>13th May 2021</Text>
              </View>
              <View style={styles.TournamentScorePrizeContainer}>
                <CustomImage source={images['image_stats_tour_cashed']} style={styles.TournamentPrizeImage} />
                <Text style={styles.TournamentPrizeText}>1.54L</Text>
              </View>
              <View style={styles.TournamentRankContainer}>
                <Text style={styles.TournamentRankValueText}>12</Text>
                <Text style={styles.TournamentRankLabelText}>Rank</Text>
              </View>
            </View>
            <View style={styles.TournamentScoreContainer}>
              <View style={styles.TournamentScoreNameDateContainer}>
                <Text style={styles.TournamentNameText} numberOfLines={1}>The Summit 25 LAC GTD RE fdfd dfdkkdf djfdfd dfdf </Text>
                <Text style={styles.TournamentDateText}>13th May 2021</Text>
              </View>
              <View style={styles.TournamentScorePrizeContainer}>
                <CustomImage source={images['image_stats_tour_cashed']} style={styles.TournamentPrizeImage} />
                <Text style={styles.TournamentPrizeText}>1.54L</Text>
              </View>
              <View style={styles.TournamentRankContainer}>
                <Text style={styles.TournamentRankValueText}>12</Text>
                <Text style={styles.TournamentRankLabelText}>Rank</Text>
              </View>
            </View>
            <View style={styles.TournamentScoreContainer}>
              <View style={styles.TournamentScoreNameDateContainer}>
                <Text style={styles.TournamentNameText} numberOfLines={1}>The Summit 25 LAC GTD RE fdfd dfdkkdf djfdfd dfdf </Text>
                <Text style={styles.TournamentDateText}>13th May 2021</Text>
              </View>
              <View style={styles.TournamentScorePrizeContainer}>
                <CustomImage source={images['image_stats_tour_cashed']} style={styles.TournamentPrizeImage} />
                <Text style={styles.TournamentPrizeText}>1.54L</Text>
              </View>
              <View style={styles.TournamentRankContainer}>
                <Text style={styles.TournamentRankValueText}>12</Text>
                <Text style={styles.TournamentRankLabelText}>Rank</Text>
              </View>
            </View>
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
              <TextInput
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
          <Text style={styles.StaticText}>{translate('pokerTable.colorTagPlayer')}</Text>
        </View>
    )).current

    const renderItem = useRef(({ item }) => {
      return (
      <CustomTouchableOpacity activeOpacity={1} style={styles.EmojiContainer} onPress={() => onEmojiPress(item.id)}>
        <CustomImage style={styles.LottieIcon} source={item.image} />
      </CustomTouchableOpacity>
      )
    }).current

    const Emojis = () => {
      return (
        <FlatList
          data={emojiData}
          numColumns={4}
          renderItem={renderItem}
          keyExtractor={item => `${item.id}`}
          maxToRenderPerBatch={8}
        />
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
        animationDuration={400}
        onBackdropPress={hideModal}
        showHeader={false}
        inOutAnimation={'fade'}
        animationInDuration={75}
        animationOutDuration={75}
        tag={'PokerModalPlayerDetails PlayerInfo'}
      >
        <View style={styles.Container}>
          <View style={styles.SubUserDetailContainer}>
            <View style={styles.ImageContainer}>
              <View style={styles.BlackImageContainer} />
              <IconAvatar ref={avatarRef} icon={getAvatarIcon(0)} style={styles.PlayerIconStyle} />
              <CustomImage style={styles.SunFlareImage} source={images['image_sun_flare']} />
              <CustomTouchableOpacity ref={editAvatarRef} style={styles.EditAvatarContainer} onPress={onPressUserInfo}>
                <CustomImage source={images['image_edit_avatar']} style={styles.EditAvatar}/>
              </CustomTouchableOpacity>
            </View>
            <View style={styles.UserDetailView}>
              <View style={styles.UserNameLevelContainer}>
                <View style={styles.InnerContainer}>
                  <TextInput ref={userNameRef} style={styles.UserDetailText} editable={false} underlineColorAndroid={null}/>
                  <TextInput ref={userLevelRef} style={styles.UserGroupText} editable={false} underlineColorAndroid={null}/>
                </View>
                <TextInput ref={userLocationRef} style={styles.UserDetailText} editable={false} underlineColorAndroid={null}/>
              </View>
              <View style={styles.DeviceDetailContainer}>
                <View style={styles.InnerContainer}>
                  <TextInput ref={stakeRef} style={[styles.UserDetailText, styles.StakeText]} editable={false} underlineColorAndroid={null} />
                  <TextInput ref={stakeInBBRef} style={[styles.UserGroupText, styles.StakeInBBText]} editable={false} underlineColorAndroid={null} />
                </View>
                <TextInput ref={userDeviceRef} style={styles.DeviceText} editable={false} underlineColorAndroid={null}/>
              </View>
            </View>
          </View>

          <View ref={playerStatsViewRef} style={styles.PlayerStatsContainer}>
            <PlayerStats/>
          </View>

          <View ref={opponentViewRef}>
            <OpponentDetails/>
          </View>

          <View ref={throwingObjectsRef} style={styles.ThrowableContainer}>
            <ThrowingObjects/>
          </View>

          <View ref={lottiesViewRef} style={styles.LottieContainer}>
            <Emojis/>
          </View>

        </View>
      </SwipeModal>
    )
  }),
)
