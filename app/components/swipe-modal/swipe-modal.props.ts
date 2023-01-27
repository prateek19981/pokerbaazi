import { ActivityIndicator, View, ViewStyle } from 'react-native'
import { MutableRefObject, ReactNode, ReactNodeArray } from 'react'

export enum ModalAnimation {
  SLIDE = 'slide',
  FADE = 'fade',
  SPRING = 'spring',
  NONE = 'none'
}

export interface SwipeModalProps {
  /**
   * Enable/disable swipe of modal.
   */
  enableSwipe?: boolean

  /**
   * In out animation of modal.
   */
  inOutAnimation?: ModalAnimation

  /**
   * Slide direction of modal.
   */
  slideDirection?: 'bottom' | 'right' | 'top' | 'left'

  /**
   * Header title of modal.
   */
  title?: string

  /**
   * Set modal visibility.
   */
  isVisible?: boolean

  /**
   * Set modal gesture direction as horizontal.
   */
  horizontal?: boolean

  /**
   * Set modal header visibility.
   */
  showHeader?: boolean

  /**
   * Set modal visibility animation offset.
   */
  animationOffset?: number

  /**
   * Set open/close animation duration.
   */
  animationDuration?: number

  /**
   * Set open animation duration.
   */
  animationInDuration?: number

  /**
   * Set close animation duration.
   */
  animationOutDuration?: number

  /**
   * Set gesture threshold for closing modal.
   */
  modalCloseGestureThreshold?: number

  /**
   * Set backdrop color.
   */
  backdropColor?: string

  /**
   * Set whole modal container style.
   */
  modalStyle?: ViewStyle | ViewStyle[]

  /**
   * Set container style. It does not include the overlay.
   */
  containerStyle?: ViewStyle

  /**
   * Set animated container style.
   */
  animatedContainerStyle?: ViewStyle

  /**
   * Set content container style.
   */
  contentContainerStyle?: ViewStyle

  /**
   * Set loader container style.
   */
  loaderContainerStyle?: ViewStyle

  /**
   * Set loader style.
   */
  loaderStyle?: ViewStyle

  /**
   * Callback on backdrop press.
   */
  onBackdropPress?: () => void

  /**
   * Callback on modal hide.
   */
  onModalHide?: () => void

  /**
   * Callback on modal show start.
   */
  onModalOpening?: () => void

  /**
   * Callback on modal close start.
   */
  onModalClosing?: () => void

  /**
   * Callback on modal opening and animation finished.
   */
  onModalShow?: () => void

  /**
   * Swipe modal children.
   */
  children?: ReactNodeArray | ReactNode

  /**
   * Swipe modal tag.
   */
  tag?: string

  /**
   * Move the modal up if the keyboard is open.
   */
  avoidKeyboard?: boolean,

  /**
   * Visible on load
   */
  visibleInitially?: boolean,

  /**
   * To set keyboardVerticalOffset if using KeyboardAvoidingView.
   */
  keyboardVerticalOffset?: number

  /**
   * To set whether to pre render the children or not.
   */
  lazy?: boolean

  /**
   * To render children or not.
   */
  renderContent?: boolean

  /**
   * To set loader size.
   */
  loaderSize?: 'small' | 'large',

  /**
   * To set loader color.
   */
  loaderColor?: string

  /**
   * Loader container ref.
   */
  loaderContainerRef?: MutableRefObject<View>

  /**
   * Loader ref.
   */
  loaderRef?: MutableRefObject<ActivityIndicator>

  /**
   * Set modal header container style.
   */
  headerContainerStyle?: ViewStyle,

}
