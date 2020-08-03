import * as React from 'react'
import { forwardRef, Ref, useImperativeHandle, useState } from 'react'

import { Image, View, Text, TouchableOpacity, TouchableWithoutFeedback, Animated, Easing, InteractionManager } from 'react-native'
import { useObserver } from 'mobx-react-lite'
import CardView from 'react-native-cardview'
import { useIsFocused } from '@react-navigation/native'

import { formatDecimal } from '../../../../utils/format'
import { lobbyMainCarouselCardStyles as styles } from './main-card.styles'
import { LobbyMainCarouselCardProps } from './main-card.props'
import Presets from './main-card.presets'

import OnlinePlayersCountIcon from './assets/icons/online-players-count-icon.svg'
import OnlinePlayersCountDarkIcon from './assets/icons/online-players-count-dark-icon.svg'
import EyeIcon from './assets/icons/eye-blink-icon.svg'
import ToolTipIcon from './assets/icons/tool-tip-icon.svg'
import ToolTipOfc from './assets/icons/tool-tip-ofc.svg'

const activeOpacityBtn = 0.6

const cardViewParams = {
  cornerRadius: 20,
  cardElevation: 20,
  cardMaxElevation: 20,
  maxHeight: 450,
}

export const MainCard: React.FunctionComponent<LobbyMainCarouselCardProps> = forwardRef(
  (props, ref: Ref<{ enable: any; disable: any }>) => {
    const {
      preset = 'cash-games',
      totalPlayersCount = 0,
      onSeatTapped,
      onViewTapped,
      showImage,
      showStats,
      actionMethod,
      toolTip
    } = props
    const customProps = Presets[preset]
    const [enabled, setEnabled] = useState(false)
    const [scale] = React.useState(new Animated.Value(1))

    const isFocused = useIsFocused()

    const enable = () => setEnabled(true)

    const disable = () => setEnabled(false)

    useImperativeHandle(ref, () => {
      return {
        enable: enable,
        disable: disable,
      }
    })

    if (!isFocused) {
      Animated.timing(scale, {
        toValue: 1,
        duration: 300,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }).start()
    }

    const onPressIn = () => {
      Animated.timing(scale, {
        toValue: 0.9,
        duration: 150,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }).start()
    }

    const onPressOut = () => {
      Animated.timing(scale, {
        toValue: 1,
        duration: 150,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }).start()
    }

    const navigate = () => {
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 0.9,
          duration: 150,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 150,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        })
      ]).start((state) => state.finished && onViewTapped())
    }

    const getToolTipIcon = (preset, showImage) => {
      if (preset !== 'freerolls') {
        if (preset === 'open-face') {
          return (showImage ? <ToolTipOfc/> : <ToolTipIcon style={styles.svgIconWhite} />)
        } else {
          return (<ToolTipIcon style={styles.svgIconWhite} />)
        }
      } else {
        return (<ToolTipIcon style={styles.svgIconBlack}/>)
      }
    }

    return useObserver(() => (
      <Animated.View
        style={{
          transform: [{ scale: scale }],
        }}
      >
        <CardView
          style={[
            styles.Wrapper,
            { backgroundColor: customProps.backgroundColor, maxHeight: cardViewParams.maxHeight },
          ]}
          cornerOverlap={true}
          cornerRadius={cardViewParams.cornerRadius}
          cardElevation={cardViewParams.cardElevation}
          cardMaxElevation={cardViewParams.cardMaxElevation}
        >
          <TouchableWithoutFeedback
            onPress={() => {
              setTimeout(() => { onViewTapped() }, 0)
            }}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
          >
            <View
              // onMoveShouldSetResponder={() => true}
              // onResponderRelease={() => {
              //   onViewTapped()
              // }}
            >
              {toolTip && enabled && (
                <View style={[styles.ToolTip, (!showImage && styles.ToolTipCorrection)]}>
                  <Text style={styles.ToolTipText}>{customProps.tooolTipText}</Text>
                  <View style={styles.Triangle}/>
                </View>
              )}
              <TouchableOpacity
                activeOpacity={activeOpacityBtn}
                disabled={!enabled}
                style={[styles.ToolTipIconContainer, (!showImage && styles.ToolTipIconContainerCorrection)]}
                onPress={actionMethod}
                hitSlop={styles.HitSlop}
              >
                {getToolTipIcon(preset, showImage)}
              </TouchableOpacity>

              {showImage && (
                <View style={[
                  styles.ImageContainer,
                  (preset === 'freerolls' && styles.ImageContainerBackground),
                ]}>
                  <Image style={styles.ScreenMainImage} fadeDuration={0} source={customProps.imageSrc}/>
                </View>
              )}

              <View style={styles.TextContainer}>
                <View style={[styles.Title, (!showImage && styles.TitleCorrection)]}>
                  <View style={[styles.TitleUnder, { borderBottomColor: customProps.contentTextColor }]}>
                    <Text style={[styles.TitleText, { color: customProps.contentTextColor }]}>
                      {customProps.titleOne}
                    </Text>
                  </View>
                  <Text style={[styles.TitleText, { color: customProps.contentTextColor }]}>
                    {customProps.titleTwo}
                  </Text>
                </View>
                {showStats && (
                  <View style={[styles.Content, (!showImage && styles.ContentCorrection)]}>
                    {preset !== 'freerolls' ? (
                      <OnlinePlayersCountIcon style={styles.ContentIcon}/>
                    ) : (
                      <OnlinePlayersCountDarkIcon style={styles.ContentIcon}/>
                    )}
                    <Text style={[styles.ContentText, { color: customProps.contentTextColor }]}>
                    Now Playing
                    </Text>
                    <Text
                      style={[
                        styles.ContentValue,
                        (!showImage && styles.ContentValueCorrection),
                        { color: customProps.contentTextColor },
                      ]}>
                      {formatDecimal(totalPlayersCount)}
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.ButtonContainer} pointerEvents={!enabled ? 'none' : null}>
                {customProps.showEyeButton && (
                  <TouchableOpacity
                    activeOpacity={activeOpacityBtn}
                    style={styles.EyeButton}
                    onPress={navigate}
                  >
                    <View style={styles.IconContainer}>
                      <EyeIcon/>
                    </View>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  activeOpacity={activeOpacityBtn}
                  style={[
                    styles.QuickSeatButtonContainer,
                    {
                      backgroundColor: customProps.buttonBackgroundColor,
                      borderColor: customProps.buttonBorderColor,
                    },
                  ]}
                  onPress={() => setTimeout(onSeatTapped, 0)}
                >
                  <Text style={[styles.QuickSeatText, { color: customProps.buttonTextColor }]}>
                    {`${customProps.buttonText} `}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </CardView>
      </Animated.View>
    ))
  },
)
