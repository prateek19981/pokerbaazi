import React, { FunctionComponent as Component, memo, useEffect, useRef, useState } from 'react'
import { FlatList, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import * as Progress from 'react-native-progress'
import { CardView, IconAvatar, LottieView, SwipeModal } from '@components'
import { styles } from './table-modal-opponent.styles'
import { TableModalOpponentProps } from './table-modal-opponent.props'
import Preset from './table-modal-opponent.presets'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { DrawerActions, useNavigation } from '@react-navigation/native'

const colorTickGameTable = require('./assets/color-tick-game-table.png')
const sunFlare = require('./assets/sun-flare.png')

const colorLiterals = [
  {
    colorActive: styles.YellowBg,
    colorId: '0',
  },
  {
    colorActive: styles.OrangeBg,
    colorId: '1',
  },
  {
    colorActive: styles.RedBg,
    colorId: '2',
  },
  {
    colorActive: styles.PinkBg,
    colorId: '3',
  },
  {
    colorActive: styles.BlueBg,
    colorId: '4',
  },
  {
    colorActive: styles.TurquoiseBg,
    colorId: '5',
  },
]

const getAvatarIcon = avatarId => {
  if (avatarId) {
    return 'avatar-' + (avatarId % 8)
  } else return 'avatar-0'
}

export const TableModalOpponent: Component<TableModalOpponentProps> = memo(
  observer(props => {
    const { visible, tableId, seatId, opponent, onCloseModal, routeName } = props
    const navigation = useNavigation()
    const [headerActive, setHeaderActive] = useState('stats')
    const [colorActive, setColorActive] = useState('0')
    const [inputPopup, setInputPopup] = useState(false)
    const [playerNote, setPlayerNotes] = useState('')
    const store = useStores()
    const [playerData, setPlayerData] = useState({
      userNickName: '-',
      userLevelText: '-',
      avatarId: 0,
      isOpponent: false,
    })
    const gameTable = tableId && store.GameTables.get(tableId)
    const playerNotes = gameTable && gameTable.playerNotes

    const { userNickName, userLevelText, avatarId, isOpponent } = playerData

    const opponentHandler = () => {
      if (playerNotes && playerNotes[userNickName]) {
        setPlayerNotes(playerNotes[userNickName].message)
        setColorActive(playerNotes[userNickName].color)
      }
    }

    useEffect(() => {
      opponent && opponentHandler()
      if (opponent != null) {
        const player = gameTable && gameTable.seatInfoDataList.find(item => item.seatId === seatId)
        setPlayerData({
          userNickName: player && player.userName,
          userLevelText: (player && player.level) || '-',
          avatarId: player && player.avatarId,
          isOpponent: opponent,
        })
      }
    }, [gameTable, opponent])

    const colorActiveHandler = () => {
      const color = colorLiterals.find(item => item.colorId === colorActive)
      gameTable && gameTable.updatePlayerNotes(userNickName, playerNote, 'add', color.colorId, 'ADD_PLAYER')
      return color.colorActive.backgroundColor
    }

    const playerNotesHandler = () => {
      const color = colorLiterals.find(item => item.colorId === colorActive)
      gameTable && gameTable.updatePlayerNotes(userNickName, playerNote, 'add', color.colorId, 'ADD_PLAYER')
      setInputPopup(false)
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

    const colorTag = () => (
      <View style={styles.ColorContainer}>
        {colorLiterals.map((item, index) => {
          return (
            <TouchableOpacity
              key={item.colorId}
              onPress={() => setColorActive(item.colorId)}
              activeOpacity={1}
              style={[styles.ColorTag, item.colorActive]}
            >
              {colorActive === item.colorId ? <Image source={colorTickGameTable} /> : null}
            </TouchableOpacity>
          )
        })}
      </View>
    )

    const notesInputContainer = () => (
      <SwipeModal
        isVisible={inputPopup}
        onBackdropPress={() => setInputPopup(false)}
        onModalHide={() => setInputPopup(false)}
        showHeader={false}
        enableSwipe={false}
      >
        <View style={styles.NotesInputContainer}>
          <View style={styles.NotesHeader}>
            <Text style={styles.UserDetailText}>{userNickName}</Text>
          </View>
          <TouchableOpacity activeOpacity={1} style={styles.NotesTextInput}>
            <TextInput
              multiline={true}
              autoFocus={true}
              maxLength={250}
              placeholder={'Type here for player notes'}
              style={[styles.Input, { color: colorActiveHandler() }]}
              placeholderTextColor={colors.palette.grey83}
              value={playerNote}
              onChangeText={text => setPlayerNotes(text)}
            />
          </TouchableOpacity>
          <Text style={styles.StaticNoteText}>Maximum characters allowed for notes is 250 characters</Text>

          <View style={styles.ButtonContainer}>
            <TouchableOpacity activeOpacity={0.6} onPress={() => setInputPopup(false)}>
              <CardView style={styles.CancelButton}>
                <Text style={styles.ButtonText}>Cancel</Text>
              </CardView>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.6} style={styles.SaveContainer} onPress={playerNotesHandler}>
              <CardView style={styles.SaveButton}>
                <Text style={styles.ButtonText}>Save</Text>
              </CardView>
            </TouchableOpacity>
          </View>
        </View>
      </SwipeModal>
    )

    const lottiesRef = Preset.lottie.map(() => ({
      ref: useRef(null),
    }))

    const smileyHandler = (smileyId, index) => {
      lottiesRef[index].ref.current.play()
      gameTable && gameTable.sendSmiley(smileyId)
    }

    const renderItem = ({ item, index }) => (
      <TouchableOpacity activeOpacity={1} style={styles.EmojiContainer} onPress={() => smileyHandler(item.id, index)}>
        <View style={styles.EmojiView}>
          <LottieView ref={lottiesRef[index].ref} style={styles.LottieIcon} source={item.source} loop={false} />
        </View>
      </TouchableOpacity>
    )

    const lottieContainer = () => (
      <View style={styles.LottieContainer}>
        <FlatList
          data={Preset.lottie}
          numColumns={4}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
        />
      </View>
    )

    const getUserAvatarComponent = () => <IconAvatar icon={getAvatarIcon(avatarId)} style={styles.PlayerIconStyle} />

    return inputPopup !== true ? (
      <SwipeModal
        isVisible={visible}
        onBackdropPress={visible && onCloseModal}
        onModalHide={visible && onCloseModal}
        showHeader={false}
      >
        <View style={styles.Container}>
          <View style={styles.UserDetailContainer}>
            <View style={styles.SubUserDetailContainer}>
              <View style={styles.ImageContainer}>
                <View style={styles.BlackImageContainer} />
                {/* <PlayerIcon style={styles.PlayerIconStyle} /> */}
                {getUserAvatarComponent()}
                <Image source={sunFlare} />
              </View>
              <View style={styles.UserDetailView}>
                <Text style={styles.UserDetailText}>
                  {userNickName} <Text style={styles.UserGroupText}>({userLevelText})</Text>
                </Text>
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

          {isOpponent ? (
            <View>
              <View style={styles.NotesHeader}>
                <Text style={styles.UserDetailText}>Player Notes</Text>
              </View>
              <View style={styles.NotesContainer}>
                <TouchableOpacity onPress={() => setInputPopup(true)} activeOpacity={1} style={styles.NotesInput}>
                  <Text style={styles.NotesPlaceholder}>
                    {playerNote.length ? playerNote : 'Type here for player notes'}
                  </Text>
                </TouchableOpacity>
                {colorTag()}
                <Text style={styles.StaticText}>You can color tag this player</Text>
              </View>
            </View>
          ) : (
            lottieContainer()
          )}
        </View>
      </SwipeModal>
    ) : (
      notesInputContainer()
    )
  }),
)
