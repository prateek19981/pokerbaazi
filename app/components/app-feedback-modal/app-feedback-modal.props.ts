import React from 'react'
import { TextStyle, ViewStyle } from 'react-native'

export interface FeedbackModalDataInterface {
  isVisible: boolean
  setIsVisible: React.Dispatch<React.SetStateAction<boolean>>
  backdropColor?: string
  title?: string
  description?: string
  showEmojiRatings?: boolean
  hasLowRatings?: boolean
  /** Custom rating labels array in order of length 5, example: ['Awful', 'Not for me', 'Neutral', 'Good', 'Exciting'] */
  ratingLabels?: string[]
  maxTextLimit?: number
  minTextLimit?: number
  placeHolder?: string
  submitText?: string
  successTitle?: string
  successDescriptionTitle?: string
  submitSuccessText?: string

  containerStyle?: ViewStyle
  titleStyle?: TextStyle
  descriptionStyle?: TextStyle
  ratingLabelSelectedStyle?: TextStyle
  ratingLabelUnselectedStyle?: TextStyle
  placeholderColor?: string
  inputContainerStyle?: ViewStyle
  focusedInputBorderColor?: string
  inputStyle?: TextStyle
  submitTextEnabledStyle?: TextStyle
  submitTextDisabledStyle?: TextStyle
  submitContainerEnabledStyle?: ViewStyle
  submitContainerDisabledStyle?: ViewStyle
  submitSuccessTextStyle?: TextStyle
  submitSuccessContainerStyle?: ViewStyle
  ratingEmojiContainerSelectedStyle?: ViewStyle
  ratingEmojiContainerUnSelectedStyle?: ViewStyle
  onFeedbackModalHide?: () => void
  onFeedbackSubmit?: (review: string, rating: number, hasLowRating?: boolean) => void
  onFeedbackSuccessSubmit?: () => void
}
