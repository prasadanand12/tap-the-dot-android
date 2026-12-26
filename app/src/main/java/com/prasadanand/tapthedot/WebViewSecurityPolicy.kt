package com.prasadanand.tapthedot

import java.net.URI
import java.util.Locale

/**
 * Pure URL and HTTP security-header policy for the offline game WebView.
 * All requests outside the pinned WebViewAssetLoader origin and /assets/www/
 * directory are rejected.
 */
object WebViewSecurityPolicy {

    const val APP_ASSET_HOST = "appassets.androidplatform.net"
    const val APP_ASSET_PATH_PREFIX = "/assets/www/"
    const val APP_INITIAL_URL = "https://$APP_ASSET_HOST${APP_ASSET_PATH_PREFIX}index.html"

    const val CONTENT_SECURITY_POLICY =
        "default-src 'none'; " +
            "script-src 'self'; " +
            "style-src 'self'; " +
            "img-src 'self' data:; " +
            "font-src 'self'; " +
            "connect-src 'none'; " +
            "media-src 'none'; " +
            "object-src 'none'; " +
            "base-uri 'none'; " +
            "form-action 'none'; " +
            "frame-ancestors 'none'; " +
            "require-trusted-types-for 'script'"

    val SECURITY_HEADERS: Map<String, String> = mapOf(
        "Content-Security-Policy" to CONTENT_SECURITY_POLICY,
        "X-Content-Type-Options" to "nosniff",
        "X-Frame-Options" to "DENY",
        "Referrer-Policy" to "no-referrer",
        "Cross-Origin-Resource-Policy" to "same-origin",
        "Permissions-Policy" to "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
    )

    fun isAllowedAppUrl(rawUrl: String?): Boolean {
        if (rawUrl.isNullOrBlank()) return false
        if (rawUrl.any { it.isWhitespace() || it.isISOControl() }) return false

        val uri = try {
            URI(rawUrl)
        } catch (_: Exception) {
            return false
        }

        val scheme = uri.scheme ?: return false
        if (!scheme.equals("https", ignoreCase = true)) return false

        if (uri.userInfo != null) return false
        if (uri.port != -1) return false

        val rawAuthority = uri.rawAuthority ?: return false
        if (!rawAuthority.equals(APP_ASSET_HOST, ignoreCase = true)) return false

        val host = uri.host ?: return false
        if (!host.equals(APP_ASSET_HOST, ignoreCase = true)) return false

        if (uri.rawQuery != null || uri.rawFragment != null) return false

        val rawPath = uri.rawPath ?: return false
        if (rawPath.contains('\\') || rawPath.contains("//")) return false
        if (rawPath.lowercase(Locale.ROOT).contains("%2e")) return false
        if (!rawPath.startsWith(APP_ASSET_PATH_PREFIX) || rawPath.length <= APP_ASSET_PATH_PREFIX.length) {
            return false
        }

        val decodedPath = uri.path ?: return false
        if (!decodedPath.startsWith(APP_ASSET_PATH_PREFIX)) return false
        val segments = decodedPath.split('/')
        if (segments.any { it == ".." || it == "." }) return false

        return true
    }

    fun inferMimeType(rawUrl: String?, currentMimeType: String?): String {
        if (!currentMimeType.isNullOrBlank() && currentMimeType != "application/octet-stream") {
            return currentMimeType
        }
        val path = rawUrl?.lowercase(Locale.ROOT) ?: return "application/octet-stream"
        return when {
            path.endsWith(".html") -> "text/html"
            path.endsWith(".css") -> "text/css"
            path.endsWith(".js") -> "application/javascript"
            path.endsWith(".svg") -> "image/svg+xml"
            path.endsWith(".png") -> "image/png"
            else -> currentMimeType ?: "application/octet-stream"
        }
    }
}
