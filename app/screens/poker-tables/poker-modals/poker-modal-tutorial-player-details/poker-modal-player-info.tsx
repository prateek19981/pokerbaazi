import React, { ForwardedRef, forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import {
  CustomImage,
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  IconAvatar,
  ModalType,
  SwipeModal
} from '@components'
import { FlatList, images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { POPUP_WIDTH } from '../constants'
import { NO_OF_EMOJIS_PER_ROW, styles } from './poker-modal-tutorial-player-details.styles'
import { EmojiPreset, getAvatarIcon, getEmojiImage, getImage } from '@assets'
import { ACTIVE_AVATAR } from '@constants'

interface PlayerInfoProps {
  hideModal: any
  onEmojiPress: any
  onThrowingObjectPress: any
  emojiData: any
  throwingObjects: any[]
}

interface PlayerInfoData {
  username: string,
  level: string,
  location: string,
  avatarId: number,
  activeAvatar: ACTIVE_AVATAR,
  avatarExternalImage: string,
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
}

export const PlayerInfo = memo(forwardRef((props: PlayerInfoProps, ref: ForwardedRef <PlayerInfoRef>) => {
  const {
    hideModal,
    onEmojiPress,
    emojiData,
    throwingObjects,
    onThrowingObjectPress
  } = props

  const store = useStores()

  const playerInfoModalRef = useRef(null)
  const avatarRef = useRef(null)
  const lottiesViewRef = useRef(null)
  const throwingObjectsRef = useRef(null)
  const opponentViewRef = useRef(null)
  const editAvatarRef = useRef(null)
  const userNameRef = useRef(null)
  const userLocationRef = useRef(null)
  const userDeviceRef = useRef(null)
  const userLevelRef = useRef(null)
  const stakeRef = useRef(null)

  const setLocation = useRef(location => {
    userLocationRef.current.setNativeProps({ text: location })
  }).current

  const setIsOpponent = useRef((isOpponent: boolean, isAnonymous: boolean, throwingObjectsEnabled: boolean) => {
    opponentViewRef.current && opponentViewRef.current.setNativeProps({ display: (isOpponent && !isAnonymous) ? 'flex' : 'none' })
    editAvatarRef.current && editAvatarRef.current.setNativeProps(isOpponent ? { display: 'none', position: 'relative' } : { display: 'flex', position: 'absolute' })
    lottiesViewRef.current && lottiesViewRef.current.setNativeProps({ display: isOpponent ? 'none' : 'flex' })
    throwingObjectsRef.current && throwingObjectsRef.current.setNativeProps({ display: (isOpponent && throwingObjectsEnabled) ? 'flex' : 'none' })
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
    avatarRef.current.setIcon(getAvatarIcon(infoData.avatarId), infoData?.activeAvatar, infoData?.avatarExternalImage)

    // Setting user stake
    stakeRef.current.setNativeProps({ text: `₹${infoData.stakeInKLC}` })

  }).current

  const show = useRef(() => {
    playerInfoModalRef.current?.show()
  }).current

  const hide = useRef(() => {
    playerInfoModalRef.current?.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide, setPlayerInfoData }))

  const renderThrowingObjectItem = useRef(({ item }) => {
    return (
      <CustomTouchableOpacity activeOpacity={1} onPress={() => onThrowingObjectPress(item.id)}>
        <CustomImage style={styles.ThrowObjectIcon} source={getEmojiImage(item.image)} />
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

  const renderItem = useRef(({ item }) => {
    return (
      <CustomTouchableOpacity disabled={item.disabled} activeOpacity={1} style={styles.EmojiContainer} onPress={() => onEmojiPress(item.id)}>
        <CustomImage style={styles.LottieIcon} source={getEmojiImage(item.image)} tintColor={item.disabled ? colors.palette.grey2B : null} />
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

    const emojiList = emojiData?.filter(emoji => emojiConfig?.sections[selectedSectionId]?.emojis?.includes(emoji.id))
    const emptyEmojiList = !emojiList?.length ? emojiData?.map((emoji) => ({ ...emoji, disabled: true })) : []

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
                imageUrl = getEmojiImage(sectionConfig?.image || EmojiPreset.emojis[0].image)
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
                  <CustomImage contentFit={'contain'} style={styles.LottieHeaderIcon} source={imageUrl} />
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

  return (
      <SwipeModal
        ref={playerInfoModalRef}
        onBackdropPress={hideModal}
        showHeader={false}
        tag={'PokerModalPlayerDetails PlayerInfo'}
        modalType={ModalType.NON_ANIMATED}
        modalStyle={styles.zIndex}
      >
        <View style={styles.Container}>
          <View style={styles.SubUserDetailContainer}>
            <View style={styles.ImageContainer}>
              <View style={styles.BlackImageContainer} />
              <IconAvatar ref={avatarRef} icon={getAvatarIcon(0)} style={styles.PlayerIconStyle} />
              <CustomImage style={styles.SunFlareImage} source={getImage('image_frame_avatar')} />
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
                </View>
                <CustomTextInput ref={userDeviceRef} style={styles.DeviceText} editable={false} underlineColorAndroid={null}/>
              </View>
            </View>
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
}))
