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
