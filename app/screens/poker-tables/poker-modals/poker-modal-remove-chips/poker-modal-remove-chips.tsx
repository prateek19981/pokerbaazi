import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Keyboard, StatusBar, Text, TextInput, View } from 'react-native'

import { CustomImage, CustomTouchableOpacity, RangeSlider, SwipeModal } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { RemoveChipsModalProps, PokerModalRemoveChipsProps } from './poker-modal-remove-chips.props'
import { styles } from './poker-modal-remove-chips.styles'
import { GameVariants } from '@constants'
import { sfsLoginDetails } from '@services'
import { translate } from '@translate'

const RemoveChipsModalComponent = memo(
  forwardRef((props: RemoveChipsModalProps, ref) => {
    const { onModalHide, removeChipsData, onPress } = props
    const { gameBigBlind, gameSmallBlind, gameId, currentChips, userStake, removeChips } = removeChipsData
    const sliderData = useRef({
      sliderContent: `0`,
      gameMinBuyIn: 0
    }).current

    const removeChipsRef = useRef(null)
    const sliderRef = useRef(null)

    const inputRef = useRef<TextInput>(null)
    const minBuyInText = useRef<TextInput>(null)
    const userStakeRef = useRef<TextInput>(null)

    const setSliderContent = useRef((value) => {
      sliderData.sliderContent = `${value}`
    }).current

    const setSliderValue = (value: number) => {
      if (inputRef.current && sliderData.sliderContent) {
        setSliderContent(value)
        inputRef.current.setNativeProps({ text: `${value - sliderData.gameMinBuyIn}` })
      }
    }

    const setMinBuyInRef = useRef((value) => {
      minBuyInText.current.setNativeProps({ text: `₹${value}` })
    }).current

    const setGameMinBuyIn = useRef((value) => {
      sliderData.gameMinBuyIn = value
    }).current

    const setUserStakeRef = useRef((value) => {
      userStakeRef.current.setNativeProps({ text: `₹${value}` })
    }).current

    const setRemoveChipsInputRef = (value) => {
      inputRef.current.setNativeProps({ text: `${value}` })
    }

    const changeText = (value: string | any | ((prevState: string) => string)) => {
      value = value.replace(/[^0-9]/g, '')
      value = value ? parseInt(value) : ''
      if (value !== '') {
        if (value + sliderData.gameMinBuyIn > userStake) {
          value = userStake - sliderData.gameMinBuyIn
        }
        if (value >= 0) {
          setSliderContent(value + sliderData.gameMinBuyIn)
          sliderRef.current.setValue(parseInt(sliderData.sliderContent))
        } else {
          setSliderContent(0)
          sliderRef.current.setValue(0)
        }
      }

      setRemoveChipsInputRef(value)
    }

    const closeModal = async () => {
      onModalHide()
    }

    const show = () => {
      removeChipsRef.current?.show()
    }

    const hide = () => {
      removeChipsRef.current?.hide()
    }

    const handleRemoveChips = () => {
      // inverted flags are used due to asynchronous property of useState
      onPress(!removeChips, null)
    }

    const handleOkButton = () => {
      if (!removeChips) {
        // +sliderData.sliderContent - sliderData.gameMinBuyIn
        const maxChips = userStake - (+sliderData.sliderContent - sliderData.gameMinBuyIn)
        onPress(removeChips, maxChips)
      }
      hide()
    }

    useImperativeHandle(ref, () => ({
      show,
      hide,
      setGameMinBuyIn,
      setMinBuyInRef,
      setUserStakeRef,
      setRemoveChipsInputRef,
    }))

    return (
      <SwipeModal
        tag={'PokerModalRemoveChips'}
        ref={removeChipsRef}
        onBackdropPress={closeModal}
        onModalHide={closeModal}
        showHeader={false}
        animationOffset={-500}
        containerStyle={styles.ModalContainer}
        modalStyle={styles.Modal}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={true}
      >
        <CustomTouchableOpacity style={styles.Container} activeOpacity={1} onPress={Keyboard.dismiss}>
          <View style={styles.Header}>
            <View style={styles.Bar} />
            <View style={styles.TitleContainer}>
              <CustomImage style={styles.Chips} source={images['image_chips']} />
              <Text style={styles.Title}>{translate('pokerTable.removeChips')}</Text>
            </View>
          </View>
          <View style={styles.ContentContainer}>
            <View style={styles.PaddingContainer}>
              <Text style={styles.BlindsValue}>
                {translate('pokerTable.rupee')}
                {gameSmallBlind}/{translate('pokerTable.rupee')}
                {gameBigBlind}
              </Text>
              <Text style={styles.GameId}>{translate('pokerTable.allinOrFold')} {gameId ? GameVariants[gameId].toUpperCase() : ''}</Text>
            </View>
            <View style={styles.Divider} />
            <View style={styles.CurrentChipsContainer}>
              <Text style={styles.CurrentChipsText}>{translate('pokerTable.currentChips')}</Text>
              <Text style={styles.CurrentChipsValue}>{translate('pokerTable.rupee')}{currentChips}</Text>
            </View>
            <View style={styles.Divider} />
            <View style={styles.SliderContainer}>
              <RangeSlider
                ref={sliderRef}
                horizontal={true}
                type={'value'}
                step={gameBigBlind || 1}
                handleSize={20}
                barWidth={10}
                snapping={true}
                activeColor={colors.palette.black27}
                inActiveColor={removeChips ? colors.palette.greyBDB : colors.palette.yellow42}
                value={+sliderData.sliderContent}
                onValueChange={setSliderValue}
                debounceDelay={0}
                sliderMin={sliderData.gameMinBuyIn}
                sliderMax={userStake}
                disabled={removeChips || userStake <= sliderData.gameMinBuyIn}
              />
              <View style={styles.BuyInLabelContainer}>
                <TextInput ref={minBuyInText} style={styles.BuyInLabel} editable={false} underlineColorAndroid={null} />
                <TextInput ref={userStakeRef} style={styles.BuyInLabel} editable={false} underlineColorAndroid={null} />
              </View>
            </View>
            <View style={styles.Divider} />
            <View style={styles.PaddingContainer}>
              <View style={styles.RemoveChipsContainer}>
                <Text style={styles.RemoveChipsText}>{translate('pokerTable.removeChips')}</Text>
                <View style={styles.InputBox}>
                  <Text style={styles.RupeeSymbol}>{translate('pokerTable.rupee')}</Text>
                  <TextInput
                    ref={inputRef}
                    underlineColorAndroid={null}
                    style={[
                      styles.RemoveChipsInput,
                      { color: removeChips ? colors.palette.greyBDB : colors.palette.orange },
                    ]}
                    onChangeText={changeText}
                    editable={!removeChips}
                  />
                </View>
              </View>
              <CustomTouchableOpacity onPress={handleRemoveChips} activeOpacity={0.8}>
                <View style={styles.CheckBoxContainer}>
                  <View
                    style={[
                      styles.UncheckedBox,
                      {
                        backgroundColor: removeChips ? colors.palette.lightblue : colors.palette.transparent,
                        borderColor: removeChips ? colors.palette.lightblue : colors.palette.gre7A7,
                      },
                    ]}
                  >
                    {removeChips ? (
                      <CustomImage source={images['image_checkbox_icon']} style={styles.CheckBoxIcon} />
                    ) : null}
                  </View>
                  <Text style={styles.CheckboxLabel}>{translate('pokerTable.removeChipsCheckboxLabel')}</Text>
                </View>
              </CustomTouchableOpacity>
              <View style={styles.ButtonsContainer}>
                <CustomTouchableOpacity style={[styles.ActionButton, styles.grey52]} onPress={hide}>
                  <Text style={styles.ButtonText}>{translate('pokerTable.cancel')}</Text>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity style={[styles.ActionButton, styles.blueF8]} onPress={handleOkButton}>
                  <Text style={styles.ButtonText}>{translate('pokerTable.ok')}</Text>
                </CustomTouchableOpacity>
              </View>
            </View>
          </View>
        </CustomTouchableOpacity>
      </SwipeModal>
    )
  }),
)

