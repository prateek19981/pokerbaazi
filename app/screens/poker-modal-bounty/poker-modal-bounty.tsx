import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Image, ImageBackground, TextInput, TouchableOpacity, View } from 'react-native'
import { crossIconWidth, styles } from './poker-modal-bounty.styles'
import assets from './assets/bounty.images'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { colors, Icon } from '@theme'
import { SwipeModal } from '@components'
import { SwipeModalProps } from '../../components/swipe-modal/swipe-modal.props'
import { convertNumberToCommasKLC, Device } from '@utils'
import { CustomImage, CustomImageRef } from '../../components/custom-image/custom-image'

const getUserWinnerImage = (place) => {
  switch (place) {
    case 1:
      return assets.winner1
    case 2: return assets.winner2
    case 3: return assets.winner3
    default: return assets.winner1
  }
}

const getCardWinnerImage = (place) => {
  switch (place) {
    case 1: return assets.cardWinner1
    case 2: return assets.cardWinner2
    case 3: return assets.cardWinner3
    default: return assets.cardWinner1
  }
}

interface PokerModalBountyProps {
}

export const PokerModalBounty = memo(forwardRef((props: PokerModalBountyProps, ref) => {

  const bountyModalRef = useRef(null)

  const bountyContainerRef = useRef<View>(null)
  const winnerContainerRef = useRef<View>(null)

  const winningAmountRef = useRef<TextInput>(null)
  const bountyAmountRef = useRef<TextInput>(null)
  const eliminatedPlayersRef = useRef<TextInput>(null)

  const winnerImageRef = useRef<CustomImageRef>(null)
  const winnerCardImageRef = useRef<ImageBackground>(null)

  const setData = (data) => {
    if (data.isBounty) {

      eliminatedPlayersRef.current.setNativeProps({ text: `${data.eliminatedUsersCount}` })
      bountyAmountRef.current.setNativeProps({ text: `\u20B9 ${convertNumberToCommasKLC(data.earnedBountyAmount)}` })

      bountyContainerRef.current.setNativeProps({ display: 'flex' })
      winnerContainerRef.current.setNativeProps({ display: 'none' })

    } else {

      if (Device.isIOS) {
        winnerImageRef.current.setNativeProps({ source: [Image.resolveAssetSource(getUserWinnerImage(data.rank))] })
        winnerCardImageRef.current.setNativeProps({ source: [Image.resolveAssetSource(getCardWinnerImage(data.rank))] })
      } else {
        winnerImageRef.current.setNativeProps({ src: [Image.resolveAssetSource(getUserWinnerImage(data.rank))] })
        winnerCardImageRef.current.setNativeProps({ src: [Image.resolveAssetSource(getCardWinnerImage(data.rank))] })
      }

      winningAmountRef.current.setNativeProps({ text: `\u20B9 ${convertNumberToCommasKLC(data.amount)}` })

      winnerContainerRef.current.setNativeProps({ display: 'flex' })
      bountyContainerRef.current.setNativeProps({ display: 'none' })

    }
  }

  const show = useRef((data) => {
    bountyModalRef.current && bountyModalRef.current.show()
    setData(data)
  }).current

  const hide = useRef(() => {
    bountyModalRef.current && bountyModalRef.current.hide()
    // state.setState({ showBounty: false })
    // state.setState({ showTourneyWinner: false })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      ref={bountyModalRef}
      onBackdropPress={hide}
      onModalHide={hide}
      showHeader={false}
      containerStyle={styles.ModalStyle}
      animationOffset={-500}
    >
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.palette.grey56} stopOpacity="0.9"/>
            <Stop offset="1" stopColor={colors.palette.black22} stopOpacity="1"/>
          </LinearGradient>
        </Defs>
        <Rect
          rx={'4'}
          ry={'4'}
          x="0"
          y="0"
          width="100%"
          height="100%"
          strokeWidth="0"
          stroke={colors.palette.black}
          fill="url(#grad)"
        />

        {/* Bounty */}

        <View ref={bountyContainerRef} style={styles.Container}>
          <View style={styles.BountyPopupContainer}>
            <CustomImage resizeMode="contain" style={styles.CoinsImage} source={assets.coinsIcon} />
            <ImageBackground resizeMode="contain" style={styles.CardBounty} source={assets.cardBounty}>
              <TextInput ref={bountyAmountRef} style={styles.TextAmount} editable={false} underlineColorAndroid={null}/>
            </ImageBackground>
            <View style={styles.BountyDecorationLine} />
            <CustomImage resizeMode="contain" style={styles.TotalKOImage} source={assets.totalKO} />
          </View>
          <ImageBackground style={styles.KOBlankImage} source={assets.koBlank}>
            <TextInput ref={eliminatedPlayersRef} style={styles.KOBlankText} editable={false} underlineColorAndroid={null}/>
          </ImageBackground>
        </View>

        {/* Winner */}

        <View ref={winnerContainerRef} style={styles.Container}>
          <CustomImage style={styles.BlastRaysImage} source={assets.blastRaysImage} />
          <View style={styles.PopupContainer}>
            <CustomImage ref={winnerImageRef} resizeMode="contain" style={styles.VictoryImage} source={getUserWinnerImage(1)} />
            <ImageBackground ref={winnerCardImageRef} resizeMode="contain" style={styles.CardWinner} source={getCardWinnerImage(1)}>
              <TextInput ref={winningAmountRef} style={styles.TextAmount} editable={false} underlineColorAndroid={null}/>
            </ImageBackground>
          </View>
          <CustomImage style={styles.CongratulationsImage} source={assets.congratulationsImage} />
        </View>

      </Svg>
      <TouchableOpacity onPress={hide} style={styles.CrossIconContainer} >
        <Icon name={'header-cross-filled-sharp'} size={crossIconWidth} color={colors.palette.white} />
      </TouchableOpacity>
    </SwipeModal>
  )
}),
() => true
)
