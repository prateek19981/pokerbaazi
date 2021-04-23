import React, { forwardRef, memo, useImperativeHandle, useRef, useState, useMemo } from 'react'
import { IconAvatar, LottieView, SwipeModal } from '@components'
import {
  KeyboardAvoidingView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { FlatList } from 'react-native-gesture-handler'
import { styles } from './poker-modal-player-details.styles'
import { colors, Icon } from '@theme'
import Preset from './poker-modal-player-details.presets'
import * as Progress from 'react-native-progress'
import { Device, images } from '@utils'
import { CustomImage } from '../../components/custom-image/custom-image'
import user from '../../models/user/user'
import { useNavigation } from '@react-navigation/native'

const sunFlare = images['image_sun_flare']
const colorTickGameTable = images['image_color_tick_game_table']
const editAvatarImage = images['image_edit_avatar']
const noColor = images['image_no_color']
const ITEM_HEIGHT = 72

interface PlayerInfoProps {
  hideModal: any
  editPlayerNotes: any
  playerNoteTextRef: any
  colorLiterals: any
  setColorActive: any
  colorRefs: any
  lottiesRef: any
  emojiHandler: any
  onInfoIconPress: any
  playerNotesHandler: any
  emojiData: any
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

// const tourneyProgress = () => (
//   <View style={styles.TourneyProgressView}>
//     <View style={styles.SeparateProgressView}>
//       <Text style={styles.ProgressTextOrange}>ITM - 18%</Text>
//       <Text style={styles.ProgressText}>% of Tourneys played</Text>
//     </View>
//     <View style={styles.SeparateProgressView}>
//       <Text style={styles.ProgressTextBlue}>FT - 50%</Text>
//       <Text style={styles.ProgressText}>% of ITM</Text>
//     </View>
//     <View style={styles.SeparateProgressView}>
//       <Text style={styles.ProgressTextGreen}>SHIP - 2%</Text>
//       <Text style={styles.ProgressText}>% of Ft</Text>
//     </View>
//   </View>
// )

export const PlayerInfo = memo(
  forwardRef((props: PlayerInfoProps, ref) => {
    const {
      hideModal,
      colorLiterals,
      setColorActive,
      playerNotesHandler,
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
    const stasticsViewRef = useRef(null)
    const vpipStatRef = useRef(null)
    const cBetStatRef = useRef(null)
    const pfrStatRef = useRef(null)
    const threeBetStatRef = useRef(null)
    const foldToThreeBetStatRef = useRef(null)
    const foldToCbetStatRef = useRef(null)
    const stealStatRef = useRef(null)
    const checkRaiseStatRef = useRef(null)
    const wonShowDownStatRef = useRef(null)
    const wentToShowDownStatRef = useRef(null)
    const showDownProgressRef = useRef(null)
    const noStasticsViewRef = useRef(null)

    const navigation = useNavigation()

    const setAvatarId = useRef(avatarId => {
      avatarRef.current.setIcon(getAvatarIcon(avatarId))
    }).current

    const setUserLevel = useRef(userLevel => {
      userLevelRef.current.setNativeProps({ text: '' })
    }).current

    const setUserName = useRef(userName => {
      userNameRef.current.setNativeProps({ text: userName })
    }).current

    const setUserDevice = useRef(userDevice => {
      const device = userDevice ? `Device: ${userDevice}` : ''
      userDeviceRef.current.setNativeProps({ text: device })
    }).current

    const setLocation = useRef(location => {
      let stateName = location
      const locations = location.split(',')
      if (locations.length > 1) {
        stateName = locations[1].trim()
      }
      userLocationRef.current.setNativeProps({ text: stateName })
    }).current

    const setIsOpponent = useRef((isOpponent: boolean, isAnonymus: boolean) => {
      opponentViewRef.current && opponentViewRef.current.setNativeProps({ display: (isOpponent && !isAnonymus) ? 'flex' : 'none' })
      editAvatarRef.current && editAvatarRef.current.setNativeProps(isOpponent ? { display: 'none', position: 'relative' } : { display: 'flex', position: 'absolute' })
      lottiesViewRef.current && lottiesViewRef.current.setNativeProps({ display: isOpponent ? 'none' : 'flex' })

    }).current

    const setStasticsLoader = useRef(() => {
      noStasticsViewRef.current.setNativeProps({ display: 'none' })
      stasticsViewRef.current.setNativeProps({ display: 'flex' })
    }).current

    const setNoStasticsFoundView = useRef(() => {
      stasticsViewRef.current.setNativeProps({ display: 'none' })
      noStasticsViewRef.current.setNativeProps({ display: 'flex' })
    }).current

    const setStasticsData = useRef(data => {
      const _formatStatsData = formatStatsData(data)
      vpipStatRef.current.setNativeProps({ text: _formatStatsData('vpip') })
      pfrStatRef.current.setNativeProps({ text: _formatStatsData('pfr') })
      threeBetStatRef.current.setNativeProps({ text: _formatStatsData('threeBet') })
      foldToThreeBetStatRef.current.setNativeProps({ text: _formatStatsData('foldToThreeBet') })
      cBetStatRef.current.setNativeProps({ text: _formatStatsData('cbet') })
      foldToCbetStatRef.current.setNativeProps({ text: _formatStatsData('foldToCbet') })
      stealStatRef.current.setNativeProps({ text: _formatStatsData('steal') })
      checkRaiseStatRef.current.setNativeProps({ text: _formatStatsData('checkRaise') })
      wentToShowDownStatRef.current.setNativeProps({ text: _formatStatsData('wtsd') })
      wonShowDownStatRef.current.setNativeProps({ text: _formatStatsData('wsd') })
      showDownProgressRef.current.updateShowDownProgress(data)
    }).current

    const hide = useRef(() => {
      playerInfoModalRef.current.hide()
    }).current

    useImperativeHandle(ref, () => ({
      show: playerInfoModalRef.current.show,
      hide,
      setAvatarId,
      setIsOpponent,
      setUserLevel,
      setUserName,
      setLocation,
      setUserDevice,
      setStasticsLoader,
      setStasticsData,
      setNoStasticsFoundView,
    }))

    const onPressColorTag = (index) => {
      setColorActive(index)
      playerNotesHandler()
    }

    const colorTag = () => (
      <View style={styles.ColorContainer}>
        {colorLiterals.map((colour, index) => {
          if (index === 0) {
            return (
              <TouchableOpacity
                key={colour}
                onPress={() => onPressColorTag(index)}
                activeOpacity={1}
              >
                <CustomImage source={noColor} style={styles.NoColorImage}/>
              </TouchableOpacity>
            )
          }
          return (
            <TouchableOpacity
              key={colour}
              onPress={() => onPressColorTag(index)}
              activeOpacity={1}
              style={[styles.ColorTag, { backgroundColor: colour }]}
            >
              <CustomImage ref={ref => { colorRefs[index] = ref }} source={colorTickGameTable} style={styles.ColorTickImage}/>
            </TouchableOpacity>
          )
        })}
      </View>
    )

    const renderItem = ({ item, index }) => {
      return (
        <TouchableOpacity activeOpacity={1} style={styles.EmojiContainer} onPress={() => emojiHandler(item.id)}>
          <CustomImage ref={ref => { lottiesRef[index] = ref }} style={styles.LottieIcon} source={item.image} />
        </TouchableOpacity>
      ) }

    const renderOpponent = () => (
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
              underlineColorAndroid={null}
            />
          </TouchableOpacity>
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

    const infoField = useRef((fieldName) => (
      <TouchableOpacity style={styles.RowAlignedText} activeOpacity={0.6} onPress={() => { onInfoIconPress(fieldName) }}>
        <Text style={styles.CategoryText}>{fieldName}</Text>
        <Icon name={'info-icon-big'} color={colors.palette.grey9A} size={10} />
      </TouchableOpacity>
    )).current

    const firstStatisticsRow = useRef(() => (
      <View style={styles.FirstRowStatView}>
        <View style={styles.SeparateStatView}>
          <TextInput ref={vpipStatRef} style={styles.PercentageText} editable={false} underlineColorAndroid={null} defaultValue={'0%'}/>
          {infoField('VPIP')}
        </View>
        <View style={styles.Separator} />

        <View style={styles.SeparateStatView}>
          <TextInput ref={pfrStatRef} style={styles.PercentageText} editable={false} underlineColorAndroid={null} defaultValue={'0%'}/>
          {infoField('PFR')}
        </View>
        <View style={styles.Separator} />

        <View style={styles.SeparateStatView}>
          <TextInput ref={threeBetStatRef} style={styles.PercentageText} editable={false} underlineColorAndroid={null} defaultValue={'0%'}/>
          {infoField('3-Bet')}
        </View>
        <View style={styles.Separator} />

        <View style={styles.SeparateStatView}>
          <TextInput ref={foldToThreeBetStatRef} style={styles.PercentageText} editable={false} underlineColorAndroid={null} defaultValue={'0%'}/>
          {infoField('Fold to 3-Bet')}
        </View>
      </View>
    )).current

    const secondStatisticRow = useRef(() => (
      <View style={styles.SecondRowStatView}>
        <View style={styles.SeparateStatView}>
          <TextInput ref={cBetStatRef} style={styles.PercentageText} editable={false} underlineColorAndroid={null} defaultValue={'0%'}/>
          {infoField('C-Bet')}
        </View>
        <View style={styles.Separator} />

        <View style={styles.SeparateStatView}>
          <TextInput ref={foldToCbetStatRef} style={styles.PercentageText} editable={false} underlineColorAndroid={null} defaultValue={'0%'}/>
          {infoField('Fold to C-Bet')}
        </View>
        <View style={styles.Separator} />

        <View style={styles.SeparateStatView}>
          <TextInput ref={stealStatRef} style={styles.PercentageText} editable={false} underlineColorAndroid={null} defaultValue={'0%'}/>
          {infoField('Steal')}
        </View>
        <View style={styles.Separator} />

        <View style={styles.SeparateStatView}>
          <TextInput ref={checkRaiseStatRef} style={styles.PercentageText} editable={false} underlineColorAndroid={null} defaultValue={'0%'}/>
          {infoField('Check/Raise')}
        </View>
      </View>
    )).current

    const showDownProgress = useRef(() => (
      <View style={styles.ProgressBarContainer}>
        <TouchableOpacity activeOpacity={0.6} style={styles.RowAlignedText} onPress={() => { onInfoIconPress('WSD') }}>
          <Icon name={'info-icon-big'} color={colors.palette.yellow42} size={10} />
          <Text style={styles.OrangeProgressBarText}>WSD</Text>
        </TouchableOpacity>
        <ProgressBar ref={showDownProgressRef}/>
        <TouchableOpacity activeOpacity={0.6} style={styles.RowAlignedText} onPress={() => { onInfoIconPress('WTSD') }}>
          <Text style={styles.BlueProgressBarText}>WTSD</Text>
          <Icon name={'info-icon-big'} color={colors.palette.blueE3} size={10} />
        </TouchableOpacity>
        <View style={styles.ShowDownProgressContainer}>
          <TextInput ref={wonShowDownStatRef} style={styles.OrangePercentageText} editable={false} underlineColorAndroid={null}/>
          <TextInput ref={wentToShowDownStatRef} style={styles.BluePercentageText} editable={false} underlineColorAndroid={null}/>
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
              <CustomImage style={styles.SunFlareImage} source={sunFlare} />
              <TouchableOpacity ref={editAvatarRef} style={styles.EditAvatarContainer} onPress={onPressUserInfo} activeOpacity={0.6}>
                <CustomImage source={editAvatarImage} style={styles.EditAvatar}/>
              </TouchableOpacity>
            </View>
            <View style={styles.UserDetailView}>
              <View style={styles.UserNameLevelContainer}>
                <TextInput ref={userNameRef} style={styles.UserDetailText} editable={false} underlineColorAndroid={null}/>
                <TextInput ref={userLevelRef} style={styles.UserGroupText} editable={false} underlineColorAndroid={null}/>
              </View>
              <View style={styles.DeviceDetailContainer}>
                <View style={styles.PlaceInfoContainer}>
                  <TextInput ref={userLocationRef} style={styles.UserDetailText} editable={false} underlineColorAndroid={null}/>
                </View>
                <TextInput ref={userDeviceRef} style={styles.DeviceText} editable={false} underlineColorAndroid={null}/>
              </View>
            </View>
          </View>

          {/* FIXME: Need to uncomment once we have data from server */}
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

          <View ref={stasticsViewRef} style={styles.StatisticContainer}>
            <View style={styles.SubStatContainer}>
              {firstStatisticsRow()}
              {secondStatisticRow()}
            </View>
            {showDownProgress()}
          </View>
          <View ref={noStasticsViewRef} style={[styles.StatisticContainer, styles.CenteredAligned]}>
            <Text style={styles.NoStasticsText}>No statistics available</Text>
          </View>
          <View>
            {renderOpponent()}
            {renderLotties()}
          </View>
        </View>
      </SwipeModal>
    )
  }),
)

interface ProgressBarProps { }

const ProgressBar = memo(forwardRef((props: ProgressBarProps, ref) => {
  const [progress, setProgress] = useState({ wentToShowDownProgress: 0, wonShowDownProgress: 0 })
  const progressWidth = Device.horizontalScale(270)
  const updateShowDownProgress = useRef((data) => {
    const isData = Object.keys(data).length !== 0
    setProgress({
      wentToShowDownProgress: isData ? data.wtsd / 100 : 0,
      wonShowDownProgress: isData ? data.wsd * progressWidth / 100 : 0
    })
  }).current

  useImperativeHandle(ref, () => ({ updateShowDownProgress }))

  return (
    <View>
      <Progress.Bar
        progress={progress.wentToShowDownProgress}
        color={colors.palette.blueE3}
        borderColor={colors.palette.black}
        unfilledColor={colors.palette.black}
        width={progressWidth}
        height={7}
      />
      <View style={styles.OverlapedProgressView}>
        <Progress.Bar
          progress={1}
          color={colors.palette.yellow42}
          width={progress.wonShowDownProgress}
          height={5}
        />
      </View>
    </View>
  )
}))
