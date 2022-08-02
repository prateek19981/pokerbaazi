import React from 'react'
import {View, Text, ScrollView, TouchableOpacity} from 'react-native'

import { CustomImage, CustomImageBackground, LoadProgress, ScreenHeader } from '@components'
import { colors } from '@theme'
import { Device, images } from '@utils'
import { VideoContainer } from './components/video-container/video-container'
import { useStores } from '@models'
import { useEffect } from 'react'
import { styles } from './poker-school-intro.styles'
import { observer } from 'mobx-react-lite'
import { useRef } from 'react'
import { Linking } from 'react-native'
import { config } from '@config'
import { useState } from 'react'
import { HowToPlayTile } from '../lobby-home/components/how-to-play-tile-view/how-to-play-tile-view'

type Props = {}

export const PokerSchoolIntro = observer((props: Props) => {

    const stores = useStores()
    const appConfigStore = stores.AppConfigStore
    const {pokerSchoolIntroConfigData = {}} = appConfigStore
    const {videoParams: videoList = []} = pokerSchoolIntroConfigData

    const [loading, setLoading] = useState(false)

    const getAppConfigData = async() => {
        setLoading(true)
        await appConfigStore.fetAppRemotePokerSchoolConfig()
        setLoading(false)
    }

    useEffect(() => {
        getAppConfigData()
    }, []) 
    
    const handleDownloadPress = useRef(() => {
        Linking.openURL(config.POKER_SCHOOL_DOWNLOAD_LINK)
    }).current

    return(
        <CustomImageBackground source={images['poker_school_intro_bg']} edges={Device.isIOS ? ['bottom'] : []}  style={styles.ImageBackgroundContainer}>
            <ScreenHeader
            title={'Poker School'}
            backgroundColor={colors.palette.white} />
            {
                loading ? 
                <LoadProgress />
                :
                <ScrollView style={styles.Container}>
                    <View style={styles.DescriptionContainer}>
                        <Text style={styles.MainDescriptionText}>
                            {pokerSchoolIntroConfigData?.description}
                        </Text>
                    </View>
                    <View style={styles.VideoListContainer}>
                        {
                            videoList.map((item, index) =>
                                <View key={`${item.link}-poker-school-videos-${index}`} style={styles.VideoContainer}>
                                    <VideoContainer link={item?.link} title={item?.title} description={item?.description} />
                                </View>
                            )
                        }
                    </View>
                    <View style={styles.ImageContainer}>
                        <CustomImage resizeMode={'contain'} source={images['poker_school_icon']} style={styles.Image} />
                    </View>
                    <View style={styles.DownloadContainer}>
                        <TouchableOpacity onPress={handleDownloadPress} activeOpacity={0.9} style={styles.DownloadButton}>
                            <Text style={styles.DownloadText}>
                                DOWNLOAD POKERSCHOOL
                            </Text>
                        </TouchableOpacity>
                        <Text style={styles.DownloadSubText}>
                            Available on Android Play Store
                        </Text>
                    </View>
                    <View style={styles.LearnPokerBanner}>
                        <HowToPlayTile />
                    </View>
                </ScrollView>
            }
        </CustomImageBackground>
    )
})