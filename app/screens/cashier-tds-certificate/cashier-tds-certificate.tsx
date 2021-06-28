import * as React from 'react'
import { useEffect, useState, useRef } from 'react'
import { TouchableOpacity, View, Text, RefreshControl } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CardView, GenericErrorLottie, LoadProgress, PdfViewer, ScreenHeader } from '@components'
import { styles } from './cashier-tds-cetificate.style'
import { useStores } from '@models'
import { FlatList, TextInput } from 'react-native-gesture-handler'
import { colors } from '@theme'
import { Tooltip } from '../../components/tooltip/tooltip'
import { useNavigation } from '@react-navigation/core'
import { images, getLastFourSession, yearlyQuaters } from '@utils'
import { translate } from '@translate'
import { zip } from 'react-native-zip-archive'
import * as RNFS from 'react-native-fs'

const ScreenID = 'TdsCertificate'

export interface TdsCertificateProps {}

const sessions = getLastFourSession()

const customProps = {
  title: 'TDS Certificate',
  dropDownHeight: 140,
  dropDownWidth: 120,
}

export const TdsCertificate: React.FunctionComponent<TdsCertificateProps> = observer(props => {
  const rootStore = useStores()
  const navigation = useNavigation()
  const downloadButtonRef = useRef([]).current
  const allDownloadButtonRef = useRef(null)
  const [isRefreshing, setRefreshing] = useState(false)
  const tooltipRef = useRef(null)
  const downloadedSourcePathsRef = useRef([])
  const financialYear = useRef(sessions[0])
  const { certificates, isTdsCertificateLoading } = rootStore.TdsCertificate

  const fetchCertificate = useRef(async(financialYear: string, isRefreshing: boolean) => {
    await rootStore.TdsCertificate.fetch(financialYear, isRefreshing)
  }).current

  useEffect(() => {
    fetchCertificate(financialYear.current, false)
  }, [])

  const onRefresh = async() => {
    try {
      setRefreshing(true)
      await fetchCertificate(financialYear.current, true)
    } finally {
      setRefreshing(false)
    }
  }

  const getPdfSourcePath = (fileName: string, fileExtention: string) => {
    const DownloadDir = RNFS.DownloadDirectoryPath
    const sourcePath = `${DownloadDir}/${financialYear.current}-${fileName}.${fileExtention}`
    return sourcePath
  }

  const downloadCertificate = async(url: string, quarter: string) => {

    const sourcePath = getPdfSourcePath(quarter, 'pdf')

    downloadButtonRef[quarter].setNativeProps({ text: 'Downloading...' })

    return new Promise((resolve, reject) => {

      RNFS.downloadFile({
        fromUrl: url,
        toFile: sourcePath,
        progress: () => null,
        background: true,
        progressDivider: 1,
      }).promise.then(() => {
        downloadedSourcePathsRef.current.push(sourcePath)
        downloadButtonRef[quarter].setNativeProps({ text: 'Download' })
        resolve(`Downloaded ${quarter}`)
      }).catch(e => {
        downloadButtonRef[quarter].setNativeProps({ text: 'Download' })
        reject(e)
      })
    })
  }

  const deleteExistedFile = (path) => {
    return new Promise((resolve, reject) => {
      RNFS.unlink(path).then(() => {
        resolve('file deleted')
      })
        .catch((err) => {
          reject(err)
        })
    })
  }

  const deleteFileIfZipfileCreated = () => {
    const promises = downloadedSourcePathsRef.current.map((filePath: string) => {
      return deleteExistedFile(filePath).then()
    })

    Promise.all(promises).then(() => {
      console.log('All files deleted successfully.')
    })
  }

  const downloadAllCertificate = () => {
    downloadedSourcePathsRef.current = []
    allDownloadButtonRef.current.setNativeProps({ opacity: 0, pointerEvents: 'none' })

    const promises = certificates.map((centificate: any, index: number) => {
      return downloadCertificate(centificate.doc_uri, centificate.quarter).then()
    })
    // resolve all promise at once so that we can have all directory paths for downloaded file
    Promise.all(promises).then(() => {

      const targetPath = getPdfSourcePath('tds-certificate', 'zip')
      const sourcePaths = downloadedSourcePathsRef.current.length > 1 ? downloadedSourcePathsRef.current : downloadedSourcePathsRef.current[0]

      console.log(sourcePaths, 'sourcePathssourcePathssourcePaths')

      // Wrap all the files in a zip file if user downloads all tds certificate at once.
      zip(sourcePaths, targetPath)
        .then((path) => {
          console.log(`zip completed at ${path}`)

          // delete the downloaded pdf file if we are wrapping all the pdf files into a zip file.
          deleteFileIfZipfileCreated()
        })
        .catch((error) => {
          console.error(error)
        })
      allDownloadButtonRef.current.setNativeProps({ opacity: 1, pointerEvents: 'auto' })
    }).catch(e => {
      allDownloadButtonRef.current.setNativeProps({ opacity: 1, pointerEvents: 'auto' })
    })

  }

  const keyExtractor = (item: any, index: number) => String(index)

  const showPreview = (quarter: string, docLink: string) => {
    navigation.navigate('CashierTdsCertificatePreviewModal', { quarter, docLink })
  }

  const renderItem = ({ item, index }) => {
    return (
      <CardView style={styles.CertificateView}>
        <TouchableOpacity style={styles.CertificateWrapper} onPress={() => showPreview(item.quarter, item.doc_uri)}>
          <View style={styles.CertificateContentInfo} >
            <View style={styles.Certificate}>
              <PdfViewer
                resource={item.doc_uri}
                style={styles.PdfView}
              />
            </View>
            <View style={styles.CertificateInfo}>
              <Text style={styles.CertificateNoText} >{item.quarter} {'\n'}<Text style={styles.CertificateDate} >{yearlyQuaters[index].from}</Text></Text>
              <Text style={styles.CertificateDate}>{yearlyQuaters[index].to}</Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.6} style={styles.DownloadButton} onPress={() => downloadCertificate(item.doc_uri, item.quarter)}>
          <TextInput
            ref={ref => { downloadButtonRef[item.quarter] = ref }}
            editable={false}
            value='Download'
            underlineColorAndroid={colors.transparent}
            style={styles.DownloadText}
          />
        </TouchableOpacity>
      </CardView>
    )
  }

  const ListEmptyComponent = () => {
    return (
      <View style={styles.EmptyView}>
        <GenericErrorLottie
          title={translate(`tdsCertificate.noCertificateFound`)}
          detail={translate(`tdsCertificate.noCertificateFoundDescription`)}
          lottieSource={images['image_no_results']}
          isLottie={false}
          isImage={true}
        />
      </View>
    )
  }

  const renderCertificate = () => {
    return (
      <View style={styles.ListContainer}>
        <FlatList
          data={certificates}
          renderItem={renderItem}
          numColumns={2}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh}/>}
          contentContainerStyle={styles.ContentStyle}
          keyExtractor={keyExtractor}
          ItemSeparatorComponent={() => <View style={styles.ItemSeperator} />}
          ListEmptyComponent={ListEmptyComponent}
        />
      </View>
    )
  }

  const tooltipToggle = () => {
    tooltipRef.current.toggleTooltip()
  }

  const onFinancialYearChange = (session) => {
    financialYear.current = session
    tooltipToggle()
    fetchCertificate(financialYear.current, false)
  }

  const renderPopover = () => {
    return sessions.map((session) => (
      <TouchableOpacity key={session} style={styles.ChangeSessionButton} onPress={() => onFinancialYearChange(session)} >
        <Text>{session}</Text>
      </TouchableOpacity>
    ))
  }

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader
        title={customProps.title}
      />
      <View style={styles.LeaderboardInfoSection}>
        <Text style={styles.LeaderboardInfoText}>View and Download TDS certificates sorted by financial year</Text>
        <Tooltip
          skipAndroidStatusBar={true}
          ref={tooltipRef}
          containerStyle={styles.DropDownContainer}
          backgroundColor={colors.palette.white}
          overlayColor={colors.palette.transparent}
          popover={renderPopover()}
          height={customProps.dropDownHeight}
          width={customProps.dropDownWidth}
        >
          <TouchableOpacity onPress={tooltipToggle} activeOpacity={0.6}>
            <Text style={styles.SelectLeaderboard}>SELECT DIFFERENT YEAR</Text>
          </TouchableOpacity>

        </Tooltip>
      </View>
      { isTdsCertificateLoading ? <LoadProgress visible={true}/> : renderCertificate()}
      {certificates.length > 0 &&
       <View style={styles.BottomButtonWrapper}>
         <TouchableOpacity ref={allDownloadButtonRef} activeOpacity={0.6} style={styles.BottomDownloadButton} onPress={downloadAllCertificate}>
           <Text style={styles.DownloadButtonText}>DOWNLOAD ALL</Text>
         </TouchableOpacity>
       </View>}
    </View>
  )
})
