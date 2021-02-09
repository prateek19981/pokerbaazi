// import get from 'lodash/get'

import { UpdateInfo } from './types'
export const isTrueString = (name: boolean | string): boolean =>
  ['true', 'yes'].indexOf(String(name).toLowerCase()) > -1

export const isSkippedVersion = (
  skippedVersions: { [key: string]: string[]},
  info: UpdateInfo
): boolean => {
  const arrSkippedVersions = skippedVersions[info.type] || []

  const isSkippedVersion = arrSkippedVersions.length
    ? arrSkippedVersions.includes(info.version)
    : false

  return isSkippedVersion
}

export const convertFileSize = (sizeInBytes: number) => {
  const units = ['Bytes', 'KB', 'MB', 'GB', 'TB']
  let size = sizeInBytes
  let unitIndex = 0
  while (size > 1024) {
    size = +(size / 1024).toFixed(2)
    unitIndex++
  }
  return `${size}${units[unitIndex]}`
}
