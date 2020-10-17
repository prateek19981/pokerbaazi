import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { IconAvatar, LottieView, SwipeModal } from '@components'
import { FlatList, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-opponent.styles'
import { colors } from '@theme'
import Preset from './poker-modal-opponent.presets'
import Progress from 'react-native-progress'

const sunFlare = require('./assets/sun-flare.png')
const colorTickGameTable = require('./assets/color-tick-game-table.png')

interface PlayerInfoProps {
  hideModal: any
  editPlayerNotes: any
  playerNoteTextRef: any
  colorLiterals: any
  setColorActive: any
  colorRefs: any
  lottiesRef: any
  smileyHandler: any
}

const getAvatarIcon = avatarId => {
  if (avatarId) {
    return 'avatar-' + (avatarId % 8)
  } else return 'avatar-0'
}

const tourneyProgress = () => (
  <View style={styles.TourneyProgressView}>
    <View style={styles.SeparateProgressView}>
      <Text style={styles.ProgressTextOrange}>ITM - 18%</Text>
      <Text style={styles.ProgressText}>% of Tourneys played</Text>
    </View>
    <View style={styles.SeparateProgressView}>
      <Text style={styles.ProgressTextBlue}>FT - 50%</Text>
      <Text style={styles.ProgressText}>% of ITM</Text>
    </View>
    <View style={styles.SeparateProgressView}>
      <Text style={styles.ProgressTextGreen}>SHIP - 2%</Text>
      <Text style={styles.ProgressText}>% of Ft</Text>
    </View>
  </View>
)

const cashGameProgress = () => (
  <View style={styles.ProgressBarContainer}>
    <Text style={styles.OrangeProgressBarText}>WATS</Text>
    <Progress.Bar
      progress={0.18}
      color={colors.palette.yellow42}
      borderColor={colors.palette.black}
      unfilledColor={colors.palette.blueE3}
      width={257}
    />
    <Text style={styles.BlueProgressBarText}>WSD</Text>
    <View style={styles.PercentageContainer}>
      <Text style={styles.OrangePercentageText}>18%</Text>
      <Text style={styles.BluePercentageText}>72%</Text>
    </View>
  </View>
)

const firstStatisticsRow = () => (
  <View style={styles.FirstRowStatView}>
    <View style={styles.SeparateStatView}>
      <Text style={styles.PercentageText}>74%</Text>
      <Text style={styles.CategoryText}>VPIP</Text>
    </View>
    <View style={styles.Separator} />

    <View style={styles.SeparateStatView}>
      <Text style={styles.PercentageText}>58%</Text>
      <Text style={styles.CategoryText}>PFR</Text>
    </View>
    <View style={styles.Separator} />

    <View style={styles.SeparateStatView}>
      <Text style={styles.PercentageText}>46%</Text>
      <Text style={styles.CategoryText}>3-Bet</Text>
    </View>
    <View style={styles.Separator} />

    <View style={styles.SeparateStatView}>
      <Text style={styles.PercentageText}>3%</Text>
      <Text style={styles.CategoryText}>Fold to 3-Bet</Text>
    </View>
  </View>
)

const secondStatisticRow = () => (
  <View style={styles.SecondRowStatView}>
    <View style={styles.SeparateStatView}>
      <Text style={styles.PercentageText}>74%</Text>
      <Text style={styles.CategoryText}>C-Bet</Text>
    </View>
    <View style={styles.Separator} />

    <View style={styles.SeparateStatView}>
      <Text style={styles.PercentageText}>58%</Text>
      <Text style={styles.CategoryText}>Fold to C-Bet</Text>
    </View>
    <View style={styles.Separator} />

    <View style={styles.SeparateStatView}>
      <Text style={styles.PercentageText}>46%</Text>
      <Text style={styles.CategoryText}>Steal</Text>
    </View>
    <View style={styles.Separator} />

    <View style={styles.SeparateStatView}>
      <Text style={styles.PercentageText}>3%</Text>
      <Text style={styles.CategoryText}>Check/Raise</Text>
    </View>
  </View>
)

export const PlayerInfo = memo(
  forwardRef((props: PlayerInfoProps, ref) => {
    const {
      hideModal,
      colorLiterals,
      setColorActive,
      colorRefs,
      playerNoteTextRef,
      editPlayerNotes,
      lottiesRef,
      smileyHandler,
    } = props

    // const [headerActive, setHeaderActive] = useState('stats')

    const playerInfoModalRef = useRef(null)
    const avatarRef = useRef(null)
    const lottiesViewRef = useRef(null)
    const opponentViewRef = useRef(null)
    const userNameRef = useRef(null)
    const userLevelRef = useRef(null)

    const setAvatarId = useRef(avatarId => {
      avatarRef.current.setIcon(getAvatarIcon(avatarId))
    }).current

    const setUserLevel = useRef(setUserLevel => {
      userLevelRef.current.setNativeProps({ text: setUserLevel })
    }).current

    const setUserName = useRef(setUserName => {
      userNameRef.current.setNativeProps({ text: setUserName })
    }).current

    const setIsOpponent = useRef(isOpponent => {
      opponentViewRef.current.setNativeProps({ opacity: isOpponent ? 1 : 0, pointerEvents: isOpponent ? 'auto' : 'none' })
      lottiesViewRef.current.setNativeProps({ opacity: isOpponent ? 0 : 1, pointerEvents: isOpponent ? 'none' : 'auto' })
    }).current

    useImperativeHandle(ref, () => ({
      show: playerInfoModalRef.current.show,
      hide: playerInfoModalRef.current.hide,
      setAvatarId,
      setIsOpponent,
      setUserLevel,
      setUserName,
    }))

    const colorTag = () => (
      <View style={styles.ColorContainer}>
        {colorLiterals.map((colour, index) => {
          return (
            <TouchableOpacity
              key={colour}
              onPress={() => setColorActive(index)}
              activeOpacity={1}
              style={[styles.ColorTag, { backgroundColor: colour }]}
            >
              <Image
                ref={ref => {
                  colorRefs[index] = ref
                }}
                source={colorTickGameTable}
              />
            </TouchableOpacity>
          )
        })}
      </View>
    )

    const renderItem = ({ item, index }) => (
      <TouchableOpacity activeOpacity={1} style={styles.EmojiContainer} onPress={() => smileyHandler(item.id, index)}>
        <View style={styles.EmojiView}>
          <LottieView
            ref={ref => {
              lottiesRef[index] = ref
            }}
            style={styles.LottieIcon}
            source={item.source}
            loop={false}
          />
        </View>
      </TouchableOpacity>
    )

    const renderOpponent = useRef(() => (
      <View ref={opponentViewRef}>
        <View style={styles.NotesHeader}>
          <Text style={styles.UserDetailText}>Player Notes</Text>
        </View>
        <View style={styles.NotesContainer}>
          <TouchableOpacity onPress={editPlayerNotes} activeOpacity={1} style={styles.NotesInput}>
            <TextInput
              pointerEvents={'none'}
              editable={false}
              ref={playerNoteTextRef}
              style={styles.NotesPlaceholder}
              placeholder={'Type here for player notes'}
              placeholderTextColor={colors.palette.grey83}
            />
          </TouchableOpacity>
          {colorTag()}
          <Text style={styles.StaticText}>You can color tag this player</Text>
        </View>
      </View>
    )).current

    const renderLotties = useRef(() => (
      <View ref={lottiesViewRef} style={styles.LottieContainer}>
        <FlatList
          data={Preset.lottie}
          numColumns={4}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
        />
      </View>
    )).current

    return (
      <SwipeModal
        ref={playerInfoModalRef}
        animationDuration={400}
        onBackdropPress={hideModal}
        showHeader={false}
        inOutAnimation={'fade'}
        animationInDuration={75}
        animationOutDuration={75}
        tag={'PokerModalOpponent PlayerInfo'}
      >
        {console.log('PokerModalOpponent PlayerInfo Render')}
        <View style={styles.Container}>
          <View style={styles.UserDetailContainer}>
            <View style={styles.SubUserDetailContainer}>
              <View style={styles.ImageContainer}>
                <View style={styles.BlackImageContainer} />
                <IconAvatar ref={avatarRef} icon={getAvatarIcon(0)} style={styles.PlayerIconStyle} />
                <Image source={sunFlare} />
              </View>
              <View style={styles.UserDetailView}>
                <View style={styles.UserNameLevelContainer}>
                  <TextInput ref={userNameRef} style={styles.UserDetailText} />
                  <TextInput ref={userLevelRef} style={styles.UserGroupText} />
                </View>
                <View style={styles.DeviceDetailContainer}>
                  <Text style={styles.UserDetailText}>New Delhi</Text>
                  <Text style={styles.DeviceText}>Device: Mobile</Text>
                </View>
              </View>
            </View>
          </View>

          {/* TODO: Need to uncomment once we have data from server */}
          {/* <View style={styles.StatisticHeader}> */}
          {/*  <TouchableOpacity */}
          {/*    activeOpacity={1} */}
          {/*    onPress={() => setHeaderActive('stats')} */}
          {/*    style={styles.StatsFirstHeader} */}
          {/*  > */}
          {/*    <View style={styles.RowContainer}> */}
          {/*      <Text style={styles.UserDetailText}> */}
          {/*        {routeName === 'CashGame' ? 'Cash Game Stats' : 'Tournament Stats'} */}
          {/*      </Text> */}
          {/*      <Icon name={'info-icon-small'} color={colors.palette.white} size={20} style={styles.InfoIconStyles}/> */}
          {/*    </View> */}
          {/*    {headerActive === 'stats' ? <View style={styles.BlueBarView}/> : null} */}
          {/*  </TouchableOpacity> */}
          {/*  <TouchableOpacity */}
          {/*    activeOpacity={1} */}
          {/*    onPress={() => setHeaderActive('achievements')} */}
          {/*    style={styles.StatsSecondHeader} */}
          {/*  > */}
          {/*    <Text style={styles.UserDetailText}>Achievements</Text> */}
          {/*    {headerActive !== 'stats' ? <View style={styles.BlueBarView}/> : null} */}
          {/*  </TouchableOpacity> */}
          {/* </View> */}

          {/* <View style={styles.StatisticContainer}> */}
          {/*  <View style={styles.SubStatContainer}> */}
          {/*    {firstStatisticsRow()} */}
          {/*    {secondStatisticRow()} */}
          {/*  </View> */}
          {/*  {routeName === 'CashGame' ? cashGameProgress() : tourneyProgress()} */}
          {/* </View> */}

          <View>
            {renderOpponent()}
            {renderLotties()}
          </View>
        </View>
      </SwipeModal>
    )
  }),
)
