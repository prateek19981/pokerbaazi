import React, { ForwardedRef, forwardRef, Fragment, memo, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { IconAvatar, SwipeModal, RNProgress } from '@components'
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-player-details.styles'
import { colors, Icon } from '@theme'
import { convertNumberToCommasKLC, Device, FlatList, images } from '@utils'
import { CustomImage } from '../../components/custom-image/custom-image'
import { useNavigation } from '@react-navigation/native'
import { Sentry } from '@services'
import Medal from '../drawer-my-career/assets/medal.svg'
import Trophy from '../drawer-my-career/assets/trophy.svg'
import Cup from '../drawer-my-career/assets/cup.svg'

const ITEM_HEIGHT = 72

interface PlayerInfoProps {
  hideModal: any
  editPlayerNotes: any
  playerNoteTextRef: any
  colorLiterals: any
  onPressColorTag: any
  colorRefs: any
  lottiesRef: any
  emojiHandler: any
  onInfoIconPress: any
  emojiData: any
}

interface StatsRowProps {
  onInfoIconPress: (fieldName: string) => void
}

interface PlayerInfoData {
  username: string,
  level: string,
  location: string,
  avatarId: number,
  isOpponent: boolean,
  isAnonymous: boolean,
  device: string
  stake: string | number
  stakeInBB: string
}

interface PlayerInfoRef {
  show: () => void,
  hide: () => void,
  setPlayerInfoData: (infoData: PlayerInfoData) => void,
  setStasticsData: (data, tourneyStats) => void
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

const secondStatisticRowTitle = [
  { title: 'C-Bet', label: 'cbet' },
  { title: 'Fold to C-Bet', label: 'foldToCbet' },
  { title: 'Steal', label: 'steal' },
  { title: 'Check/Raise', label: 'checkRaise' }
]

const tournametStats = [
  [
    { ref: { current: null }, title: 'Total Winnings', label: 'totalWinnings', preFix: '₹', image: 'image_stats_total_cashes' },
    { ref: { current: null }, title: 'Tournaments Won', label: 'tournamentsWon', preFix: '', image: 'image_stats_tour_won' }
  ],
  [
    { ref: { current: null }, title: 'Tournaments Cashed', label: 'tournamentsCashed', preFix: '', image: 'image_stats_tour_cashed' },
    { ref: { current: null }, title: 'Tournaments Played', label: 'tournamentsPlayed', preFix: '', image: 'image_stats_tour_played' }
  ],
]

const tabs = ['Game Stats', 'Tournament Stats']

export const PlayerInfo = memo(
  forwardRef((props: PlayerInfoProps, ref: ForwardedRef <PlayerInfoRef>) => {
    const {
      hideModal,
      colorLiterals,
      onPressColorTag,
      colorRefs,
      playerNoteTextRef,
      editPlayerNotes,
      lottiesRef,
      emojiHandler,
      emojiData,
      onInfoIconPress
    } = props

    const playerInfoModalRef = useRef(null)
    const avatarRef = useRef(null)
    const lottiesViewRef = useRef(null)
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
    const tabRef = [useRef(null), useRef(null)]
    const gameStatTabRef = useRef(null)
    const tournamentStatTabRef = useRef(null)
    const tabBarRef = useRef(null)

    const navigation = useNavigation()

    const setLocation = useRef(location => {
      userLocationRef.current.setNativeProps({ text: location })
    }).current

    const setIsOpponent = useRef((isOpponent: boolean, isAnonymus: boolean) => {
      opponentViewRef.current && opponentViewRef.current.setNativeProps({ display: (isOpponent && !isAnonymus) ? 'flex' : 'none' })
      editAvatarRef.current && editAvatarRef.current.setNativeProps(isOpponent ? { display: 'none', position: 'relative' } : { display: 'flex', position: 'absolute' })
      lottiesViewRef.current && lottiesViewRef.current.setNativeProps({ display: isOpponent ? 'none' : 'flex' })
    }).current

    const statsData = useMemo(() => statsInfo.map((item, index) => {
      return { title: item.title, label: item.label, ref: { current: null }, hasSeparator: index !== statsInfo.length - 1 && index !== 3 } }
    ), [])

    const infoField = useRef((fieldName) => (
      <TouchableOpacity style={styles.RowAlignedText} activeOpacity={0.6} onPress={() => { onInfoIconPress(fieldName) }}>
        <Text style={styles.CategoryText}>{fieldName}</Text>
        <Icon name={'info-icon-big'} color={colors.palette.grey9A} size={10} />
      </TouchableOpacity>
    )).current

    const statsRow = useRef(() => {
      const { onInfoIconPress } = props

      return (
        <Fragment>
          <View style={styles.HorizontalLine}/>
          <View style={styles.SecondRowStatView}>
            {statsData.map((item, index) => (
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
            ))}
          </View>
        </Fragment>
      )
    }).current

    const onTabChange = (index) => {
      if (index === 0) {
        tabRef[1].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[0].current.setNativeProps({ backgroundColor: colors.palette.blueE7 })
        gameStatTabRef.current.setNativeProps({ display: 'flex' })
        tournamentStatTabRef.current.setNativeProps({ display: 'none' })
      } else {
        tabRef[0].current.setNativeProps({ backgroundColor: colors.palette.black1C })
        tabRef[1].current.setNativeProps({ backgroundColor: colors.palette.blueE7 })
        gameStatTabRef.current.setNativeProps({ display: 'none' })
        tournamentStatTabRef.current.setNativeProps({ display: 'flex' })
      }
    }

    const setStasticsData = useRef((stats) => {
      const { careerStats, tourneyStats } = stats
      const _formatStatsData = formatStatsData(careerStats)
      statsData.forEach(item => {
        item.ref.current.setNativeProps({ text: _formatStatsData(item.label) })
      })
      if (tourneyStats) {
        tabBarRef.current.setNativeProps({ display: 'flex' })
        tournametStats.forEach(row => {
          row.forEach(item => {
            const text = `${item.preFix}${convertNumberToCommasKLC(tourneyStats[item.label] || 0, false, true)}`
            item.ref.current.setNativeProps({ text })
          })
        })
      } else {
        tabBarRef.current.setNativeProps({ display: 'none' })
      }
      wentToShowDownStatRef.current.setNativeProps({ text: _formatStatsData('wtsd') })
      wonShowDownStatRef.current.setNativeProps({ text: _formatStatsData('wsd') })
      showDownProgressRef.current.updateShowDownProgress(careerStats)
      onTabChange(0)
    }).current

    const setPlayerInfoData = useRef((infoData: PlayerInfoData) => {
      // Setting username
      userNameRef.current.setNativeProps({ text: infoData.username })

      // Setting whether the user is opponent and anonymous or not
      setIsOpponent(infoData.isOpponent, infoData.isAnonymous)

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
      stakeRef.current.setNativeProps({ text: `₹${infoData.stake}` })
      stakeInBBRef.current.setNativeProps({ text: `(${infoData.stakeInBB})` })

    }).current

    const show = () => {
      if (!playerInfoModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-info, method: show, ref: playerInfoModalRef, refValue: ${playerInfoModalRef}`)
      }
      playerInfoModalRef.current && playerInfoModalRef.current.show()
    }

    const hide = () => {
      if (!playerInfoModalRef?.current) {
        Sentry.log(`Screen: poker-modal-player-info, method: hide, ref: playerInfoModalRef, refValue: ${playerInfoModalRef}`)
      }
      playerInfoModalRef.current && playerInfoModalRef.current.hide()
    }

    useImperativeHandle(ref, () => ({ show, hide, setPlayerInfoData, setStasticsData }))

    const colorTag = () => (
      <View style={styles.ColorContainer}>
        {colorLiterals.map((colour, index) => (
          <TouchableOpacity
            key={colour}
            onPress={() => onPressColorTag(index)}
            activeOpacity={1}
            style={index === 0 ? {} : [styles.ColorTag, { backgroundColor: colour }]}
          >
            {index === 0 ? (
              <CustomImage source={images['image_no_color']} style={styles.NoColorImage} />
            ) : (
              <CustomImage
                ref={ref => {
                  colorRefs[index] = ref
                }}
                source={images['image_color_tick_game_table']}
                style={styles.ColorTickImage}
              />
            )}
          </TouchableOpacity>
        ))}
      </View>
    )

    const renderItem = ({ item, index }) => {
      return (
        <TouchableOpacity activeOpacity={1} style={styles.EmojiContainer} onPress={() => { emojiHandler(item.id) }}>
          <CustomImage ref={ref => { lottiesRef[index] = ref }} style={styles.LottieIcon} source={item.image} />
        </TouchableOpacity>
      ) }

    const renderOpponent = () => (
      <View ref={opponentViewRef}>
        <View style={styles.NotesHeader}>
          <Text style={styles.UserDetailText}>Player Notes</Text>
        </View>
        <View style={styles.NotesContainer}>
          <ScrollView style={styles.NotesInput} showsVerticalScrollIndicator={false}>
            <TouchableOpacity onPress={editPlayerNotes} activeOpacity={1}>
              <TextInput
                pointerEvents={'none'}
                editable={false}
                ref={playerNoteTextRef}
                style={styles.NotesPlaceholder}
                placeholder={'Type here for player notes'}
                placeholderTextColor={colors.palette.grey83}
                underlineColorAndroid={null}
                multiline={true}
                textAlignVertical={'top'}
              />
            </TouchableOpacity>
          </ScrollView>
          {colorTag()}
          <Text style={styles.StaticText}>You can color tag this player</Text>
        </View>
      </View>
    )

    const getItemLayout = (data, index) => {
      return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
    }
    const renderLotties = () =>
      (<FlatList
        ref={lottiesViewRef}
        data={emojiData}
        numColumns={4}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        maxToRenderPerBatch={8}
        style={styles.LottieContainer}
        getItemLayout={getItemLayout}
      />
      )

    const showDownProgress = useRef(() => (
      <View style={styles.ProgressBarContainer}>
        <TouchableOpacity activeOpacity={0.6} style={styles.RowAlignedText} onPress={() => { onInfoIconPress('WTSD') }}>
          <Icon name={'info-icon-big'} color={colors.palette.yellow42} size={10} />
          <Text style={styles.OrangeProgressBarText}>WTSD</Text>
        </TouchableOpacity>
        <ProgressBar ref={showDownProgressRef}/>
        <TouchableOpacity activeOpacity={0.6} style={styles.RowAlignedText} onPress={() => { onInfoIconPress('WSD') }}>
          <Text style={styles.BlueProgressBarText}>WSD</Text>
          <Icon name={'info-icon-big'} color={colors.palette.blueE3} size={10} />
        </TouchableOpacity>
        <View style={styles.ShowDownProgressContainer}>
          <TextInput ref={wentToShowDownStatRef} style={styles.OrangePercentageText} editable={false} underlineColorAndroid={null}/>
          <TextInput ref={wonShowDownStatRef} style={styles.BluePercentageText} editable={false} underlineColorAndroid={null}/>
        </View>
      </View>
    )).current

    const onPressUserInfo = (screen = null, params = {}) => {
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
              <TouchableOpacity ref={editAvatarRef} style={styles.EditAvatarContainer} onPress={onPressUserInfo} activeOpacity={0.6}>
                <CustomImage source={images['image_edit_avatar']} style={styles.EditAvatar}/>
              </TouchableOpacity>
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
          <View ref={tabBarRef} style={styles.TabContainer}>
            {tabs.map((tab, index) => {
              return (
                <TouchableOpacity onPress={() => onTabChange(index)} key={tab} style={styles.TabLabelContainer}>
                  <View style={styles.TabLabelContainer}>
                    <Text style={styles.TabLabelText}>{tab}</Text>
                  </View>
                  <View ref={tabRef[index]} style={styles.ActiveTabIndicator} />
                </TouchableOpacity>
              )
            })}
          </View>
          <View ref={gameStatTabRef} style={styles.StatisticContainer}>
            {statsRow()}
            {showDownProgress()}
          </View>
          <View ref={tournamentStatTabRef} style={styles.TournamentStatisticContainer}>
            {tournametStats.map((row, rowIndex) => {
              return (
                <View key={rowIndex} style={[styles.InfoDataRowWrapper, rowIndex !== 0 && styles.TopBorder]}>
                  {row.map((item, index) => {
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
                  })}
                </View>
              )
            })}
          </View>
          {renderOpponent()}
          {renderLotties()}
        </View>
      </SwipeModal>
    )
  }),
)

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
      <View style={styles.OverlapedProgressView}>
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
