import React, { Fragment, useState, useEffect, useRef, memo, forwardRef, useImperativeHandle } from 'react'
import {
  TouchableOpacity,
  Modal,
  View,
  StatusBar,
  I18nManager,
  StyleSheet,
  ViewStyle,
  FlexStyle,
  StyleProp,
  ColorValue,
} from 'react-native'
import { TooltipProps } from './tooltip.props'
import { Device } from '../../utils/device'
import { styles } from './tooltip.style'
import getTooltipCoordinate, { getElementVisibleWidth } from './getTooltipCoordinate'
import { colors } from '@theme'

const Triangle = ({ style, isDown }) => (
  <View style={StyleSheet.flatten([styles.triangle, style, isDown ? styles.down : {}])} />
)

export const Tooltip: React.FunctionComponent<TooltipProps> = memo(
  forwardRef((props: TooltipProps, ref) => {
    const [isVisible, setIsVisible] = useState(false)
    const [yOffset, setYOffset] = useState(0)
    const [xOffset, setXOffset] = useState(0)
    const [elementWidth, setElementWidth] = useState(0)
    const [elementHeight, setElementHeight] = useState(0)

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
      onClose = () => {},
      onOpen = () => {},
      skipAndroidStatusBar = false,
      ModalComponent = Modal,
      closeOnlyOnBackdropPress = false,
      pointerColor,
      containerStyle = {},
    } = props
    const renderedElement = useRef(null)

    const getElementPosition = (e, check = false) => {
      renderedElement.current &&
        renderedElement.current.measure(
          (frameOffsetX, frameOffsetY, elewidth = 0, eleheight = 0, pageOffsetX = 0, pageOffsetY = 0) => {
            setXOffset(pageOffsetX)
            setYOffset(Device.isIOS ? pageOffsetY : pageOffsetY - Device.insetTop)
            setElementWidth(elewidth)
            setElementHeight(eleheight)
            // To prevent flickering of tooltip
            if ((elewidth > 0 || eleheight > 0) && check) {
              if (isVisible) {
                onClose && onClose()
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
          <TouchableOpacity {...{ [toggleActionDefault]: toggleTooltip }} delayLongPress={250} activeOpacity={1}>
            {children}
          </TouchableOpacity>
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
            style={{
              position: 'absolute',
              top: pastMiddleLine ? yOffset - 13 : yOffset + elementHeight - 2,
              [I18nManager.isRTL ? 'right' : 'left']:
                xOffset + getElementVisibleWidth(elementWidth, xOffset, Device.screenWidth) / 2 - 7.5,
            }}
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
      const TooltipHighlightedButtonStyle = getTooltipHighlightedButtonStyle()

      return (
        <TouchableOpacity
          testID="tooltipTouchableHighlightedButton"
          onPress={toggleTooltip}
          style={TooltipHighlightedButtonStyle}
        >
          {props.children}
        </TouchableOpacity>
      )
    }

    const renderStaticHighlightedButton = () => {
      const TooltipHighlightedButtonStyle = getTooltipHighlightedButtonStyle()

      return <View style={TooltipHighlightedButtonStyle}>{props.children}</View>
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
          <TouchableOpacity
            style={[styles.container, { backgroundColor: withOverlay ? overlayColor : colors.palette.transparent }]}
            onPress={toggleTooltip}
            activeOpacity={1}
          />
          <View style={styles.closeOnlyOnBackdropPressViewWrapper}>{renderContent(true)}</View>
        </Fragment>
      )
    }

    const renderTogglingModalContent = () => {
      return (
        <TouchableOpacity
          style={[styles.container, { backgroundColor: withOverlay ? overlayColor : colors.palette.transparent }]}
          onPress={toggleTooltip}
          activeOpacity={1}
        >
          {renderContent(true)}
        </TouchableOpacity>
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
    return (
      <>
        <StatusBar hidden={Device.isAndroid}/>
        <View collapsable={false} ref={renderedElement}>
          {renderContent(false)}
          {ModalComponent && (
            <ModalComponent
              animationType="fade"
              visible={isVisible}
              transparent
              onDismiss={onClose}
              onShow={onOpen}
              onRequestClose={onClose}
            >
              {renderModalContent()}
            </ModalComponent>
          )}
        </View>
      </>
    )
  }),
)
