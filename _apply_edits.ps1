$ErrorActionPreference = 'Stop'
$root = 'C:\taqueria_proyecto3'
$path = Join-Path $root 'index.html'

$html = [IO.File]::ReadAllText($path)
$html = $html -replace "`r`n", "`n"

$css = [IO.File]::ReadAllText((Join-Path $root '_new_style.css')) -replace "`r`n", "`n"
$css = $css.TrimEnd("`n")
$ambient = [IO.File]::ReadAllText((Join-Path $root '_ambient.html')) -replace "`r`n", "`n"
$ambient = $ambient.TrimEnd("`n")
$welcome = [IO.File]::ReadAllText((Join-Path $root '_welcome_snippet.html')) -replace "`r`n", "`n"
$welcome = $welcome.TrimEnd("`n")
$finalJs = [IO.File]::ReadAllText((Join-Path $root '_final_script.js')) -replace "`r`n", "`n"
$finalJs = $finalJs.TrimEnd("`n")

function Replace-Once([string]$html, [string]$old, [string]$new, [string]$label) {
  $first = $html.IndexOf($old, [StringComparison]::Ordinal)
  if ($first -lt 0) { throw "ANCLOR NO ENCONTRADO: $label" }
  $second = $html.IndexOf($old, $first + $old.Length, [StringComparison]::Ordinal)
  if ($second -ge 0) { throw "ANCLA AMBIGUA (aparece mas de una vez): $label" }
  return $html.Substring(0, $first) + $new + $html.Substring($first + $old.Length)
}

# 1) Bloque <style> completo (Parte B + animaciones Parte C)
$styleBlock = "  <style>`n$css`n  </style>"
$html = [regex]::Replace($html, '(?s)  <style>.*?</style>', { param($m) $styleBlock })
if ($html -notmatch [regex]::Escape('Tokens de diseño') -and $html -notmatch [regex]::Escape('PARTE B')) { throw 'FALLO reemplazo de <style>' }

# 2) Contenedor ambiental (orbes, malla, brasas)
$ambientOld = @'
  <!-- Ambient Liquid Glass Orbs (Azul y Anaranjado) -->
  <div aria-hidden="true" class="fixed inset-0 pointer-events-none overflow-hidden -z-10">
    <div class="liquid-orb-blue absolute -top-28 -left-24 w-96 h-96 rounded-full bg-blue-600/35 blur-[110px]"></div>
    <div class="liquid-orb-orange absolute top-16 -right-24 w-[28rem] h-[28rem] rounded-full bg-orange-500/30 blur-[120px]"></div>
    <div class="liquid-orb-orange absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-sky-500/25 blur-[110px]"></div>
    <div class="liquid-orb-blue absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-orange-600/25 blur-[125px]"></div>
  </div>
'@
$html = Replace-Once $html $ambientOld $ambient 'ambient container'

# 3) Header cápsula
$headerOld = '  <header class="sticky top-0 z-40 glass border-b border-white/20">'
$headerNew = '  <header class="sticky top-0 z-40 glass header-capsule">'
$html = Replace-Once $html $headerOld $headerNew 'header class'

# 4) Botón discreto en el header para reabrir la portada
$accBtnOld = @'
        <button type="button" id="btn-open-account"
'@
$accBtnNew = @'
        <button type="button" id="btn-welcome-open" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-gold hover:text-amber-300 active:scale-95 transition-all shrink-0" title="Portada de bienvenida y sesión" aria-label="Abrir portada de bienvenida">
          <i class="fa-solid fa-door-open text-xs"></i>
        </button>
        <button type="button" id="btn-open-account"
'@
$html = Replace-Once $html $accBtnOld $accBtnNew 'btn-open-account insert'

# 5) Portada (#welcome-screen) antes del script principal
$mainScriptAnchor = @'
  <script>
    /* 1. CONFIG */
'@
$html = Replace-Once $html $mainScriptAnchor ($welcome + "`n" + $mainScriptAnchor) 'main script anchor'

# 6) lockScroll(false): incluir welcome-screen en overlays verificados
$lockOld = @'
        const any = ['modal-customizer', 'slideover-cart', 'modal-checkout', 'modal-tracker', 'modal-account', 'custom-dialog']
'@
$lockNew = @'
        const any = ['modal-customizer', 'slideover-cart', 'modal-checkout', 'modal-tracker', 'modal-account', 'custom-dialog', 'welcome-screen']
'@
$html = Replace-Once $html $lockOld $lockNew 'lockScroll list'

