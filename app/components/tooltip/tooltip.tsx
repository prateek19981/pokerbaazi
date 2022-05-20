import React, { forwardRef, Fragment, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { FlexStyle, I18nManager, Modal, StyleSheet, View, ViewStyle } from 'react-native'

import { Device } from '@utils'

import getTooltipCoordinate, { getElementVisibleWidth } from './getTooltipCoordinate'
import { CustomSafeAreaAssets } from '../custom-safe-area-view/custom-safe-area-view'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { TooltipProps } from './tooltip.props'
import { makeStyles } from './tooltip.style'
import { useTheme } from '@theme'

export const Tooltip: React.FunctionComponent<TooltipProps> = memo(
  forwardRef((props: TooltipProps, ref) => {
    const [isVisible, setIsVisible] = useState(false)
    const [yOffset, setYOffset] = useState(0)
    const [xOffset, setXOffset] = useState(0)
    const [elementWidth, setElementWidth] = useState(0)
    const [elementHeight, setElementHeight] = useState(0)
    const insets = CustomSafeAreaAssets.useSafeAreaInsets()

    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    const {
      withOverlay = true,
      overlayColor = 'rgba(250, 250, 250, 0.70)',
      highlightColor = 'transparent',
      withPointer = true,
      toggleOnPress = true,
      toggleAction = 'onPress',
      height = 40,
      width = 150,
      backgroundColor = '#617080',
      ModalComponent = Modal,
      closeOnlyOnBackdropPress = false,
      pointerColor,
      containerStyle = {},
      onClose,
      onOpen,
      statusBarTranslucent
    } = props

    const Triangle = ({ style, isDown }) => (
      <View style={StyleSheet.flatten([styles.Triangle, style, isDown ? styles.Down : {}])} />
    )

    const renderedElement = useRef(null)

    const getElementPosition = (e, check = false) => {
      renderedElement.current &&
        renderedElement.current.measure(
          (frameOffsetX, frameOffsetY, elementWidth = 0, elementHeight = 0, pageOffsetX = 0, pageOffsetY = 0) => {
            setXOffset(pageOffsetX)
            setYOffset(Device.isIOS ? pageOffsetY : pageOffsetY - insets.top)
            setElementWidth(elementWidth)
            setElementHeight(elementHeight)
            // To prevent flickering of tooltip
            if ((elementWidth > 0 || elementHeight > 0) && check) {
              if (isVisible) {
                onClose?.()
              }
              setIsVisible(!isVisible)
            }
          },
        )
    }

    useEffect(() => {
      requestAnimationFrame(getElementPosition)
    }, [])

    const toggleTooltip = () => {
      getElementPosition(0, true)
    }

    const wrapWithPress = (
      toggleOnPressDefault: TooltipProps['toggleOnPress'],
      toggleActionDefault: TooltipProps['toggleAction'],
      children: React.ReactNode,
    ) => {
      if (toggleOnPressDefault) {
        return (
          <CustomTouchableOpacity {...{ [toggleActionDefault]: toggleTooltip }} delayLongPress={250} activeOpacity={1}>
            {children}
          </CustomTouchableOpacity>
        )
      }
      return children
    }

    const getTooltipStyle = () => {
      if (elementHeight > 0 || elementWidth > 0) {
        const { x, y } = getTooltipCoordinate(
          xOffset,
          yOffset,
          elementWidth,
          elementHeight,
          Device.screenWidth,
          Device.screenHeight,
          width,
          height,
          withPointer,
        )

        return StyleSheet.flatten([
          {
            position: 'absolute',
            [I18nManager.isRTL ? 'right' : 'left']: x,
            top: y,
            width,
            height,
            backgroundColor,
            // default styles
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            borderRadius: 10,
            padding: 10,
          },
          containerStyle,
        ])
      }

      return null
    }

    const renderPointer = (tooltipY: FlexStyle['top']) => {
      const pastMiddleLine = yOffset > tooltipY
      if (elementHeight > 0 || elementWidth > 0) {
        return (
          <View
            style={[styles.PointerContainer, {
              top: pastMiddleLine ? yOffset - 13 : yOffset + elementHeight - 2,
              [I18nManager.isRTL ? 'right' : 'left']:
                xOffset + getElementVisibleWidth(elementWidth, xOffset, Device.screenWidth) / 2 - 7.5,
            }]}
          >
            <Triangle style={{ borderBottomColor: pointerColor || backgroundColor }} isDown={pastMiddleLine} />
          </View>
        )
      }
      return null
    }

    const getTooltipHighlightedButtonStyle = (): ViewStyle => {
      if (elementHeight > 0 || elementWidth > 0) {
        return {
          position: 'absolute',
          top: yOffset,
          [I18nManager.isRTL ? 'right' : 'left']: xOffset,
          backgroundColor: highlightColor,
          overflow: 'visible',
          width: elementWidth,
          height: elementHeight,
        }
      }
      return null
    }

    const renderTouchableHighlightedButton = () => {
      return (
        <CustomTouchableOpacity
          testID="tooltipTouchableHighlightedButton"
          onPress={toggleTooltip}
          style={getTooltipHighlightedButtonStyle()}
        >
          {props.children}
        </CustomTouchableOpacity>
      )
    }

    const renderStaticHighlightedButton = () => {
      return <View style={getTooltipHighlightedButtonStyle()}>{props.children}</View>
    }

    const renderHighlightedButton = () => {
      if (closeOnlyOnBackdropPress) {
        return renderTouchableHighlightedButton()
      } else {
        return renderStaticHighlightedButton()
      }
    }

    const renderContent = (withTooltip: boolean) => {
      const { popover } = props
      if (!withTooltip) {
        return wrapWithPress(toggleOnPress, toggleAction, props.children)
      }

      const tooltipStyle = getTooltipStyle() as ViewStyle

      if (tooltipStyle) {
        return (
          <View>
            {renderHighlightedButton()}
            {withPointer && renderPointer(tooltipStyle.top)}
            <View style={tooltipStyle} testID="tooltipPopoverContainer">
              {popover}
            </View>
          </View>
        )
      }
      return null
    }

    const renderStaticModalContent = () => {
      return (
        <Fragment>
          <CustomTouchableOpacity
            style={[styles.Container, { backgroundColor: withOverlay ? overlayColor : colors.palette.transparent }]}
            onPress={toggleTooltip}
            activeOpacity={1}
          />
          <View style={styles.CloseOnlyOnBackdropPressViewWrapper}>{renderContent(true)}</View>
        </Fragment>
      )
    }

    const renderTogglingModalContent = () => {
      return (
        <CustomTouchableOpacity
          style={[styles.Container, { backgroundColor: withOverlay ? overlayColor : colors.palette.transparent }]}
          onPress={toggleTooltip}
          activeOpacity={1}
        >
          {renderContent(true)}
        </CustomTouchableOpacity>
      )
    }

    const renderModalContent = () => {
      if (closeOnlyOnBackdropPress) {
        return renderStaticModalContent()
      } else {
        return renderTogglingModalContent()
      }
    }

    useImperativeHandle(ref, () => ({
      toggleTooltip,
    }))

    const onRequestClose = () => {
      setIsVisible(false)
      onClose?.()
    }

    return (
      <View collapsable={false} ref={renderedElement}>
        {renderContent(false)}
        {ModalComponent && (
          <ModalComponent
            statusBarTranslucent={statusBarTranslucent}
            animationType="fade"
            visible={isVisible}
            transparent
            onDismiss={onClose}
            onShow={onOpen}
            onRequestClose={onRequestClose}
          >
            {renderModalContent()}
          </ModalComponent>
        )}
      </View>
    )
  }),
)
