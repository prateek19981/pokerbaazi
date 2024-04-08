import React, { useRef, useState } from 'react'
import { ActivityIndicator } from 'react-native'
import { createThumbnail } from 'react-native-create-thumbnail'
import { styles } from './raise-a-bug-upload.styles'
import {
  CustomFlatList,
  CustomImage,
  CustomImagePicker,
  CustomPressable,
  CustomFastText,
  CustomView,
  Icon,
  ImagePickerResponse,
} from '@components'
import { ALLOWED_UPLOAD_ASSET_FORMATS, ALLOWED_UPLOAD_ASSET_TYPES, IMAGE_MAX_FILE_SIZE, VIDEO_MAX_FILE_SIZE, MAX_ASSETS_ALLOWED } from '@constants'
import { Device, images } from '@utils'
import { translate } from '@translate'
import { colors } from '@theme'

export interface FileType {
  fileName: string
  uri: string
  type: string
  height?: number
  width?: number
  fileSize?: number
}

export type MediaFileList = Array<FileType>

interface RaiseABugUploadProps {
  scrollToEnd: FunctionType
  mediaFiles: Array<FileType>
  setMediaFiles: FunctionType
  isUploading: boolean
  setIsUploading: (isUploading: boolean) => void
}

const RaiseABugMediaList = ({ mediaItems, onPressRemoveMedia }) => {
  const renderItem = ({ item, index }) => {
    return (
        <CustomView style={styles.MediaItemContainer}>
          <CustomView style={styles.ImageContainer}>
            <CustomImage source={{ uri: item.type?.startsWith(ALLOWED_UPLOAD_ASSET_TYPES.VIDEO) ? item?.thumbnailPath : item?.uri }} resizeMode={'cover'} style={styles.Image} />
          </CustomView>
          <CustomPressable onPress={() => onPressRemoveMedia(index)} style={styles.CrossIcon}>
            <Icon name={'header-cross-filled'} size={20} />
          </CustomPressable>
        </CustomView>
    )
  }

  const keyExtractor = (item: FileType, index: number) => `${item?.fileName}-${index}`
  return (
    <CustomFlatList
      horizontal
      data={mediaItems}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentContainerStyle={[styles.MediaList, mediaItems?.length && styles.MediaListContentContainer]}
    />
  )
}

export const RaiseABugUpload = React.memo((props: RaiseABugUploadProps) => {
  const {
    mediaFiles,
    setMediaFiles,
    isUploading,
    setIsUploading,
    scrollToEnd
  } = props
  const isUploadDisabled = mediaFiles?.length === MAX_ASSETS_ALLOWED
  const [fileError, setFileError] = useState("")
  const errorTimeoutRef = useRef(null)

  const handleFileErrors = (error:string) => {
    setFileError(error)
    setTimeout(() => { scrollToEnd() }, 0)
    errorTimeoutRef.current && clearTimeout(errorTimeoutRef.current)
    errorTimeoutRef.current = setTimeout(() => {
      setFileError('')
    }, 3000)
  }

  const fetchThumbnail = async (videoUri:string) => {
    const thumbnailPath = await createThumbnail({ url: videoUri })
    return thumbnailPath.path || ''
  }

  const onImageUpload = useRef(async (response: ImagePickerResponse) => {
    setIsUploading(true)
    if (!response.didCancel) {
      const newFiles = []
      let error = ''

      for (const file of response.assets) {
        const splittedFileUri = file.uri.split('.')
        const fileFormat = splittedFileUri[splittedFileUri.length - 1]

        if (!ALLOWED_UPLOAD_ASSET_FORMATS.includes(fileFormat)) {
          error = translate(`raiseABug.fileFormatError`)
        } else if (file.type?.startsWith(ALLOWED_UPLOAD_ASSET_TYPES.VIDEO)) {
          if (file.fileSize > VIDEO_MAX_FILE_SIZE) {
            error = translate(`raiseABug.maxSizeExceeded`)
          } else {
            const thumbnailPath = await fetchThumbnail(file.uri)
            newFiles.push({ ...file, thumbnailPath })
          }
        } else if (file.type.startsWith(ALLOWED_UPLOAD_ASSET_TYPES.IMAGE)) {
          if (file.fileSize > IMAGE_MAX_FILE_SIZE) {
            error = translate(`raiseABug.maxSizeExceeded`)
          } else {
            newFiles.push(file)
          }
        }
      }
      error && handleFileErrors(error)

      if (newFiles?.length) {
        setMediaFiles((prevFiles: MediaFileList) => [...prevFiles, ...newFiles])
      }
    }
    setIsUploading(false)
  }).current

  const onPressRemoveMedia = (index: number) => {
    const updatedMediaFiles = mediaFiles.filter((_, i) => i !== index)
    setMediaFiles(updatedMediaFiles)
  }

  return (
    <CustomView style={styles.Container}>
      <RaiseABugMediaList mediaItems={mediaFiles} onPressRemoveMedia={onPressRemoveMedia} />
      <CustomImagePicker
        formatAsMp4
        videoQuality={'low'}
        isEnabled={isUploadDisabled || isUploading}
        selectionLimit={MAX_ASSETS_ALLOWED - mediaFiles?.length}
        style={[styles.UploadButton, isUploadDisabled && styles.UploadButtonDisabled]}
        mediaType={'mixed'}
        pickedImage={onImageUpload}
        isLoading={setIsUploading}
        quality={0.5}
      >
        <CustomView style={[styles.Upload, isUploadDisabled && styles.UploadDisabled]}>
          {
            isUploading ? <ActivityIndicator size="large" />
              : (
                <>
                  <CustomImage source={images['image_kyc_upload_icon']} height={20} width={20} />
                  <CustomFastText style={styles.UploadText}>{`Upload`}</CustomFastText>
                </>
                )
          }
        </CustomView>
        {!isUploadDisabled && !isUploading && <CustomFastText style={styles.UploadHint}>{translate(`raiseABug.maxAssetsAllowed`)} </CustomFastText>}
        {isUploadDisabled && !isUploading &&
          <CustomFastText style={{ ...styles.UploadHint, ...styles.MaxLimitError }}>{translate(`raiseABug.maxAssetsLimitReached`)}</CustomFastText>}
      </CustomImagePicker>

      {/* File Type Hint */}
      <CustomView style={[styles.FileTypeHintContainer, fileError && styles.FileTypeHintError]}>
        <Icon name={'info-icon-small'} size={20} color={colors.palette.greyA6A} />
        <CustomFastText style={styles.SupportedText}>
          {translate(`raiseABug.supportedAssets`)}
          <CustomFastText style={styles.FileTypes}>
            {translate(Device.isIOS ? `raiseABug.supportedAssetsTypesIos` : `raiseABug.supportedAssetsTypesAndroid`)}
          </CustomFastText>
        </CustomFastText>
      </CustomView>

      {fileError && <CustomFastText style={styles.MaxSizeError}>{fileError}</CustomFastText>}
    </CustomView>
  )
})
