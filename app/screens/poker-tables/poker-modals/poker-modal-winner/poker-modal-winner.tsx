import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomImageBackground, CustomTouchableOpacity, SwipeModal } from '@components'
import { AndroidUtils, Camera, CaptureShot, convertNumberToCommasKLC, DATE_FORMAT, Device, images, RNShare, transformDateTime } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { translate } from '@translate'
import { SnackbarStatus } from '@constants'

import { IconWidth, styles } from './poker-modal-winner.styles'
import { config } from '@config'

interface PokerModalWinnerProps { }

export const PokerModalWinner = memo(
  forwardRef((props: PokerModalWinnerProps, ref) => {
    const store = useStores()
    const navigation = useNavigation()
    const bountyModalRef = useRef(null)

    const bountyContainerRef = useRef<View>(null)
    const winnerContainerRef = useRef<View>(null)
    const ticketDetailsContainerRef = useRef<View>(null)
    const footerRef = useRef<View>(null)

    const shareButtonRef = useRef<any>(null)
    const downloadRef = useRef<any>(null)

    const winningAmountRef = useRef<TextInput>(null)
    const bountyAmountRef = useRef<TextInput>(null)
    const eliminatedPlayersRef = useRef<TextInput>(null)
    const rankRef = useRef<TextInput>(null)
    const tournamentNameRef = useRef<TextInput>(null)
    const winningTextRef = useRef<TextInput>(null)
    const ticketNameTextRef = useRef<TextInput>(null)
    const ticketTimeTextRef = useRef<TextInput>(null)

    const refundDetailsContainerRef = useRef<View>(null)
    const refundAmountTextRef = useRef<TextInput>(null)
    const ticketRefundTitleRef = useRef<TextInput>(null)
    const refundButtonsRef = useRef<TextInput>(null)

    const setData = data => {
      if (data.isBounty) {

        eliminatedPlayersRef.current.setNativeProps({ text: `${data.eliminatedUsersCount}` })
        bountyAmountRef.current.setNativeProps({ text: `\u20B9 ${convertNumberToCommasKLC(data.earnedBountyAmount)}` })

        bountyContainerRef.current.setNativeProps({ display: 'flex' })
        winnerContainerRef.current.setNativeProps({ display: 'none' })
        ticketDetailsContainerRef.current.setNativeProps({ display: 'none' })
        refundDetailsContainerRef.current.setNativeProps({ display: 'none' })

      } else {

        rankRef.current.setNativeProps({ text: `${data.rank}` })
        winnerContainerRef.current.setNativeProps({ display: 'flex' })
        bountyContainerRef.current.setNativeProps({ display: 'none' })

        if (data.isSattyTicketRefund) {

          ticketDetailsContainerRef.current.setNativeProps({ display: 'none' })

          winningTextRef.current.setNativeProps({ text: translate('pokerTable.youWon') })
          winningAmountRef.current.setNativeProps({ text: '' })
          ticketNameTextRef.current.setNativeProps({ text: '' })
          ticketTimeTextRef.current.setNativeProps({ text: '' })

          refundAmountTextRef.current.setNativeProps({ text: `${convertNumberToCommasKLC(data.prize || 0, false, true)}` })
          ticketRefundTitleRef.current.setNativeProps({ text: translate('pokerTable.refundTitle').replace('__TOURNAMENT_NAME__', data.ticketTournamentName || 'Tournament') })
          refundDetailsContainerRef.current.setNativeProps({ display: 'flex' })

          shareButtonRef.current.setNativeProps({ display: 'none' })
          downloadRef.current.setNativeProps({ display: 'none' })
          refundButtonsRef.current.setNativeProps({ display: 'flex' })

        } else if (data.isChildTournament && data.isChildTournament && data.ticketTournamentName && data.ticketTournamentStartTime) {

          const tourneyDateTime = transformDateTime(data.ticketTournamentStartTime, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.Do_MMMM_HH_mm)

          refundDetailsContainerRef?.current.setNativeProps({ display: 'none' })

          winningTextRef.current.setNativeProps({ text: translate('pokerTable.youWon') })
          winningAmountRef.current.setNativeProps({ text: '' })
          ticketNameTextRef.current.setNativeProps({ text: data.ticketTournamentName })
          ticketTimeTextRef.current.setNativeProps({ text: `${tourneyDateTime}` })
          ticketDetailsContainerRef.current.setNativeProps({ display: 'flex' })

          shareButtonRef.current.setNativeProps({ display: 'flex' })
          downloadRef.current.setNativeProps({ display: 'flex' })
          refundButtonsRef.current.setNativeProps({ display: 'none' })

        } else if (data.prize) {

          winningTextRef.current.setNativeProps({ text: translate('pokerTable.youWon') })
          const amount = `\u20B9 ${convertNumberToCommasKLC(data.prize)}`
          winningAmountRef.current.setNativeProps({ text: `${amount}` })

          shareButtonRef.current.setNativeProps({ display: 'flex' })
          downloadRef.current.setNativeProps({ display: 'flex' })
          refundButtonsRef.current.setNativeProps({ display: 'none' })

        } else {

          winningTextRef.current.setNativeProps({ text: translate('pokerTable.thanksForPlaying') })
          winningAmountRef.current.setNativeProps({ text: '' })

          shareButtonRef.current.setNativeProps({ display: 'none' })
          downloadRef.current.setNativeProps({ display: 'none' })
          refundButtonsRef.current.setNativeProps({ display: 'none' })

        }

      }
    }

    const show = useRef(data => {
      bountyModalRef?.current && bountyModalRef.current.show()
      setData(data)
    }).current

    const hide = useRef(() => {
      bountyModalRef?.current && bountyModalRef.current.hide()
      winnerContainerRef?.current.setNativeProps({ display: 'none' })
      bountyContainerRef?.current.setNativeProps({ display: 'none' })
      ticketDetailsContainerRef?.current.setNativeProps({ display: 'none' })
      refundDetailsContainerRef?.current.setNativeProps({ display: 'none' })
    }).current

    const setTournamentName = useRef(name => {
      tournamentNameRef.current && tournamentNameRef.current.setNativeProps({ text: name })
    }).current

    useImperativeHandle(ref, () => ({ show, hide, setTournamentName }))

    const captureAndShareScreenshot = useRef(async () => {
      footerRef.current.setNativeProps({ opacity: 0 })
      const imageUri = await CaptureShot.captureScreen()
      footerRef.current.setNativeProps({ opacity: 1 })
      const options: any = {
        title: 'PokerBaazi.com',
        url: Device.isAndroid ? 'file://' + imageUri : imageUri,
        type: 'image/jpeg',
      }
      await RNShare.open(options)
    }).current

    const onTransactionsPress = useRef(() => {
      navigation.navigate('CashierTransactions', {
        tab: 'Tournament Figures',
        goBackRoute: 'PokerTableMain',
        goBackRouteParams: { openTableIds: null }
      })
    }).current

    const onSupportPress = useRef(() => {
      navigation.navigate('BrowserView', {
        uri: config.SUPPORT,
        title: 'Contact Us',
        goBackRoute: 'PokerTableMain',
        goBackRouteParams: { openTableIds: null }
      })
    }).current

    const downloadPrizeImg = useRef(async () => {
      if (Device.isAndroid && !(await AndroidUtils.checkPermission(AndroidUtils.WRITE_EXTERNAL_STORAGE))) {
        store.ToasterStore.showSnackbar({ status: SnackbarStatus.FAILURE, error: 'commonMessages.storagePermissionDenied' })
        return
      }
      footerRef.current.setNativeProps({ opacity: 0 })
      CaptureShot.captureScreen().then(uri => {
        footerRef.current.setNativeProps({ opacity: 1 })
        const tag = Device.isAndroid ? 'file://' + uri : uri
        Camera.save(tag)
          .then(() => {
            store.ToasterStore.showSnackbar({ status: SnackbarStatus.SUCCESS, error: 'commonMessages.downloadSuccess' })
          })
          .catch((e) => {
            store.ToasterStore.showSnackbar({ status: SnackbarStatus.FAILURE, error: e.message || translate('commonMessages.downloadFailed') }, { translate: false })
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
            <CustomImageBackground resizeMode={'contain'} style={styles.CardBountyWon} source={images['image_bounty_won']}>
              <View style={styles.BountyTextContainer}>
                <Text style={styles.WonText}>{translate('pokerTable.bountyWon')}</Text>
                <TextInput ref={bountyAmountRef} style={styles.BountyAmount} editable={false} underlineColorAndroid={null} textAlignVertical={'top'} />
              </View>
            </CustomImageBackground>
          </View>
          <CustomImageBackground resizeMode={'contain'} style={styles.CardBountyKO} source={images['image_bounty_ko']}>
            <TextInput ref={eliminatedPlayersRef} style={styles.KOPlayersText} editable={false} underlineColorAndroid={null} textAlignVertical={'bottom'} />
          </CustomImageBackground>
        </View>

        {/* Winner Content */}

        <View ref={winnerContainerRef} style={styles.WinnerContainer}>

          <View style={styles.ShieldImageContainer}>
            <CustomImageBackground resizeMode={'contain'} source={images['image_tournament_rank']} style={styles.ShieldImage}>
              <View style={styles.RankContainer}>
                <TextInput ref={rankRef} style={styles.RankAmount} editable={false} underlineColorAndroid={null} />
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
            <TextInput ref={winningTextRef} style={styles.WinningText} editable={false} underlineColorAndroid={null} />
            <TextInput
              ref={winningAmountRef}
              style={styles.WinnerAmount}
              editable={false}
              underlineColorAndroid={null}
              multiline={true}
              numberOfLines={3}
              textAlignVertical={'top'}
            />
            <View ref={ticketDetailsContainerRef} style={styles.WinnerTicketContainer}>
              <CustomImageBackground style={styles.WinnerTicketImage} source={images['image_winner_ticket']}>
                <Text style={styles.TicketDetailsLabel}>{translate('pokerTable.tournamentName')}</Text>
                <TextInput
                  ref={ticketNameTextRef}
                  style={styles.TicketTourneyName}
                  editable={false}
                  underlineColorAndroid={null}
                  numberOfLines={2}
                  multiline={true}
                  textAlignVertical={'top'}
                />
                <Text style={styles.TicketDetailsLabel}>{translate('pokerTable.time')}</Text>
                <TextInput
                  ref={ticketTimeTextRef}
                  style={styles.TicketTourneyTime}
                  editable={false}
                  underlineColorAndroid={null}
                />
              </CustomImageBackground>
            </View>
            <View ref={refundDetailsContainerRef} style={styles.RefundContainer}>
              <CustomImageBackground style={styles.RefundBackgroundImage} source={images.image_refund_background}>
                <View style={styles.RefundAmountContainer}>
                  <CustomImage source={images.image_refund_icon} style={styles.RefundIcon}/>
                  <TextInput
                    ref={refundAmountTextRef}
                    style={styles.RefundAmount}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                </View>
                <TextInput
                  ref={ticketRefundTitleRef}
                  style={styles.RefundTitle}
                  editable={false}
                  underlineColorAndroid={null}
                  multiline={true}
                />
              </CustomImageBackground>
            </View>
          </View>

        </View>

        {/* Footer */}
        <View style={styles.FooterContainer} ref={footerRef}>
          <CustomTouchableOpacity ref={shareButtonRef} onPress={captureAndShareScreenshot} style={styles.ShareButton} >
            <Text style={styles.ButtonText}>SHARE</Text>
          </CustomTouchableOpacity>

          <View ref={refundButtonsRef} style={styles.RefundButtonsContainer}>
            <CustomTouchableOpacity onPress={onSupportPress} style={styles.SupportButton} >
              <Text style={styles.ButtonText}>Get Help</Text>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity onPress={onTransactionsPress} style={styles.TransactionsButton} >
              <Text style={styles.ButtonText}>My Transactions</Text>
            </CustomTouchableOpacity>
          </View>

          <View style={styles.IconsContainer}>
            <CustomTouchableOpacity ref={downloadRef} onPress={downloadPrizeImg} style={styles.IconContainer}>
              <Icon name={'icon-save'} size={IconWidth} color={colors.palette.green4E} />
            </CustomTouchableOpacity>
            <CustomTouchableOpacity onPress={hide} style={styles.IconContainer}>
              <Icon name={'header-cross'} size={IconWidth} color={colors.palette.green4E} />
            </CustomTouchableOpacity>
          </View>
        </View>

      </SwipeModal>
    )
  }),
  () => true,
)
