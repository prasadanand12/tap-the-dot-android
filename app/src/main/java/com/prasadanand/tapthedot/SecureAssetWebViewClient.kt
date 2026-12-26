package com.prasadanand.tapthedot

import android.content.Context
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewClientCompat
import java.io.ByteArrayInputStream

/**
 * Enforces strict single-origin asset loading and blocks any navigation or
 * subresource request outside the bundled offline game assets.
 */
class SecureAssetWebViewClient(
    context: Context,
    private val onRenderProcessGoneCallback: () -> Unit
) : WebViewClientCompat() {

    private val assetLoader: WebViewAssetLoader = WebViewAssetLoader.Builder()
        .setDomain(WebViewSecurityPolicy.APP_ASSET_HOST)
        .setHttpAllowed(false)
        .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(context))
        .build()

    override fun shouldOverrideUrlLoading(
        view: WebView,
        request: WebResourceRequest
    ): Boolean {
        // Single-page offline game: block all external or secondary navigations.
        return true
    }

    override fun shouldInterceptRequest(
        view: WebView,
        request: WebResourceRequest
    ): WebResourceResponse {
        val rawUrl = request.url?.toString()
        if (!WebViewSecurityPolicy.isAllowedAppUrl(rawUrl)) {
            return forbiddenResponse()
        }

        val response = assetLoader.shouldInterceptRequest(request.url)
            ?: return notFoundResponse()

        val mergedHeaders = LinkedHashMap<String, String>()
        response.responseHeaders?.let { mergedHeaders.putAll(it) }
        mergedHeaders.putAll(WebViewSecurityPolicy.SECURITY_HEADERS)

        response.mimeType = WebViewSecurityPolicy.inferMimeType(rawUrl, response.mimeType)
        response.responseHeaders = mergedHeaders
        return response
    }

    override fun onRenderProcessGone(
        view: WebView,
        detail: RenderProcessGoneDetail
    ): Boolean {
        onRenderProcessGoneCallback()
        return true
    }

    private fun forbiddenResponse(): WebResourceResponse =
        WebResourceResponse(
            "text/plain",
            "utf-8",
            403,
            "Forbidden",
            mapOf("X-Content-Type-Options" to "nosniff"),
            ByteArrayInputStream(ByteArray(0))
        )

    private fun notFoundResponse(): WebResourceResponse =
        WebResourceResponse(
            "text/plain",
            "utf-8",
            404,
            "Not Found",
            mapOf("X-Content-Type-Options" to "nosniff"),
            ByteArrayInputStream(ByteArray(0))
        )
}
