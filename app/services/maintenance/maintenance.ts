import axios from 'axios'
import { Device } from '../../utils/device'
import { config } from '@config'

export const checkAppMaintenance = async () => {
  const appMaintenance = {
    enabled: false,
    messageDescription: "",
    messageTitle: ""
  }

  const instance = axios.create({
    baseURL: config.APP_REMOTE_MAINTENANCE.baseUrl,
    timeout: config.APP_REMOTE_MAINTENANCE.timeout,
  })
  try {
    const response = await instance.get(config.APP_REMOTE_MAINTENANCE.maintenanceFileName)
    if (Device.isIOS && response?.data?.maintenanceCheck?.ios?.enabled) {
      appMaintenance.enabled = true
      appMaintenance.messageDescription = response?.data?.maintenanceCheck?.ios?.messageDescription || "We are currently under maintenance. Please check back later."
      appMaintenance.messageTitle = response?.data?.maintenanceCheck?.ios?.messageTitle || "Maintenance"
    } else if (Device.isAndroid && response?.data?.maintenanceCheck?.android.enabled) {
      appMaintenance.enabled = true
      appMaintenance.messageDescription = response?.data?.maintenanceCheck?.android?.messageDescription || "We are currently under maintenance. Please check back later."
      appMaintenance.messageTitle = response?.data?.maintenanceCheck?.android?.messageTitle || "Maintenance"
    }
  } catch (err) {
    console.error("Maintenance Error:", err)
  }

  return appMaintenance

}
