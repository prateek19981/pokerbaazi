import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
// eslint-disable-next-line react-native/split-platform-components
import { TextInput, TouchableOpacity, View, Alert, Platform, PermissionsAndroid } from 'react-native'
import { IconWidth, styles } from './poker-modal-bounty.styles'
import assets from './poker-modal-bounty.assets'
import { colors, Icon } from '@theme'
import { CustomImageBackground, SwipeModal } from '@components'
import { SwipeModalProps } from '../../components/swipe-modal/swipe-modal.props'
import { Device, convertNumberToCommasKLC } from '@utils'
import { CustomImage, CustomImageRef } from '../../components/custom-image/custom-image'
import { captureScreen } from 'react-native-view-shot'
import Share from 'react-native-share'
import CameraRoll from '@react-native-community/cameraroll'
import { useStores } from '@models'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'

interface PokerModalBountyProps {}

const screenShotConfig = { format: 'jpg', quality: 0.9 }

export const PokerModalBounty = memo(
  forwardRef((props: PokerModalBountyProps, ref) => {
    const store = useStores()
    const bountyModalRef = useRef(null)
    const bountyContainerRef = useRef<View>(null)
    const winnerContainerRef = useRef<View>(null)
    const winningAmountRef = useRef<TextInput>(null)
    const bountyAmountRef = useRef<TextInput>(null)
    const eliminatedPlayersRef = useRef<TextInput>(null)
    const rankRef = useRef<TextInput>(null)
    const tournamentNameRef = useRef<TextInput>(null)
    const footerRef = useRef<View>(null)

    const setData = data => {
      if (data.isBounty) {
        eliminatedPlayersRef.current.setNativeProps({ text: `${data.eliminatedUsersCount}` })
        bountyAmountRef.current.setNativeProps({ text: `\u20B9 ${convertNumberToCommasKLC(data.earnedBountyAmount)}` })

        bountyContainerRef.current.setNativeProps({ display: 'flex' })
        winnerContainerRef.current.setNativeProps({ display: 'none' })
      } else {
        winningAmountRef.current.setNativeProps({ text: `\u20B9 ${convertNumberToCommasKLC(data.amount)}` })
        rankRef.current.setNativeProps({ text: `${data.rank}` })

        winnerContainerRef.current.setNativeProps({ display: 'flex' })
        bountyContainerRef.current.setNativeProps({ display: 'none' })
      }
    }

    const show = useRef(data => {
      bountyModalRef.current && bountyModalRef.current.show()
      setData(data)
    }).current

    const hide = useRef(() => {
      bountyModalRef.current && bountyModalRef.current.hide()
    }).current

    const setTournamentName = useRef(name => {
      tournamentNameRef.current && tournamentNameRef.current.setNativeProps({ text: name })
    }).current

    useImperativeHandle(ref, () => ({ show, hide, setTournamentName }))

    const captureAndShareScreenshot = useRef(() => {
      footerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      captureScreen().then(uri => {
        const options = {
          title: 'Share Title',
          url: Platform.OS === 'android' ? 'file://' + uri : uri,
          type: 'image/jpeg',
        }
        Share.open(options)
          .then(res => {
            footerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
            console.log(res)
          })
          .catch(err => {
            footerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
            err && console.log(err)
          })
      })
    }).current

    const downloadPrizeImg = useRef(async () => {
      if (Platform.OS === "android" && !(await Device.hasAndroidPermission(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE))) {
        store.ToasterStore.addSnackbar('Storage permission denied. Please try again', SnackbarStatus.FAILURE, true, SnackbarDuration.MEDIUM)
        return
      }
      footerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      captureScreen().then(uri => {
        const tag = Platform.OS === 'android' ? 'file://' + uri : uri
        CameraRoll.save(tag)
          .then(resp => {
            store.ToasterStore.addSnackbar(
              'Downloaded Successfully',
              SnackbarStatus.SUCCESS,
              true,
              SnackbarDuration.MEDIUM,
            )
          })
          .catch(() => {
            store.ToasterStore.addSnackbar('Downloaded Failed', SnackbarStatus.FAILURE, true, SnackbarDuration.MEDIUM)
          })
      })
    }).current

    return (
      <SwipeModal
        ref={bountyModalRef}
        onBackdropPress={hide}
        onModalHide={hide}
        showHeader={false}
        modalStyle={styles.ModalStyle}
        containerStyle={styles.ModalContainerStyle}
        animationOffset={-500}
      >
        <View style={styles.Container}>
          {/* Bounty */}
          <View ref={bountyContainerRef} style={styles.InnerContainer}>
            <View style={styles.BountyPopupContainer}>
              <CustomImageBackground
                resizeMode={'contain'}
                style={styles.CardBounty}
                source={assets.tournamentBountyPopup}
              >
                <TextInput
                  ref={bountyAmountRef}
                  style={styles.BountyAmount}
                  editable={false}
                  underlineColorAndroid={null}
                  textAlignVertical={'bottom'}
                />
                <TextInput
                  ref={eliminatedPlayersRef}
                  style={styles.KOPlayersText}
                  editable={false}
                  underlineColorAndroid={null}
                  textAlignVertical={'bottom'}
                />
              </CustomImageBackground>
            </View>
          </View>

          {/* Winner */}

          <View ref={winnerContainerRef} style={styles.InnerContainer}>
            <View style={styles.PopupContainer}>
              <CustomImageBackground
                resizeMode={'contain'}
                style={styles.CardWinner}
                source={assets.tournamentWinPopup}
              >
                <TextInput
                  ref={tournamentNameRef}
                  style={styles.TournamentName}
                  editable={false}
                  underlineColorAndroid={null}
                />
                <TextInput
                  ref={winningAmountRef}
                  style={styles.WinnerAmount}
                  editable={false}
                  textAlignVertical={'bottom'}
                  underlineColorAndroid={null}
                />
                <TextInput ref={rankRef} style={styles.RankAmount} editable={false} underlineColorAndroid={null} />
              </CustomImageBackground>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.FooterContainer} ref={footerRef}>
            <TouchableOpacity onPress={captureAndShareScreenshot} style={styles.IconContainer} activeOpacity={0.6}>
              <Icon name={'icon-share'} size={IconWidth} color={colors.palette.blue06} />
            </TouchableOpacity>
            <TouchableOpacity onPress={downloadPrizeImg} style={styles.IconContainer} activeOpacity={0.6}>
              <Icon name={'icon-save'} size={IconWidth} color={colors.palette.blue06} />
            </TouchableOpacity>
            <TouchableOpacity onPress={hide} style={styles.IconContainer} activeOpacity={0.6}>
              <Icon name={'header-cross'} size={IconWidth} color={colors.palette.blue06} />
            </TouchableOpacity>
          </View>
        </View>
      </SwipeModal>
    )
  }),
  () => true,
)
