import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { IconWidth, styles } from './poker-modal-winner.styles'
import { colors, Icon } from '@theme'
import { CustomImageBackground, SwipeModal } from '@components'
import { AndroidUtils, Camera, CaptureShot, convertNumberToCommasKLC, Device, images } from '@utils'
import Share from 'react-native-share'
import { useStores } from '@models'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { Sentry } from '@services'

interface PokerModalWinnerProps { }

const screenShotConfig = { format: 'jpg', quality: 0.9 }

export const PokerModalWinner = memo(
  forwardRef((props: PokerModalWinnerProps, ref) => {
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
    const winningTextRef = useRef<TextInput>(null)
    const shareButtonRef = useRef<TouchableOpacity>(null)
    const downloadRef = useRef<TouchableOpacity>(null)

    const setData = data => {
      if (data.isBounty) {
        eliminatedPlayersRef.current.setNativeProps({ text: `${data.eliminatedUsersCount}` })
        bountyAmountRef.current.setNativeProps({ text: `\u20B9 ${convertNumberToCommasKLC(data.earnedBountyAmount)}` })

        bountyContainerRef.current.setNativeProps({ display: 'flex' })
        winnerContainerRef.current.setNativeProps({ display: 'none' })
      } else {
        if (data.childTournament || data.amount > 0) {
          const amount = parseInt(data.amount) ? `\u20B9 ${convertNumberToCommasKLC(data.amount)}` : data.amount
          shareButtonRef.current.setNativeProps({ display: 'flex' })
          downloadRef.current.setNativeProps({ display: 'flex' })
          winningTextRef.current.setNativeProps({ text: 'YOU WON' })
          winningAmountRef.current.setNativeProps({ text: `${amount}`, style: { fontSize: parseInt(data.amount) ? 46 : 24 } })
        } else {
          shareButtonRef.current.setNativeProps({ display: 'none' })
          downloadRef.current.setNativeProps({ display: 'none' })
          winningTextRef.current.setNativeProps({ text: 'THANKS FOR PLAYING' })
        }

        rankRef.current.setNativeProps({ text: `${data.rank}` })

        winnerContainerRef.current.setNativeProps({ display: 'flex' })
        bountyContainerRef.current.setNativeProps({ display: 'none' })
      }
    }

    const show = useRef(data => {
      if (!bountyModalRef?.current) {
        Sentry.log(`Screen: poker-modal-bounty, method: show, ref: bountyModalRef, refValue: ${bountyModalRef}`)
      }
      bountyModalRef.current && bountyModalRef.current.show()
      setData(data)
    }).current

    const hide = useRef(() => {
      if (!bountyModalRef?.current) {
        Sentry.log(`Screen: poker-modal-bounty, method: hide, ref: bountyModalRef, refValue: ${bountyModalRef}`)
      }
      bountyModalRef.current && bountyModalRef.current.hide()
    }).current

    const setTournamentName = useRef(name => {
      tournamentNameRef.current && tournamentNameRef.current.setNativeProps({ text: name })
    }).current

    useImperativeHandle(ref, () => ({ show, hide, setTournamentName }))

    const captureAndShareScreenshot = useRef(() => {
      footerRef.current.setNativeProps({ opacity: 0 })
      CaptureShot.captureScreen().then(uri => {
        footerRef.current.setNativeProps({ opacity: 1 })
        const options = {
          title: 'PokerBaazi.com',
          url: Device.isAndroid ? 'file://' + uri : uri,
          type: 'image/jpeg',
        }
        Share.open(options)
          .then(res => {})
          .catch(err => { Sentry.log(`CaptureShot error : ${err}`) })
      })
    }).current

    const downloadPrizeImg = useRef(async () => {
      if (Device.isAndroid && !(await AndroidUtils.checkPermission(AndroidUtils.WRITE_EXTERNAL_STORAGE))) {
        store.ToasterStore.addSnackbar('Storage permission denied. Please try again', SnackbarStatus.FAILURE, true, SnackbarDuration.MEDIUM)
        return
      }
      footerRef.current.setNativeProps({ opacity: 0 })
      CaptureShot.captureScreen().then(uri => {
        footerRef.current.setNativeProps({ opacity: 1 })
        const tag = Device.isAndroid ? 'file://' + uri : uri
        Camera.save(tag)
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
        contentContainerStyle={styles.ModalContentContainer}
        animationOffset={-500}
      >

        {/* Bounty */}
        <View ref={bountyContainerRef} style={styles.InnerContainer}>
          <View style={styles.BountyContainer}>
            <CustomImageBackground
              resizeMode={'contain'}
              style={styles.CardBountyWon}
              source={images['image_bounty_won']}
            >
              <View style={styles.BountyTextContainer}>
                <Text style={styles.WonText}>BOUNTY WON</Text>
                <TextInput
                  ref={bountyAmountRef}
                  style={styles.BountyAmount}
                  editable={false}
                  underlineColorAndroid={null}
                  textAlignVertical={'top'}
                />
              </View>
            </CustomImageBackground>
          </View>
          <CustomImageBackground
            resizeMode={'contain'}
            style={styles.CardBountyKO}
            source={images['image_bounty_ko']}>
            <TextInput
              ref={eliminatedPlayersRef}
              style={styles.KOPlayersText}
              editable={false}
              underlineColorAndroid={null}
              textAlignVertical={'bottom'}
            />
          </CustomImageBackground>
        </View>

        {/* Winner Content */}

        <View ref={winnerContainerRef} style={styles.WinnerContainer}>

          <View style={styles.SheildImageContainer}>
            <CustomImageBackground
              resizeMode={'contain'}
              source={images['image_tournament_rank']}
              style={styles.ShieldImage}
            >
              <View style={styles.RankContainer}>
                <TextInput
                  ref={rankRef}
                  style={styles.RankAmount}
                  editable={false}
                  underlineColorAndroid={null}
                />
              </View>
              <View style={styles.TournamentNameContainer}>
                <TextInput
                  ref={tournamentNameRef}
                  style={styles.TournamentName}
                  editable={false}
                  underlineColorAndroid={null}
                  multiline={true}
                  numberOfLines={3}
                />
              </View>
            </CustomImageBackground>
          </View>

          <View style={styles.WinningTextContainer}>
            <TextInput
              ref={winningTextRef}
              style={styles.WinningText}
              editable={false}
              underlineColorAndroid={null}
            />
            <TextInput
              ref={winningAmountRef}
              style={styles.WinnerAmount}
              editable={false}
              underlineColorAndroid={null}
              multiline={true}
              numberOfLines={3}
              textAlignVertical={'top'}
            />
          </View>

        </View>

        {/* Footer */}
        <View style={styles.FooterContainer} ref={footerRef}>
          <TouchableOpacity ref={shareButtonRef} onPress={captureAndShareScreenshot} style={styles.ShareButton} activeOpacity={0.6}>
            <Text style={styles.ShareButtonText}>SHARE</Text>
          </TouchableOpacity>
          <View style={styles.IconsContainer}>
            <TouchableOpacity ref={downloadRef} onPress={downloadPrizeImg} style={styles.IconContainer} activeOpacity={0.6}>
              <Icon name={'icon-save'} size={IconWidth} color={colors.palette.green4E} />
            </TouchableOpacity>
            <TouchableOpacity onPress={hide} style={styles.IconContainer} activeOpacity={0.6}>
              <Icon name={'header-cross'} size={IconWidth} color={colors.palette.green4E} />
            </TouchableOpacity>
          </View>
        </View>

      </SwipeModal>
    )
  }),
  () => true,
)
