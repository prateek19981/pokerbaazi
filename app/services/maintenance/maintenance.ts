import axios from 'axios'
import { Device } from '../../utils/device'
import { config } from '@config'
import { Sentry } from '../sentry'

export const checkAppMaintenance = async () => {
  const appMaintenance = {
    enabled: false,
    messageDescription: "",
    messageTitle: ""
  }

  const instance = axios.create({
    baseURL: config.APP_REMOTE_MAINTENANCE.baseUrl,
    timeout: config.APP_REMOTE_MAINTENANCE.timeout,
    headers: { 'Cache-Control': 'no-cache' },
  })
  try {
    const response = await instance.get(config.APP_REMOTE_MAINTENANCE.maintenanceFileName)
    let maintenanceCheck

    if (Device.isIOS) maintenanceCheck = response?.data?.maintenanceCheck?.ios
    else if (Device.isAndroid) maintenanceCheck = response?.data?.maintenanceCheck?.android
    else maintenanceCheck = response?.data?.maintenanceCheck?.default

    if (maintenanceCheck?.enabled === true) {
      appMaintenance.enabled = true
      appMaintenance.messageDescription = maintenanceCheck.messageDescription || "We are currently under maintenance. Please check back later."
      appMaintenance.messageTitle = maintenanceCheck.messageTitle || "Maintenance"
    }
  } catch (err) {
    Sentry.log(`Maintenance Error: ${JSON.stringify({ err })}`)
    console.error("Maintenance Error:", err)
  }

  return appMaintenance

}
