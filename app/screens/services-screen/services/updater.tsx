import React, { memo, useState } from "react"
import { Text, View, TouchableOpacity, ActivityIndicator } from 'react-native'
import { Box } from '../components/box'
import { styles } from '../services-screen.styles'
import { Updater } from '../../../services/updater'

export interface UpdaterServiceProps {
}

const update = new Updater({
    apk: {
      enabled: false,
      url: '',
    },
    ipa: {
      enabled: false,
      url: '',
    },
    app: {
      enabled: false,
    },
  })
 

export const UpdaterService: React.FunctionComponent<UpdaterServiceProps> = memo(() => {
    const [hasLoading, setLoading] = useState<boolean>(false)
    const [version, setVersion] = useState<string>(null)
    // const [progress, setProgress] = useState<number>(0)

    
    // const buttonConfirm = async () => {
    //     if (update.isDownload) {
    //       await update.download()
    //     } else {
    //       await update.install()
    //     }
    // }
    const onCheck = async () => {
        setLoading(true)
        await update.checkForUpdate()
        if (update.isUpdate) {
            setVersion(update.version)
        }
        setLoading(false)
    }
    // update.on('skip', () => () => null)
    // update.on('error', () => () => null)
    // update.on('download-start', async () => { })
    // update.on('download-progress', number => setProgress(number))
    // update.on('download-end', () => {  })
  return (
    <Box
        title={'Updater'}
        subTitle={
            !hasLoading
              ? (<Text style={styles.subTitle} >{ version && `(${version})`}</Text>)
              : (<ActivityIndicator animating size="small" style={{ marginLeft: 10, marginRight: 10 }}/>)
        }
        headerRight={(
            <TouchableOpacity
              onPress={onCheck}
              delayPressIn={0}
              activeOpacity={0.3}
              accessibilityRole="button"
            >
              <Text style={{ textAlign: 'right' }}>Update</Text>
            </TouchableOpacity>
          )}
    />
  )
})
