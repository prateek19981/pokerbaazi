import React, { useEffect, useRef, useState } from 'react'
import { palette } from '@theme'
import { Keyboard, TextStyle, ViewStyle } from 'react-native'
import {
  CustomButton,
  CustomImage,
  CustomLottieView,
  CustomText,
  CustomTouchable,
  CustomView,
  ModalType,
  SwipeModal,
  SwipeModalRef
} from '@components'
import { observer } from 'mobx-react-lite'
import { TextInput } from '@utils'
import { getImage, ImageType, Lotties } from '@assets'
import { translate } from '@translate'
import Animated, { FadeIn } from 'react-native-reanimated'
import { styles } from './app-feedback-modal.styles'
import { FeedbackModalDataInterface } from './app-feedback-modal.props'
import { BackHandler } from 'react-native'

const RATING_DATA: { name: ImageType; lottie: { uri: string }; label: string; value: number }[] = [
  { name: 'emoji_feedback_1', lottie: Lotties.EmojiFeedback1, label: 'Awful', value: 1 },
  { name: 'emoji_feedback_2', lottie: Lotties.EmojiFeedback2, label: 'Not for me', value: 2 },
  { name: 'emoji_feedback_3', lottie: Lotties.EmojiFeedback3, label: 'Neutral', value: 3 },
  { name: 'emoji_feedback_4', lottie: Lotties.EmojiFeedback4, label: 'Good', value: 4 },
  { name: 'emoji_feedback_5', lottie: Lotties.EmojiFeedback5, label: 'Exciting', value: 5 }
]

