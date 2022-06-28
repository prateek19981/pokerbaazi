package com.baazigames.pokerbaazi.nativemodules.detector

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.database.ContentObserver
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.provider.MediaStore
import androidx.core.content.ContextCompat
import java.util.*

class ScreenshotDetectorDelegate(
  val context: Context,
  private val listener: ScreenshotDetectionListener
) {
  lateinit var contentObserver: ContentObserver

  var isListening = false


  fun startScreenshotDetection() {
    contentObserver = object : ContentObserver(Handler(Looper.getMainLooper())) {
      override fun onChange(selfChange: Boolean, uri: Uri?) {
        super.onChange(selfChange, uri)
        if (isReadExternalStoragePermissionGranted()) {
          val path = uri?.let { getFilePathFromContentResolver(context, it) }
          if (isScreenshotPath(path)) {
            onScreenCaptured(path!!)
          }
        } else {
          onScreenCapturedWithDeniedPermission()
        }
      }
    }

    context.contentResolver.registerContentObserver(
      MediaStore.Images.Media.EXTERNAL_CONTENT_URI,
      true,
      contentObserver
    )
    isListening = true
  }

  fun stopScreenshotDetection() {
    context.contentResolver.unregisterContentObserver(contentObserver)
    isListening = false
  }

  private fun onScreenCaptured(path: String) {
    listener.onScreenCaptured(path)
  }

  private fun onScreenCapturedWithDeniedPermission() {
    listener.onScreenCapturedWithDeniedPermission()
  }

  private fun isScreenshotPath(path: String?): Boolean {
    return path != null && path.lowercase(Locale.getDefault()).contains("screenshots")
  }

  private fun getFilePathFromContentResolver(context: Context, uri: Uri): String? {
    try {

      val cursor = context.contentResolver.query(
        uri,
        arrayOf(MediaStore.Images.Media.DISPLAY_NAME, MediaStore.Images.Media.DATA),
        null,
        null,
        null
      )
      if (cursor != null && cursor.moveToFirst()) {
        val path = cursor.getString(cursor.getColumnIndex(MediaStore.Images.Media.DATA))
        cursor.close()
        return path
      }
    } catch (e: Exception) {

    }
    return null
  }

  private fun isReadExternalStoragePermissionGranted(): Boolean {
    return ContextCompat.checkSelfPermission(
      context,
      Manifest.permission.READ_EXTERNAL_STORAGE
    ) == PackageManager.PERMISSION_GRANTED
  }
}

interface ScreenshotDetectionListener {
  fun onScreenCaptured(path: String)
  fun onScreenCapturedWithDeniedPermission()
}
