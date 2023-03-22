import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomImageBackground, CustomText, CustomTextInput, CustomTouchableOpacity, Icon, SwipeModal } from '@components'
import { AndroidUtils, Camera, CaptureShot, convertNumberToCommasKLC, DATE_FORMAT, Device, images, RNShare, transformDateTime } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { SnackbarStatus, ToasterPriority } from '@constants'
import { config } from '@config'

import { IconWidth, styles } from './poker-modal-winner.styles'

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

    const winningAmountRef = useRef(null)
    const bountyAmountRef = useRef(null)
    const eliminatedPlayersRef = useRef(null)
    const rankRef = useRef(null)
    const tournamentNameRef = useRef(null)
    const winningTextRef = useRef(null)
    const ticketNameTextRef = useRef(null)
    const ticketTimeTextRef = useRef(null)

    const refundDetailsContainerRef = useRef<View>(null)
    const refundAmountTextRef = useRef(null)
    const ticketRefundTitleRef = useRef(null)
    const refundButtonsRef = useRef(null)
    const tourneyNavigationRef = useRef(null)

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
          if (data.serverId && data.serverUrl && data.ticketTournamentName && data.tournamentId) {
            tourneyNavigationRef.current = ({
              serverId: data.serverId,
              serverUrl: data.serverUrl,
              tourneyName: data.ticketTournamentName,
              tourneyId: data.tournamentId
            })
          }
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
      bountyModalRef.current?.show()
      setData(data)
    }).current

    const hide = useRef(() => {
      bountyModalRef.current?.hide()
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
        store.ToasterStore.showSnackbar({ status: SnackbarStatus.FAILURE, error: 'commonMessages.storagePermissionDenied' }, { priority: ToasterPriority.HIGH })
        return
      }
      footerRef.current.setNativeProps({ opacity: 0 })
      CaptureShot.captureScreen().then(uri => {
        footerRef.current.setNativeProps({ opacity: 1 })
        const tag = Device.isAndroid ? 'file://' + uri : uri
        Camera.save(tag)
          .then(() => {
            store.ToasterStore.showSnackbar({ status: SnackbarStatus.SUCCESS, error: 'commonMessages.downloadSuccess' }, { priority: ToasterPriority.HIGH })
          })
          .catch((e) => {
            store.ToasterStore.showSnackbar({ status: SnackbarStatus.FAILURE, error: e.message || translate('commonMessages.downloadFailed') }, { translate: false, priority: ToasterPriority.HIGH })
          })
      })
    }).current

    const onTicketPressNavigate = () => {
      if (tourneyNavigationRef.current)
        navigation.navigate('HomeTourneyDetails', { tourney: { ...tourneyNavigationRef.current } })
    }

    return (
      <SwipeModal
        tag={'PokerModalTourneyWinner'}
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
                <CustomText style={styles.WonText}>{translate('pokerTable.bountyWon')}</CustomText>
                <CustomTextInput ref={bountyAmountRef} style={styles.BountyAmount} editable={false} underlineColorAndroid={null} textAlignVertical={'top'} />
              </View>
            </CustomImageBackground>
          </View>
          <CustomImageBackground resizeMode={'contain'} style={styles.CardBountyKO} source={images['image_bounty_ko']}>
            <CustomTextInput ref={eliminatedPlayersRef} style={styles.KOPlayersText} editable={false} underlineColorAndroid={null} textAlignVertical={'bottom'} />
          </CustomImageBackground>
        </View>

        {/* Winner Content */}

        <View ref={winnerContainerRef} style={styles.WinnerContainer}>

          <View style={styles.ShieldImageContainer}>
            <CustomImageBackground resizeMode={'contain'} source={images['image_tournament_rank']} style={styles.ShieldImage}>
              <View style={styles.RankContainer}>
                <CustomTextInput ref={rankRef} style={styles.RankAmount} editable={false} underlineColorAndroid={null} />
              </View>
              <View style={styles.TournamentNameContainer}>
                <CustomTextInput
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
            <CustomTextInput ref={winningTextRef} style={styles.WinningText} editable={false} underlineColorAndroid={null} />
            <CustomTextInput
              ref={winningAmountRef}
              style={styles.WinnerAmount}
              editable={false}
              underlineColorAndroid={null}
              multiline={true}
              numberOfLines={3}
              textAlignVertical={'top'}
            />
            <CustomTouchableOpacity onPress = {onTicketPressNavigate}>
              <View ref={ticketDetailsContainerRef} style={styles.WinnerTicketContainer}>
                <CustomImageBackground style={styles.WinnerTicketImage} source={images['image_winner_ticket']}>
                  <CustomText style={styles.TicketDetailsLabel}>{translate('pokerTable.tournamentName')}</CustomText>
                  <CustomTextInput
                    ref={ticketNameTextRef}
                    style={styles.TicketTourneyName}
                    editable={false}
                    underlineColorAndroid={null}
                    numberOfLines={2}
                    multiline={true}
                    textAlignVertical={'top'}
                  />
                  <CustomText style={styles.TicketDetailsLabel}>{translate('pokerTable.time')}</CustomText>
                  <CustomTextInput
                    ref={ticketTimeTextRef}
                    style={styles.TicketTourneyTime}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                </CustomImageBackground>
              </View>
            </CustomTouchableOpacity>

            <View ref={refundDetailsContainerRef} style={styles.RefundContainer}>
              <CustomImageBackground style={styles.RefundBackgroundImage} source={images.image_refund_background}>
                <View style={styles.RefundAmountContainer}>
                  <CustomImage source={images.image_refund_icon} style={styles.RefundIcon}/>
                  <CustomTextInput
                    ref={refundAmountTextRef}
                    style={styles.RefundAmount}
                    editable={false}
                    underlineColorAndroid={null}
                  />
                </View>
                <CustomTextInput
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
            <CustomText style={styles.ButtonText}>SHARE</CustomText>
          </CustomTouchableOpacity>

          <View ref={refundButtonsRef} style={styles.RefundButtonsContainer}>
            <CustomTouchableOpacity onPress={onSupportPress} style={styles.SupportButton} >
              <CustomText style={styles.ButtonText}>Get Help</CustomText>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity onPress={onTransactionsPress} style={styles.TransactionsButton} >
              <CustomText style={styles.ButtonText}>My Transactions</CustomText>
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
