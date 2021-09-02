import React, { forwardRef, Ref, useCallback, useImperativeHandle, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { CardView, CustomImage } from '@components'
import { Device, formatDecimal, images } from '@utils'
import { colors, Icon } from '@theme'
import { config } from '@config'

import assets from './assets'
import ToolTipOfc from './assets/icons/tool-tip-ofc.svg'

import { MainCardProps } from './main-card.props'
import { styles } from './main-card.styles'

export const MainCard: React.FunctionComponent<MainCardProps> = forwardRef(
  (props, ref: Ref<{ enable: any; disable: any }>) => {
    const { preset = 'cash-games', totalPlayersStats, onViewTapped, showImage, showStats, customProps } = props
    const [enabled, setEnabled] = useState(true)

    const [info, showInfo] = useState(false)
    const enable = () => setEnabled(true)

    const disable = () => setEnabled(false)

    useImperativeHandle(ref, () => {
      return {
        enable: enable,
        disable: disable,
      }
    })

    const setInfo = () => {
      if (info) {
        showInfo(false)
      } else {
        showInfo(true)
      }
    }
    const _onViewTapped = useCallback(() => {
      if (info) {
        showInfo(false)
      }
      !!onViewTapped && onViewTapped(customProps.onTap, customProps.locked)
    }, [onViewTapped, preset, info])

    const getToolTipIcon = (preset, showImage) => {
      if (preset !== 'freerolls') {
        if (preset === 'open-face') {
          return (showImage ? <ToolTipOfc />
            : <Icon name={'tool-tip-dark-icon'} color={colors.palette.white} size={24} />)
        } else {
          return (<Icon name={'tool-tip-dark-icon'} color={colors.palette.white} size={24} />)
        }
      } else {
        return (<Icon name={'tool-tip-dark-icon'} color={colors.palette.black} size={24} />)
      }
    }

    const getImageSource = useCallback((image) => {
      let imageSrc = assets.cashGames
      switch (image) {
        case 'CashGames':
          imageSrc = assets.cashGames
          break
        case 'Tournaments':
          imageSrc = assets.tournaments
          break
        case 'Freerolls':
          imageSrc = assets.freerolls
          break
        case 'Open-face':
          imageSrc = assets.openFace
          break
        case 'sit-and-go':
          imageSrc = assets.sitAndGo
          break
        case 'PrivateTables':
          imageSrc = assets.privatTables
          break
        case 'nps':
          imageSrc = assets.nps
          break
        case 'PracticeGames':
          imageSrc = assets.practiceGames
          break
        default:
          break
      }
      return imageSrc
    }, [])

    return (
      <CardView
        shadowRatio={2}
        style={[styles.Container, { backgroundColor: customProps.backgroundColor }]}
        isShowAnimation={true}
        onPress={_onViewTapped}
      >
        {info && enabled && (
          <CardView style={[styles.ToolTip, (!showImage && styles.ToolTipCorrection)]} onPress={setInfo} isTouchable={true}>
            <Text style={styles.ToolTipText}>{customProps.toolTipText}</Text>
            <View style={styles.TriangleWrapper} >
              <View style={styles.Triangle} />
            </View>
          </CardView>
        )}
        <TouchableOpacity
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          disabled={!enabled}
          onPress={() => setInfo()}
          style={[styles.ToolTipIconContainer, (!showImage && styles.ToolTipIconContainerCorrection)]}
          hitSlop={styles.HitSlop}
        >
          {getToolTipIcon(preset, showImage)}
        </TouchableOpacity>
        {showImage && (
          <View style={[
            styles.ImageContainer,
            (preset === 'freerolls' && !customProps.free && styles.ImageContainerBackground),
          ]}>
            <CustomImage style={styles.ScreenMainImage} fadeDuration={0} source={customProps.imageUri ? { uri: customProps.imageUri } : getImageSource(customProps.imageSrc)} />
          </View>
        )}

        <View style={styles.TextContainer}>
          <View style={[styles.Title, (!showImage && styles.TitleCorrection)]}>
            <View style={[styles.TitleUnder, { borderBottomColor: customProps.contentTextColor }]}>
              <Text style={[styles.TitleText, { color: customProps.contentTextColor }]}>
                {customProps.titleOne}
              </Text>
            </View>
            <Text numberOfLines={1} ellipsizeMode='tail' style={[styles.TitleText, styles.TitleTextTwo, { color: customProps.contentTextColor }]}>
              {customProps.titleTwo}
            </Text>
          </View>
          {showStats && (
            <View style={[styles.Content, (!showImage && styles.ContentCorrection)]}>
              {preset !== 'freerolls' ? (
                <Icon name={'online-players-count-icon'}
                  style={styles.ContentIcon}
                  color={colors.palette.grayfc}
                  size={14} />
              ) : (
                <Icon name={'online-players-count-dark-icon'}
                  style={styles.ContentIcon}
                  color={colors.palette.gray39}
                  size={14} />
              )}
              <Text style={[styles.ContentText, { color: customProps.contentTextColor }]}>
                {customProps.helperText}
              </Text>
              <Text
                style={[
                  styles.ContentValue,
                  (!showImage && styles.ContentValueCorrection),
                  { color: customProps.contentTextColor },
                ]}>
                {totalPlayersStats?.count ? `${totalPlayersStats?.label} : ${formatDecimal(totalPlayersStats?.count)}` : customProps.helperText2}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.ButtonContainer} pointerEvents={!enabled ? 'none' : null}>
          {customProps.showEyeButton && (
            <View style={styles.EyeButton}>
              <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
                <View style={styles.IconContainer}>
                  <Icon name={'eye-blink-icon'} size={16} color={colors.palette.white} />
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
                zIndex: 100,
              },
            ]}
          >
            <View style={styles.QuickSeatButtonInner}>
              {Device.isFree && customProps.locked && <CustomImage style={styles.LockImage} source={images['image_padlock']} />}
              <Text style={[styles.QuickSeatText, { color: customProps.buttonTextColor }]}>
                {`${customProps.buttonText} `}
              </Text>
            </View>
          </View>
        </View>
      </CardView>
    )
  }
)
