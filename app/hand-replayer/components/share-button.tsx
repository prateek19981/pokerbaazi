import { Icon } from '@components'
import { colors } from '../theme'
import React, { useRef } from 'react'
import { TouchableOpacity, StyleSheet } from 'react-native'
import { generateBranchObjectLink } from '@utils'
import { SHARE_TEMPLATE } from '../constants'
import RNShare from 'react-native-share'
import { HandHistory } from '../typings'
import { translate } from '@translate'
import { config } from '@config'

interface ShareButtonProps {
  handDetails: HandHistory
  handlePause: () => void
  isPlaying: boolean
  gameNameType: string
}

export const ShareButton: React.FC<ShareButtonProps> = ({ handDetails, handlePause, isPlaying, gameNameType }) => {
  const branchLinkRef = useRef(null)

  const referShareCustomMetadata = {
    extra_params: JSON.stringify({
      handDetails,
      gameNameType
    }),
  }

  const getBranchData = async () => {
    if (!branchLinkRef.current) {
      try {
        const branchLinkData = await generateBranchObjectLink(
          SHARE_TEMPLATE.shareTitle,
          SHARE_TEMPLATE.shareTitle,
          referShareCustomMetadata,
          translate(`inviteAndEarn.branchShareReferFeature`),
          translate(`inviteAndEarn.branchShareReferGenericChannel`),
          translate(`inviteAndEarn.branchShareReferCampaign`),
          translate(`inviteAndEarn.branchShareReferDesktopUrl`),
          config.HAND_REPLAYER_URL,
        )
        if (branchLinkData.url) {
          branchLinkRef.current = branchLinkData.url
        }
      } catch (e) {
        console.log('Error', e)
      }
    }
  }

  const handleShare = async () => {
    if (isPlaying) {
      handlePause()
    }
    await getBranchData()
    const shareOptions = {
      title: SHARE_TEMPLATE.shareTitle,
      message: SHARE_TEMPLATE.shareMessage.replace('__LINK__', branchLinkRef.current),
      failOnCancel: false,
    }
    const response = await RNShare.open(shareOptions)
    if (response?.success) {
    }
  }
  return (
    <TouchableOpacity style={styles.Container} onPress={handleShare}>
      <Icon name="share-icon" size={20} color={colors.palette.white} />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  Container: {
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: colors.palette.green746,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: -60,
    right: 16,
    borderWidth: 1,
    borderColor: colors.palette.grey050,
  },
})
