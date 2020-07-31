import React, { memo, useState } from "react"
import { Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import { Box } from '../components/box'
import { styles } from '../services-screen.styles'
import { Updater } from '../../../services/updater'
import env from '../../../config/env'

export interface UpdaterServiceProps {
}

const update = new Updater({
    apk: {
      enabled: env.CHECK_UPDATES_APK,
      url: `${env.UPDATE_APK_URL}?time=${new Date().getTime()}`,
    },
    ipa: {
      enabled: env.CHECK_UPDATES_IPA,
      url: `${env.UPDATE_IPA_URL}?time=${new Date().getTime()}`,
    },
    app: {
      enabled: env.CHECK_UPDATES_APP,
    },
})


export const UpdaterService: React.FunctionComponent<UpdaterServiceProps> = memo(() => {
    const [hasLoading, setLoading] = useState<boolean>(false)
    const [isDownload, setDownload] = useState<boolean>(false)
    const [info, setInfo] = useState<any>(null)
    const [progress, setProgress] = useState<number>(0)

    
    const onDownload = async () => {
        await update.download()
    }
    const onInstall = async () => {
        setProgress(0)
        await update.install()
    }


    const onCheck = async () => {
        setLoading(true)
        await update.checkForUpdate()
        if (update.isUpdate) {
            setInfo({ 
                version: update.version,
                isDownload: update.isDownload,
            })
        }
        setLoading(false)
    }
    update.on('download-progress', number => setProgress(Number((number * 100).toFixed(2))))
    update.on('download-end', () => setDownload(true))
    return (
        <Box
        title={'Updater'}
        subTitle={
            !hasLoading
              ? (<Text style={styles.subTitle} >{ info && `(${info.version})`}</Text>)
              : (<ActivityIndicator animating size="small" style={{ marginLeft: 10, marginRight: 10 }}/>)
        }
        headerRight={(
                !info ? (
                    <TouchableOpacity
                        onPress={onCheck}
                        delayPressIn={0}
                        activeOpacity={0.3}
                        accessibilityRole="button"
                    >
                        <Text style={{ textAlign: 'right' }}> Update </Text>
                    </TouchableOpacity>
                ): (
                    (!info.isDownload || isDownload) ? (
                        <TouchableOpacity
                            onPress={onInstall}
                            delayPressIn={0}
                            activeOpacity={0.3}
                            accessibilityRole="button"
                        >
                            <Text style={{ textAlign: 'right' }}> Install </Text>
                        </TouchableOpacity>
                    ) : (
                        progress > 0 ? (
                            <Text style={{ textAlign: 'right' }}> {progress}% </Text>
                        ) : (
                            <TouchableOpacity
                                onPress={onDownload}
                                delayPressIn={0}
                                activeOpacity={0.3}
                                accessibilityRole="button"
                            >
                                <Text style={{ textAlign: 'right' }}> Download </Text>
                            </TouchableOpacity>
                            )
                        
                        )
                    )
          )}
    />
  )
})
