import React, { FunctionComponent as Component, memo, useEffect, useRef, useState } from 'react'
import { FlatList, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import * as Progress from 'react-native-progress'
import { CardView, IconAvatar, LottieView } from '@components'
import Modal from 'react-native-modal'
import { styles } from './table-modal-opponent.styles'
import { TableModalOpponentProps } from './table-modal-opponent.props'
import Preset from './table-modal-opponent.presets'
import { colors } from '@theme'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { DrawerActions, useNavigation } from '@react-navigation/native'

const colorTickGameTable = require('./assets/color-tick-game-table.png')
const sunFlare = require('./assets/sun-flare.png')

export const TableModalOpponent: Component<TableModalOpponentProps> = memo(
  observer(props => {
    const [headerActive, setHeaderActive] = useState('stats')
    const [colorActive, setColorActive] = useState('0')
    const [inputPopup, setInputPopup] = useState(false)
    const [playerNotes, setPlayerNotes] = useState('')
    const store = useStores()
    const navigation = useNavigation()
    const tableId = props.tableId
    const gameTable = tableId && store.GameTables.get(tableId)
    const { userAvatarIcon = 'avatar-0', userLevelText = '-', userNickName, onUserAvatarPress } = props

    const playerNote = gameTable && gameTable.playerNotes
    // console.log('PlayerNotes', playerNote, userNickName)

    const opponentHandler = () => {
      // console.log('UserName', playerNote, userNickName)
      if (playerNote[userNickName]) {
        setPlayerNotes(playerNote[userNickName].message)
        setColorActive(playerNote[userNickName].color)
      }
    }

    useEffect(() => {
      const playerNote = gameTable && gameTable.playerNotes
      props.opponent && opponentHandler()
    }, [gameTable, props.opponent])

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

    const colorActiveHandler = () => {
      const color = colorLiterals.find(item => item.colorId === colorActive)
      console.log('Color chosen', color.colorId)
      // @ts-ignore
      gameTable &&
        gameTable.updatePlayerNotes(userNickName, playerNotes, 'add', gameTable.roomId, color.colorId, 'ADD_PLAYER')
      return color.colorActive.backgroundColor
    }

    const playerNotesHandler = () => {
      const color = colorLiterals.find(item => item.colorId === colorActive)
      // @ts-ignore
      gameTable &&
        gameTable.updatePlayerNotes(userNickName, playerNotes, 'add', gameTable.roomId, color.colorId, 'ADD_PLAYER')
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
      <Modal
        backdropColor={colors.palette.black90}
        useNativeDriver={true}
        isVisible={inputPopup}
        onSwipeComplete={() => {
          setInputPopup(false)
        }}
        backdropOpacity={1}
        backdropTransitionOutTiming={0}
        swipeDirection={['down']}
        scrollOffset={10}
        propagateSwipe={true}
        hideModalContentWhileAnimating={true}
        onBackdropPress={() => {
          setInputPopup(false)
        }}
        style={[styles.ModalStyle, styles.NoteInputModal]}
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
              value={playerNotes}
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
      </Modal>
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

    const getUserAvatarComponent = () => (
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={onUserAvatarPress || (() => navigation.dispatch(DrawerActions.toggleDrawer()))}
      >
        <IconAvatar icon={userAvatarIcon} style={styles.PlayerIconStyle} />
      </TouchableOpacity>
    )

    return inputPopup !== true ? (
      <Modal
        backdropColor={colors.palette.black90}
        useNativeDriver={true}
        isVisible={props.visible}
        backdropOpacity={1}
        backdropTransitionOutTiming={0}
        swipeDirection={['down']}
        scrollOffset={10}
        propagateSwipe={true}
        hideModalContentWhileAnimating={true}
        onBackdropPress={() => {
          props.toggleModal(false)
        }}
        onSwipeComplete={() => {
          props.toggleModal(false)
        }}
        style={styles.ModalStyle}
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

          {/* <View style={styles.StatisticHeader}> */}
          {/*  <TouchableOpacity */}
          {/*    activeOpacity={1} */}
          {/*    onPress={() => setHeaderActive('stats')} */}
          {/*    style={styles.StatsFirstHeader} */}
          {/*  > */}
          {/*    <View style={styles.RowContainer}> */}
          {/*      <Text style={styles.UserDetailText}> */}
          {/*        {props.routeName === 'CashGame' ? 'Cash Game Stats' : 'Tournament Stats'} */}
          {/*      </Text> */}
          {/*      <InfoIcon style={styles.InfoIconStyles}/> */}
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
          {/*  {props.routeName === 'CashGame' ? cashGameProgress() : tourneyProgress()} */}
          {/* </View> */}

          {props.keyName === 'opponent' ? (
            <View>
              <View style={styles.NotesHeader}>
                <Text style={styles.UserDetailText}>Player Notes</Text>
              </View>
              <View style={styles.NotesContainer}>
                <TouchableOpacity onPress={() => setInputPopup(true)} activeOpacity={1} style={styles.NotesInput}>
                  <Text style={styles.NotesPlaceholder}>
                    {playerNotes.length > 0 ? playerNotes : 'Type here for player notes'}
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
      </Modal>
    ) : (
      notesInputContainer()
    )
  }),
)
