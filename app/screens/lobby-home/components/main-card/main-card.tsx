import React, { forwardRef, Ref, useImperativeHandle, useState, useCallback } from 'react'
import { Image, View, Text, TouchableOpacity } from 'react-native'
import { useObserver } from 'mobx-react-lite'
// import { TouchableOpacity } from 'react-native-gesture-handler'
import { Button } from 'react-native-elements'

import { CardView } from '../../../../components'
import { formatDecimal } from '../../../../utils'
import { colors } from '../../../../theme'

import { styles } from './main-card.styles'
import { MainCardProps } from './main-card.props'
import Presets from './main-card.presets'

import OnlinePlayersCountIcon from './assets/icons/online-players-count-icon.svg'
import OnlinePlayersCountDarkIcon from './assets/icons/online-players-count-dark-icon.svg'
import EyeIcon from './assets/icons/eye-blink-icon.svg'
import ToolTipIcon from './assets/icons/tool-tip-icon.svg'
import ToolTipOfc from './assets/icons/tool-tip-ofc.svg'
import Facebook from '@app/screens/guest-login-username/assets/facebook-logo.svg'

const activeOpacityBtn = 0.6

export const MainCard: React.FunctionComponent<MainCardProps> = forwardRef(
  (props, ref: Ref<{ enable: any; disable: any }>) => {
    const {
      preset = 'cash-games',
      totalPlayersCount = 0,
      onSeatTapped,
      onViewTapped,
      showImage,
      showStats,
      actionMethod,
      toolTip,
    } = props
    const customProps = Presets[preset]
    const [enabled, setEnabled] = useState(true)

    const enable = () => setEnabled(true)

    const disable = () => setEnabled(false)

    useImperativeHandle(ref, () => {
      return {
        enable: enable,
        disable: disable,
      }
    })

    const _onViewTapped = useCallback(() => {
      !!onViewTapped && onViewTapped(preset)
    }, [onViewTapped])

    // const _onSeatTapped = useCallback((e) => {
    //   !!onSeatTapped && onSeatTapped(e)
    // }, [onSeatTapped])

    const getToolTipIcon = (preset, showImage) => {
      if (preset !== 'freerolls') {
        if (preset === 'open-face') {
          return (showImage ? <ToolTipOfc/> : <ToolTipIcon color={colors.palette.white} />)
        } else {
          return (<ToolTipIcon color={colors.palette.white} />)
        }
      } else {
        return (<ToolTipIcon color={colors.palette.black}/>)
      }
    }

    return useObserver(() => (
      <CardView
        shadowRatio={2}
        style={[styles.Container, { backgroundColor: customProps.backgroundColor }]}
        onPress={_onViewTapped}
        isShowAnimation={true}
      >
        {toolTip && enabled && (
          <CardView style={[styles.ToolTip, (!showImage && styles.ToolTipCorrection)]}>
            <Text style={styles.ToolTipText}>{customProps.tooolTipText}</Text>
            <View style={styles.Triangle}/>
          </CardView>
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
            <View style={styles.EyeButton}>
              <TouchableOpacity
                activeOpacity={activeOpacityBtn}
                onPress={(_onViewTapped)}
              >
                <View style={styles.IconContainer}>
                  <EyeIcon/>
                </View>
              </TouchableOpacity>
            </View>
          )}
          <View
            style={[
              styles.QuickSeatButtonContainer,
              {
                backgroundColor: customProps.buttonBackgroundColor,
                borderColor: customProps.buttonBorderColor,
                zIndex: 100
              },
            ]}
          >
            <View style={styles.QuickSeatButtonInner}>
              <Text style={[styles.QuickSeatText, { color: customProps.buttonTextColor }]}>
                {`${customProps.buttonText} `}
              </Text>
            </View>
          </View>
        </View>
      </CardView>
    ))
  },
)
