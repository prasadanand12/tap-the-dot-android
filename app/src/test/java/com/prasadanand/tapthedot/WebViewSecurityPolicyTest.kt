package com.prasadanand.tapthedot

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class WebViewSecurityPolicyTest {

    @Test
    fun allowsBundledWwwAssetsOverPinnedOrigin() {
        assertTrue(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/www/index.html"))
        assertTrue(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/www/styles.css"))
        assertTrue(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/www/game.js"))
    }

    @Test
    fun rejectsDangerousSchemesAndExternalHosts() {
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl(null))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl(""))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("http://appassets.androidplatform.net/assets/www/index.html"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("file:///android_asset/www/index.html"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("content://com.example.provider/index.html"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("javascript:alert(1)"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("intent://scan/#Intent;end"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("data:text/html,<script>alert(1)</script>"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://evil.com/assets/www/index.html"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://sub.appassets.androidplatform.net/assets/www/index.html"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net.evil.com/assets/www/index.html"))
    }

    @Test
    fun rejectsAuthorityBypassAndPathTraversal() {
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net@evil.com/assets/www/index.html"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net:8443/assets/www/index.html"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/www/"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/www/unknown.js"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/www/index%2ehtml"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/other/secret.txt"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/www/../secret.txt"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/www/%2e%2e/secret.txt"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/www/..\\secret.txt"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/www/index.html?x=1"))
        assertFalse(WebViewSecurityPolicy.isAllowedAppUrl("https://appassets.androidplatform.net/assets/www/index.html#frag"))
    }

    @Test
    fun providesStrictSecurityHeadersAndMimeTypes() {
        val headers = WebViewSecurityPolicy.SECURITY_HEADERS
        assertTrue(headers["Content-Security-Policy"]?.contains("default-src 'none'") == true)
        assertTrue(headers["Content-Security-Policy"]?.contains("require-trusted-types-for 'script'") == true)
        assertEquals("nosniff", headers["X-Content-Type-Options"])
        assertEquals("DENY", headers["X-Frame-Options"])
        assertEquals("no-referrer", headers["Referrer-Policy"])
        assertEquals("same-origin", headers["Cross-Origin-Resource-Policy"])

        assertEquals("application/javascript", WebViewSecurityPolicy.inferMimeType("https://appassets.androidplatform.net/assets/www/game.js", null))
        assertEquals("text/css", WebViewSecurityPolicy.inferMimeType("https://appassets.androidplatform.net/assets/www/styles.css", "application/octet-stream"))
        assertEquals("text/html", WebViewSecurityPolicy.inferMimeType("https://appassets.androidplatform.net/assets/www/index.html", "text/html"))
    }
}