export const PokerModalRemoveChips = forwardRef((props: PokerModalRemoveChipsProps, ref) => {
  const store = useStores()
  const removeChipsModalRef = useRef(null)
  const currGameState = useRef(null)

  const [data, setData] = useState({
    gameBigBlind: null,
    gameSmallBlind: null,
    gameId: 1,
    currentChips: null,
    gameMinBuyIn: 0,
    userStake: 0,
    removeChips: true
  })

  const handleRemoveChipsData = (data) => {
    setData((prevState) => ({
      ...prevState,
      ...data,
    }))
  }

  const updateModalUI = useRef((data) => {
    const { gameMinBuyIn, currentUser, gameBigBlind, gameSmallBlind, gameId, removeChips } = data
    removeChipsModalRef.current?.setMinBuyInRef(gameMinBuyIn)
    removeChipsModalRef.current?.setUserStakeRef(currentUser?.stake)
    removeChipsModalRef.current?.setGameMinBuyIn(gameMinBuyIn)
    removeChipsModalRef.current?.setRemoveChipsInputRef(currentUser?.stake - gameMinBuyIn)

    handleRemoveChipsData({
      currentChips: currentUser?.stake,
      gameBigBlind,
      gameSmallBlind,
      gameId,
      gameMinBuyIn,
      userStake: currentUser?.stake,
      removeChips
    })
  }).current

  const updateBuyInData = (data) => {
    updateModalUI(data)
  }

  const show = useRef((gameState) => {
    StatusBar.setHidden(false)
    currGameState.current = gameState
    const currentUser = gameState.userSeats.find((user) => user.username === sfsLoginDetails.username)
    if (currentUser?.stake <= gameState.gameMinBuyIn) {
      currentUser.stake = gameState.gameMinBuyIn
    }
    updateBuyInData({ ...gameState, currentUser })
    removeChipsModalRef.current?.show()
  }).current

  const hide = useRef(() => {
    StatusBar.setHidden(true)
    Keyboard.dismiss()
    removeChipsModalRef.current?.hide()
  }).current

  const handleOnPress = (enableAutoBuyout: boolean, maxChips: number) => {
    if (enableAutoBuyout !== data.removeChips) {
      setData({ ...data, removeChips: enableAutoBuyout })
    }
    const _table = store.PokerTables.activeTable
    _table.c.removeUserChips(enableAutoBuyout, maxChips)
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <RemoveChipsModalComponent
      ref={removeChipsModalRef}
      removeChipsData={data}
      onPress={handleOnPress}
      onModalHide={hide}
    />
  )
})
