import React, { forwardRef, Ref, useCallback, useImperativeHandle, useState } from 'react'
import { Alert, Text, TouchableOpacity, View } from 'react-native'
import { useObserver } from 'mobx-react-lite'
// import { TouchableOpacity } from 'react-native-gesture-handler'
import { CardView, LottieView } from '../../../../components'
import { Device, formatDecimal } from '@utils'
import { colors, Icon } from '@theme'

import { styles } from './main-card.styles'
import { MainCardProps } from './main-card.props'
// import Presets from './main-card.presets'
import Presets from './main-card-data.json'

// @ts-ignore
import ToolTipOfc from './assets/icons/tool-tip-ofc.svg'
import assets from './assets'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import PrivateTableLottie from '../../../home-private-games/assets/invite-friend.json'
import NPSLottie from './assets/lotties/nps-lottie.json'
import TournamentsLottie from './assets/lotties/tournament-lottie.json'

const activeOpacityBtn = 0.6

export const MainCard: React.FunctionComponent<MainCardProps> = forwardRef(
  (props, ref: Ref<{ enable: any; disable: any }>) => {
    const {
      preset = 'cash-games',
      totalPlayersStats = { },
      onSeatTapped,
      onViewTapped,
      showImage,
      showStats,
      actionMethod,
      toolTip,
    } = props
    const customProps = Presets[preset]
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
      !!onViewTapped && onViewTapped(preset)
    }, [onViewTapped, preset, info])

    // const _onSeatTapped = useCallback((e) => {
    //   !!onSeatTapped && onSeatTapped(e)
    // }, [onSeatTapped])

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
      let imageSrc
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
        case 'Sit-Go':
          imageSrc = assets.sitAndGo
          break
        case 'PrivateTables':
          imageSrc = assets.cashGames
          break
        default:
          break
      }
      return imageSrc
    }, [])

    const getLottieSource = useCallback((lottie) => {
      let lottieSrc
      switch (lottie) {
        case 'PrivateTableLottie':
          lottieSrc = PrivateTableLottie
          break
        case 'NPSLottie':
          lottieSrc = NPSLottie
          break
        case 'TournamentsLottie':
          lottieSrc = TournamentsLottie
          break
        default:
          break
      }
      return lottieSrc
    }, [])

    return useObserver(() => (
      <CardView
        shadowRatio={2}
        style={[styles.Container, { backgroundColor: customProps.backgroundColor }]}
        isShowAnimation={true}
        onPress={_onViewTapped}
      >
        {info && enabled && (
          <CardView style={[styles.ToolTip, (!showImage && styles.ToolTipCorrection)]} onPress={setInfo} isTouchable={true}>
            <Text style={styles.ToolTipText}>{customProps.tooolTipText}</Text>
            <View style={styles.TriangleWrapper} >
              <View style={styles.Triangle} />
            </View>
          </CardView>
        )}
        <TouchableOpacity
          activeOpacity={activeOpacityBtn}
          disabled={!enabled}
          onPress={() => setInfo()}
          style={[styles.ToolTipIconContainer, (!showImage && styles.ToolTipIconContainerCorrection)]}
          hitSlop={styles.HitSlop}
        >
          {getToolTipIcon(preset, showImage)}
        </TouchableOpacity>
        {showImage && customProps.imageType === 'image' && (
          <View style={[
            styles.ImageContainer,
            (preset === 'freerolls' && styles.ImageContainerBackground),
          ]}>
            <CustomImage style={[styles.ScreenMainImage, Device.isExpo && { height: null }]} fadeDuration={0} source={getImageSource(customProps.imageSrc)} />
          </View>
        )}
        {showImage && customProps.imageType === 'lottie' && (
          <View style={styles.LottieContainer}>
            <LottieView style={styles.LottieView} source={getLottieSource(customProps.imageSrc)} autoPlay loop />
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
              {preset !== 'private-tables' ? (
                <Text style={[styles.ContentText, { color: customProps.contentTextColor }]}>
                  {totalPlayersStats[preset]?.label ?? 'Coming Soon'}
                </Text>
              ) : (
                <Text style={[styles.ContentText, { color: customProps.contentTextColor }]}>
                  {'Play with your friends'}
                </Text>
              )}
              <Text
                style={[
                  styles.ContentValue,
                  (!showImage && styles.ContentValueCorrection),
                  { color: customProps.contentTextColor },
                ]}>
                {formatDecimal(totalPlayersStats[preset]?.count || '')}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.ButtonContainer} pointerEvents={!enabled ? 'none' : null}>
          {customProps.showEyeButton && (
            <View style={styles.EyeButton}>
              <TouchableOpacity
                activeOpacity={activeOpacityBtn}
              >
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
