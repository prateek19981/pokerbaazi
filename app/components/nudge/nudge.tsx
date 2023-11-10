import React, { ReactElement } from 'react'
import { TextStyle, View } from 'react-native'

import { images } from '@utils'
import { useTheme } from '@theme'

import { CustomImage, CustomShadowedView, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'
import { makeStyles } from './nudge.style'
import { CustomShimmerPlaceholder } from '../custom-shimmer-placeholder'

interface NudgeProps {
  icon?: string
  title: string
  description: string
  actionText: string
  containerStyle?: any
  showDismissIcon?: boolean
  showActionItem?: boolean
  showLoader?: boolean
  showShadow?: boolean
  actionTextStyle?: TextStyle
  onContainerPress?: () => void
  onActionItemPress?: () => void
  onClose?: () => void
  LeftIconComponent?: () => ReactElement
  ActionComponent?: () => ReactElement
}

const NudgeTimerPlaceholder = ({ styles }) => {
  return <CustomShimmerPlaceholder style={styles.NudgeTimerPlaceholder} />
}

const NudgeLoader = ({ styles }) => {
  return (
    <View style={[styles.NudgeWrapper, styles.NudgeWrapperPlaceholder]}>
      <View style={styles.NudgeWrapperPlaceholder}>
        <View style={styles.CenteredRow}>
          <CustomShimmerPlaceholder style={styles.NudgeImage} />
        </View>
        <View style={styles.NudgeTextContainerPlaceholder}>
          <CustomShimmerPlaceholder style={styles.NudgeTitlePlaceholder} />
          <CustomShimmerPlaceholder style={styles.NudgeDescPlaceholder} />
        </View>
      </View>
      <NudgeTimerPlaceholder styles={styles} />
    </View>
  )
}

export const Nudge: React.FunctionComponent<NudgeProps> = (props) => {
  const {
    title,
    description,
    actionText,
    icon = 'image_payment_nudge_icon',
    containerStyle,
    showLoader,
    showShadow = true,
    showDismissIcon = true,
    showActionItem = true,
    onContainerPress,
    onClose,
    actionTextStyle,
    onActionItemPress,
    LeftIconComponent,
    ActionComponent
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomShadowedView style={styles.ShadowStyle}>
      <CustomTouchableOpacity style={[styles.NudgeContainer, containerStyle]} onPress={onContainerPress} activeOpacity={1}>
        {
          showLoader ? (
            <NudgeLoader styles={styles} />
          ) : (
            <View style={styles.NudgeWrapper}>
              {
                LeftIconComponent ? <LeftIconComponent/>
                  : (
                    <View style={styles.IconContainer}>
                      { icon ? <CustomImage source={images[icon]} style={styles.NudgeImage} /> : null}
                    </View>
                    )
              }

              <View style={styles.NudgeTextContainer}>
                <CustomText style={styles.PaymentNudgeTitle}>{title}</CustomText>
                <CustomText style={styles.PaymentNudgeDesc}>{description}</CustomText>
              </View>
              <View style={styles.CenteredRow}>
                {
                  ActionComponent ? <ActionComponent /> : (showActionItem && !!actionText) ? (
                    <CustomTouchableOpacity style={styles.ActionButtonContainer} onPress={onActionItemPress} disabled={!onActionItemPress}>
                      <CustomText style={[styles.ActionButtonText, actionTextStyle]}>{actionText}</CustomText>
                    </CustomTouchableOpacity>
                  ) : null
                }
                {
                  showDismissIcon ? (
                    <CustomTouchableOpacity style={styles.CloseIcon} onPress={onClose} disabled={!onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                      <Icon name={'header-cross'} size={12} color={colors.palette.grey1D} />
                    </CustomTouchableOpacity>
                  ) : null
                }
              </View>
            </View>
          )
        }
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}