export const AppFeedbackModal: React.FC<FeedbackModalDataInterface> = observer((props) => {
  const {
    isVisible,
    setIsVisible,
    backdropColor,
    showEmojiRatings = false,
    hasLowRatings = false,
    title = '',
    description = '',
    ratingLabels = [],
    maxTextLimit = 500,
    minTextLimit = 10,
    placeHolder = '',
    submitText = translate('appFeedback.submit'),
    successTitle = translate('appFeedback.feedbackSuccessHeading'),
    successDescriptionTitle = translate('appFeedback.feedbackSuccessDescription'),
    submitSuccessText = translate('appFeedback.okay'),

    containerStyle = {},
    titleStyle = {},
    descriptionStyle = {},
    ratingLabelSelectedStyle = {},
    ratingLabelUnselectedStyle = {},
    placeholderColor = palette.grey646,
    inputContainerStyle = {},
    focusedInputBorderColor = palette.white,
    inputStyle = {},
    submitTextEnabledStyle = {},
    submitTextDisabledStyle = {},
    submitContainerEnabledStyle = {},
    submitContainerDisabledStyle = {},
    submitSuccessTextStyle = {},
    submitSuccessContainerStyle = {},
    ratingEmojiContainerSelectedStyle = {},
    ratingEmojiContainerUnSelectedStyle = {},

    onFeedbackModalHide = null,
    onFeedbackSubmit = null,
    onFeedbackSuccessSubmit = null
  } = props

  const modalRef = useRef<SwipeModalRef | null>(null)

  const [showEmojis, setShowEmojis] = useState(false)
  const [rating, setRating] = useState(0)
  const [lowRatingSelected, setLowRatingSelected] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const [inputText, setInputText] = useState('')
  const inputRef = useRef<TextInput>(null)

  const enableSubmitButton = showEmojis ? !!rating : inputText.trim() && inputText.length >= minTextLimit

  const submitButtonTextStyle = enableSubmitButton
    ? [styles.ButtonText, submitTextEnabledStyle]
    : [styles.DisabledButtonText, submitTextDisabledStyle]

  const submitButtonContainerStyle = enableSubmitButton
    ? [styles.ButtonContainer, submitContainerEnabledStyle]
    : [styles.DisabledButton, submitContainerDisabledStyle]

  const hideModal = (): void => {
    // dont change the visibility state, this will abruptly close the modal
    modalRef.current?.hide()
    setIsFocused(false)
  }

  const resetModalStates = (): void => {
    // defaulting all states
    Keyboard.dismiss()
    setShowEmojis(showEmojiRatings)
    setRating(0)
    setInputText('')
    setLowRatingSelected(false)
  }

  const triggerSuccessFlow = (): void => {
    setShowSuccess(true)
    resetModalStates()
  }

  const onModalHide = (): void => {
    // callback that get triggers when modal hides
    // modal hides when backdrop is pressed or submit pressed.
    resetModalStates()
    setShowSuccess(false)
    setIsVisible(false)
    onFeedbackModalHide && onFeedbackModalHide()
    setIsFocused(false)
  }

  const onSuccessSubmit = (): void => {
    onFeedbackSuccessSubmit && onFeedbackSuccessSubmit()
    modalRef.current?.hide()
    setTimeout(() => {
      setShowSuccess(false)
    }, 300)
  }

  const onChangeText = (value): void => {
    const newValue = value.replace(/^\s+/, '')
    setInputText(newValue)
  }

  const onSubmit = (): void => {
    if (!enableSubmitButton) {
      return
    }
    onFeedbackSubmit && onFeedbackSubmit(inputText, rating, lowRatingSelected)
    setInputText('')
    if (!showEmojis || (showEmojis && rating > 3)) {
      triggerSuccessFlow()
    }
  }

  useEffect(() => {
    if (isVisible) {
      setShowEmojis(showEmojiRatings)
      setLowRatingSelected(hasLowRatings)
    }
  }, [isVisible, showEmojiRatings, hasLowRatings])

  useEffect(() => {
    const onBackPress = () => {
      if (isVisible) {
        hideModal()
        return true
      }
      return false
    }

    const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress)

    return () => backHandler.remove()
  }, [isVisible])

  if (!isVisible) return null
  return (
    <SwipeModal
      ref={modalRef}
      modalType={ModalType.REANIMATED}
      tag={'AppFeedbackModal'}
      isVisible={isVisible}
      animationDuration={300}
      onBackdropPress={hideModal}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      backdropColor={backdropColor}
      modalStyle={styles.ModalStyle}
      containerStyle={styles.ModalContainer}
      showHeader={false}
      enableSwipe={true}
      avoidKeyboard={true}
    >
      {showSuccess
        ? (
          <CustomView style={styles.SuccessView}>
            <Animated.View
              entering={FadeIn}
              style={[styles.AnimatedSuccessContainer, submitSuccessContainerStyle && submitSuccessContainerStyle]}
            >
              <CustomLottieView source={Lotties.FeedbackSuccess} autoPlay={true} loop={false} style={styles.CircleTickIcon} />
              <CustomText style={styles.Heading}>{successTitle}</CustomText>
              <CustomText style={styles.SubHeading}>{successDescriptionTitle}</CustomText>
              <CustomButton
                onPress={onSuccessSubmit}
                title={submitSuccessText}
                type="solid"
                style={[styles.OkayButton, submitSuccessContainerStyle && submitSuccessContainerStyle]}
                titleStyle={[styles.OkayButtonText, submitSuccessTextStyle && submitSuccessTextStyle] as TextStyle}
              />
            </Animated.View>
          </CustomView>
        )
        : (
          <CustomView style={[styles.MainContainer, containerStyle && containerStyle]}>
            <CustomText style={[styles.HeaderText, titleStyle && titleStyle]}>{title}</CustomText>
            <CustomText style={[styles.DescriptionText, descriptionStyle && descriptionStyle]}>{description}</CustomText>
            {showEmojis && (
              <CustomView style={styles.RatingContainer}>
                {RATING_DATA.map((item, index) => {
                  const isSelected = item.value === rating
                  const containerStyle = isSelected
                    ? [styles.SelectedEmojiStyleContainer, ratingEmojiContainerSelectedStyle && ratingEmojiContainerSelectedStyle]
                    : [styles.EmojiStyleContainer, ratingEmojiContainerUnSelectedStyle && ratingEmojiContainerUnSelectedStyle]
                  const labelStyle = isSelected
                    ? [styles.SelectedEmojiText, ratingLabelSelectedStyle && ratingLabelSelectedStyle]
                    : [styles.EmojiText, ratingLabelUnselectedStyle && ratingLabelUnselectedStyle]
                  const ratingLabelText = ratingLabels?.[index] || item?.label
                  return (
                    <CustomTouchable key={`${item.label}-${item.value}`} onPress={() => setRating(item.value)}>
                      <CustomView style={containerStyle}>
                        {isSelected
                          ? (
                            <CustomLottieView style={styles.EmojiStyle} source={item?.lottie} loop={false} autoPlay={true} />
                          )
                          : (
                            <CustomImage source={getImage(item?.name)} style={styles.EmojiStyle} resizeMode="cover" />
                          )}
                      </CustomView>
                      <CustomText style={labelStyle}>{ratingLabelText}</CustomText>
                    </CustomTouchable>
                  )
                })}
              </CustomView>
            )}
            <CustomView
              style={[
                styles.InputContainer,
                inputContainerStyle && inputContainerStyle,
                (isFocused || !!inputText.length) && ({ borderWidth: 1, borderColor: focusedInputBorderColor } as ViewStyle)
              ]}
            >
              <TextInput
                ref={inputRef}
                style={[styles.InputStyle, inputStyle && inputStyle]}
                value={inputText}
                onChangeText={onChangeText}
                maxLength={maxTextLimit}
                multiline={true}
                numberOfLines={10}
                placeholder={placeHolder}
                placeholderTextColor={placeholderColor}
                autoCorrect={false}
                autoComplete={'off'}
                scrollEnabled={true}
                onFocus={() => {setIsFocused(true)}}
                onBlur={() => {setIsFocused(false)}}
              />
            </CustomView>
            <CustomText
              style={inputText.length ? styles.SelectedSecondaryText : styles.SecondaryText}
            >{`${inputText.length}/${maxTextLimit}`}</CustomText>
            <CustomTouchable onPress={onSubmit} style={submitButtonContainerStyle}>
              <CustomText style={submitButtonTextStyle}>{submitText}</CustomText>
            </CustomTouchable>
          </CustomView>
        )}
    </SwipeModal>
  )
})
