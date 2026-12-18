// © 2026 Roy Brenes Navarro · Creador de ORIÓN Radio
package cr.roybrenes.orionradio;
import android.app.Activity;
import android.Manifest;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import android.widget.*;
import android.view.*;
public class Main extends Activity {
 static final String HOST="radio.invalid";
 WebView web;
 boolean safe(Uri u){return "https".equals(u.getScheme())&&HOST.equalsIgnoreCase(u.getHost())&&u.getUserInfo()==null&&(u.getPort()==-1||u.getPort()==443);}
 @Override public void onCreate(Bundle saved){
  super.onCreate(saved);
  LinearLayout layout=new LinearLayout(this);layout.setOrientation(LinearLayout.VERTICAL);
  layout.setOnApplyWindowInsetsListener((v,i)->{v.setPadding(0,i.getSystemWindowInsetTop(),0,i.getSystemWindowInsetBottom());return i;});
  Button open=new Button(this);open.setText("Abrir invitación");
  open.setOnClickListener(v->{
   EditText input=new EditText(this);input.setHint("Pegá el enlace privado");
   new android.app.AlertDialog.Builder(this).setTitle("ORIÓN Radio").setView(input).setNegativeButton("Cancelar",null).setPositiveButton("Entrar",(d,k)->{
    Uri u=Uri.parse(input.getText().toString().trim());
    if(safe(u)&&"/".equals(u.getPath())&&u.getFragment()!=null)web.loadUrl("https://"+HOST+"/?entrada=1#"+u.getEncodedFragment());
    else Toast.makeText(this,"Enlace inválido",Toast.LENGTH_LONG).show();
   }).show();
  });layout.addView(open);
  web=new WebView(this);layout.addView(web,new LinearLayout.LayoutParams(-1,0,1));setContentView(layout);
  web.getSettings().setJavaScriptEnabled(true);web.getSettings().setDomStorageEnabled(true);
  web.getSettings().setAllowFileAccess(false);web.getSettings().setAllowContentAccess(false);
  web.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest r){return !safe(r.getUrl());}
  });
  web.setWebChromeClient(new WebChromeClient(){
   @Override public void onPermissionRequest(PermissionRequest r){
    if(!safe(r.getOrigin())||r.getResources().length!=1||!PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r.getResources()[0])){r.deny();return;}
    if(checkSelfPermission(Manifest.permission.RECORD_AUDIO)==PackageManager.PERMISSION_GRANTED)r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
    else{r.deny();requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO},1);}
   }
  });
  web.loadUrl("https://"+HOST+"/");
 }
 @Override public void onResume(){super.onResume();web.onResume();web.setKeepScreenOn(true);}
 @Override public void onPause(){web.evaluateJavascript("window.orionPause?.()",null);web.setKeepScreenOn(false);web.onPause();super.onPause();}
 @Override public void onDestroy(){web.destroy();super.onDestroy();}
}