# 7) openCheckout(): precargar nombre desde sesión de Google
$chkOld = @'
      $('del-notes').value = saved.notes || addr.notes || '';
'@
$chkNew = @'
      $('del-notes').value = saved.notes || addr.notes || '';
      const gPrefill = Storage.get('taqueria:v1:google');
      if (gPrefill && !$('del-name').value) $('del-name').value = gPrefill.name || '';
'@
$html = Replace-Once $html $chkOld $chkNew 'openCheckout prefill'

# 8) openAccountModal(): precargar nombre/correo desde sesión de Google
$accOld = @'
    function openAccountModal(defaultTab = 'register') {
      STATE.accountEditMode = false;
      populateAccountForm(STATE.customer);
'@
$accNew = @'
    function openAccountModal(defaultTab = 'register') {
      STATE.accountEditMode = false;
      populateAccountForm(STATE.customer);
      const gAcc = Storage.get('taqueria:v1:google');
      if (gAcc) {
        if (!$('acc-name').value) $('acc-name').value = gAcc.name || '';
        if (!$('acc-email').value) $('acc-email').value = gAcc.email || '';
      }
'@
$html = Replace-Once $html $accOld $accNew 'openAccountModal prefill'

# 9) syncAccountUI(): mostrar nombre/foto de Google cuando no hay STATE.customer
$syncOld = @'
      const authView = $('account-auth-view'), profView = $('account-profile-view');
'@
$syncNew = @'
      if (window.__welcomeApplyGoogleBadge) window.__welcomeApplyGoogleBadge();
      const authView = $('account-auth-view'), profView = $('account-profile-view');
'@
$html = Replace-Once $html $syncOld $syncNew 'syncAccountUI hook'

# 10) Bloque <script> nuevo al final del body
$html = [regex]::Replace($html, '</body>\s*</html>\s*$', { param($m) ($finalJs + "`n</body>`n</html>`n") })
if ($html -notmatch [regex]::Escape('BLOQUE NUEVO (Parte A + C)')) { throw 'FALLO insercion script final' }

[IO.File]::WriteAllText($path, $html, (New-Object System.Text.UTF8Encoding($false)))

# Verificaciones
$checks = [ordered]@{
  'welcome-screen present'      = $html.Contains('id="welcome-screen"')
  'welcome inline guard'        = $html.Contains("localStorage.getItem('taqueria:v1:welcome')")
  'google client id const'     = $html.Contains('const GOOGLE_CLIENT_ID = "TU_CLIENT_ID.apps.googleusercontent.com";')
  'gsi client src'              = $html.Contains('https://accounts.google.com/gsi/client')
  'google storage key'          = $html.Contains("'taqueria:v1:google'")
  'welcome in lockScroll'       = $html.Contains("'welcome-screen']")
  'syncAccountUI hook'          = $html.Contains('window.__welcomeApplyGoogleBadge')
  'openCheckout prefill'        = $html.Contains("Storage.get('taqueria:v1:google')") -and $html.Contains("if (gPrefill && !$('del-name').value)")
  'header capsule'              = $html.Contains('header-capsule')
  'mesh layer'                   = $html.Contains('mesh-layer')
  'embers count 10'              = ([regex]::Matches($html, '<span class="ember">')).Count -eq 10
  'old orb classes gone'         = -not $html.Contains('liquid-orb-blue')
  'timeline css ripple'           = $html.Contains('.step-icon.animate-pulse::after')
  'cart mutation observer'       = $html.Contains('cart-counter')
  'final script appended'        = $html.Contains('BLOQUE NUEVO (Parte A + C)')
  'single main script config'     = ([regex]::Matches($html, [regex]::Escape('/* 1. CONFIG */'))).Count -eq 1
  'submitCheckout intact'        = $html.Contains('function submitCheckout()')
  'runTrackerLoop intact'        = $html.Contains('function runTrackerLoop()')
  'broadcast channel intact'     = $html.Contains('taqueria_orders_sync')
}
$checks.GetEnumerator() | ForEach-Object { '{0,-30} => {1}' -f $_.Key, $_.Value }
$fail = @($checks.GetEnumerator() | Where-Object { -not $_.Value })
if ($fail.Count) { throw ('VERIFICACIONES FALLIDAS: ' + (($fail | ForEach-Object Key) -join ', ')) }

Remove-Item (Join-Path $root '_new_style.css'), (Join-Path $root '_ambient.html'), (Join-Path $root '_welcome_snippet.html'), (Join-Path $root '_final_script.js'), (Join-Path $root '_apply_edits.ps1') -ErrorAction SilentlyContinue
Write-Output 'EDITS OK'
