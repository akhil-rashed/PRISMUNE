package app.prismune;

import android.app.Activity;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Bundle;
import android.provider.OpenableColumns;
import android.webkit.*;
import androidx.webkit.WebViewAssetLoader;
import org.json.JSONObject;
import java.io.*;
import java.util.HashMap;

public class MainActivity extends Activity {
  private WebView web;
  private Uri cur;
  private String pendingJs;
  private boolean loaded;
  private ValueCallback<Uri[]> chooser;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    web = new WebView(this);
    setContentView(web);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
    s.setSupportZoom(false);
    // No JavaScript bridge is exposed: shared files are streamed via /shared/, so
    // untrusted previews can never reach native code.
    final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
      .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
      .addPathHandler("/shared/", p -> {
        try {
          if (cur == null) throw new IOException();
          InputStream in = getContentResolver().openInputStream(cur);
          String m = getContentResolver().getType(cur);
          return new WebResourceResponse(m == null ? "application/octet-stream" : m, null, in);
        } catch (Exception e) {
          return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", new HashMap<String, String>(), new ByteArrayInputStream(new byte[0]));
        }
      }).build();
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return loader.shouldInterceptRequest(r.getUrl()); }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        Uri u = r.getUrl();
        if ("appassets.androidplatform.net".equals(u.getHost())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
        return true;
      }
      @Override public void onPageFinished(WebView v, String u) { loaded = true; flush(); }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (chooser != null) chooser.onReceiveValue(null);
        chooser = cb;
        try { startActivityForResult(p.createIntent(), 7); } catch (Exception e) { chooser = null; return false; }
        return true;
      }
    });
    String ver = "1.0.0"; int code = 1;
    try { android.content.pm.PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0); ver = pi.versionName; code = pi.versionCode; } catch (Exception e) { }
    handle(getIntent());
    web.loadUrl("https://appassets.androidplatform.net/assets/www/index.html?v=" + ver + "&b=" + code);
  }

  @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); setIntent(i); handle(i); }

  @Override protected void onActivityResult(int req, int res, Intent d) {
    super.onActivityResult(req, res, d);
    if (req == 7 && chooser != null) { chooser.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, d)); chooser = null; }
  }

  @Override public void onBackPressed() {
    web.evaluateJavascript("window.fvBack?fvBack():false", r -> { if (!"true".equals(r)) finish(); });
  }

  @Override protected void onDestroy() { if (web != null) web.destroy(); super.onDestroy(); }

  private void flush() { if (loaded && pendingJs != null) { web.evaluateJavascript(pendingJs, null); pendingJs = null; } }

  private void handle(Intent i) {
    if (i == null) return;
    String a = i.getAction(); Uri u = null; String text = null;
    if (Intent.ACTION_VIEW.equals(a)) u = i.getData();
    else if (Intent.ACTION_SEND.equals(a)) { u = i.getParcelableExtra(Intent.EXTRA_STREAM); text = i.getStringExtra(Intent.EXTRA_TEXT); }
    else return;
    try {
      JSONObject o = new JSONObject();
      if (u != null) { cur = u; o.put("name", name(u)); }
      else if (text != null) o.put("text", text);
      else return;
      pendingJs = "window.fvShared&&fvShared(" + o + ")";
      flush();
    } catch (Exception e) { }
  }

  private String name(Uri u) {
    try (Cursor c = getContentResolver().query(u, null, null, null, null)) {
      if (c != null && c.moveToFirst()) { int k = c.getColumnIndex(OpenableColumns.DISPLAY_NAME); if (k >= 0) return c.getString(k); }
    } catch (Exception e) { }
    String p = u.getLastPathSegment();
    return p == null ? "file" : p.substring(p.lastIndexOf('/') + 1);
  }
}
