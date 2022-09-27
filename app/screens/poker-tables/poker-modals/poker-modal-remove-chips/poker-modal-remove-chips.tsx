import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Keyboard, StatusBar, View } from 'react-native'

import { CustomImage, CustomText, CustomTextInput, CustomTouchableOpacity, RangeSlider, SwipeModal } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { GameVariants } from '@constants'
import { sfsLoginDetails } from '@services'
import { translate } from '@translate'

import { RemoveChipsModalProps, PokerModalRemoveChipsProps } from './poker-modal-remove-chips.props'
import { styles } from './poker-modal-remove-chips.styles'

const RemoveChipsModalComponent = memo(
  forwardRef((props: RemoveChipsModalProps, ref) => {
    const { onModalHide, removeChipsData, onPress } = props
    const { gameBigBlind, gameSmallBlind, gameId, currentChips, userStake, removeChips } = removeChipsData
    const sliderData = useRef({
      sliderContent: `0`,
      gameMinBuyIn: 0,
    }).current

    const removeChipsRef = useRef(null)
    const sliderRef = useRef(null)

    const inputRef = useRef(null)
    const minBuyInText = useRef(null)
    const userStakeRef = useRef(null)

    const setSliderContent = useRef((value) => {
      sliderData.sliderContent = `${value}`
    }).current

    const setSliderValue = (value: number) => {
      if (inputRef.current && sliderData.sliderContent) {
        setSliderContent(value)
        inputRef.current.setNativeProps({ text: `${value}` })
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

    const validateRemoveChips = () => {
      if (parseInt(sliderData.sliderContent) < sliderData.gameMinBuyIn) {
        sliderData.sliderContent = String(sliderData.gameMinBuyIn)
      } else if (parseInt(sliderData.sliderContent) > userStake) {
        sliderData.sliderContent = String(userStake)
      }

      setRemoveChipsInputRef(sliderData.sliderContent)
      sliderRef.current?.setValue(sliderData.sliderContent)
    }

    const changeText = (value: string | any | ((prevState: string) => string)) => {
      value = value.replace(/[^0-9.-]/g, '')
      let updatedValue = value && !isNaN(value) ? +value : 0
      if (updatedValue >= 0) {
        if (updatedValue > userStake) {
          updatedValue = userStake
        }
      }
      else {
        updatedValue = sliderData.gameMinBuyIn
      }

      setRemoveChipsInputRef(updatedValue)
      setSliderContent(updatedValue)
      sliderRef.current?.setValue(updatedValue)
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
        const maxChips = +sliderData.sliderContent
        onPress(removeChips, maxChips)
      }
      hide()
    }

    const getRemoveChipsStatus = () => {
      return removeChips || userStake <= sliderData.gameMinBuyIn
    }

    useImperativeHandle(ref, () => ({
      show,
      hide,
      setGameMinBuyIn,
      setMinBuyInRef,
      setUserStakeRef,
      setRemoveChipsInputRef,
      setSliderContent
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
              <CustomText style={styles.Title}>{translate('pokerTable.removeChips')}</CustomText>
            </View>
          </View>
          <View style={styles.ContentContainer}>
            <View style={styles.PaddingContainer}>
              <CustomText style={styles.BlindsValue}>
                {translate('pokerTable.rupee')}
                {gameSmallBlind}/{translate('pokerTable.rupee')}
                {gameBigBlind}
              </CustomText>
              <CustomText style={styles.GameId}>
                {translate('pokerTable.allinOrFold')} {gameId ? GameVariants[gameId].toUpperCase() : ''}
              </CustomText>
            </View>
            <View style={styles.Divider} />
            <View style={styles.CurrentChipsContainer}>
              <CustomText style={styles.CurrentChipsText}>{translate('pokerTable.currentChips')}</CustomText>
              <CustomText style={styles.CurrentChipsValue}>
                {translate('pokerTable.rupee')}
                {currentChips}
              </CustomText>
            </View>
            <View style={styles.Divider} />
            <View style={styles.SliderContainer}>
              <RangeSlider
                ref={sliderRef}
                horizontal={true}
                type={'value'}
                step={0.01 * (gameBigBlind || 1)}
                handleSize={20}
                barWidth={10}
                snapping={true}
                activeColor={colors.palette.black27}
                inActiveColor={getRemoveChipsStatus() ? colors.palette.greyBDB : colors.palette.yellow42}
                value={+sliderData.sliderContent}
                onValueChange={setSliderValue}
                debounceDelay={0}
                sliderMin={sliderData.gameMinBuyIn}
                sliderMax={userStake}
                disabled={getRemoveChipsStatus()}
              />
              <View style={styles.BuyInLabelContainer}>
                <CustomTextInput
                  ref={minBuyInText}
                  style={styles.BuyInLabel}
                  editable={false}
                  underlineColorAndroid={null}
                />
                <CustomTextInput
                  ref={userStakeRef}
                  style={styles.BuyInLabel}
                  editable={false}
                  underlineColorAndroid={null}
                />
              </View>
            </View>
            <View style={styles.Divider} />
            <View style={styles.PaddingContainer}>
              <View style={styles.RemoveChipsContainer}>
                <CustomText style={styles.RemoveChipsText}>{translate('pokerTable.removeChips')}</CustomText>
                <View style={styles.InputBox}>
                  <CustomText style={styles.RupeeSymbol}>{translate('pokerTable.rupee')}</CustomText>
                  <CustomTextInput
                    ref={inputRef}
                    underlineColorAndroid={null}
                    style={[
                      styles.RemoveChipsInput,
                      { color: getRemoveChipsStatus() ? colors.palette.greyBDB : colors.palette.orange },
                    ]}
                    onChangeText={changeText}
                    editable={!getRemoveChipsStatus()}
                    onBlur={validateRemoveChips}
                    maxLength={7}
                    keyboardType={'number-pad'}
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
                  <CustomText style={styles.CheckboxLabel}>
                    {translate('pokerTable.removeChipsCheckboxLabel')}
                  </CustomText>
                </View>
              </CustomTouchableOpacity>
              <View style={styles.ButtonsContainer}>
                <CustomTouchableOpacity style={[styles.ActionButton, styles.grey52]} onPress={hide}>
                  <CustomText style={styles.ButtonText}>{translate('pokerTable.cancel')}</CustomText>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity style={[styles.ActionButton, styles.blueF8]} onPress={handleOkButton}>
                  <CustomText style={styles.ButtonText}>{translate('pokerTable.ok')}</CustomText>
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
  const _table = store.PokerTables.activeTable

  const [data, setData] = useState({
    gameBigBlind: null,
    gameSmallBlind: null,
    gameId: 1,
    currentChips: null,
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
    let extraChips = +(currentUser?.stake - gameMinBuyIn).toFixed(2)
    if (extraChips < 0) {
      extraChips = 0
    }
    removeChipsModalRef.current?.setMinBuyInRef(0)
    removeChipsModalRef.current?.setUserStakeRef(extraChips)
    removeChipsModalRef.current?.setRemoveChipsInputRef(extraChips)
    removeChipsModalRef.current?.setSliderContent(extraChips)

    handleRemoveChipsData({
      currentChips: currentUser?.stake,
      gameBigBlind,
      gameSmallBlind,
      gameId,
      userStake: extraChips,
      removeChips
    })
  }).current

  const updateBuyInData = (data) => {
    updateModalUI(data)
  }

  const show = useRef((gameState) => {
    if (!gameState.isAllInFold) {
      return
    }
    StatusBar.setHidden(false)
    currGameState.current = gameState
    const currentUser = gameState.userSeats.find((user) => user.username === sfsLoginDetails.username)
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
