// 直接双击（file://）打开 viewer_render.html 时，浏览器会拦掉 ES module 加载：
//   Access to script at 'file:///.../vendor/three.module.js' from origin 'null'
//   has been blocked by CORS policy
// 结果是 THREE 拿不到、渲染逻辑不启动、画布全黑。这里给明确提示，别让人对着黑屏猜。
//
// 注意：单文件版（viewer_render.standalone.html）没有跨文件请求，file:// 下能正常跑，
// 所以 build_standalone.py 打包时会把本文件的 <script> 标签剔除，避免误弹。
(function () {
  if (location.protocol !== 'file:') return;

  function show() {
    var d = document.createElement('div');
    d.style.cssText =
      'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;' +
      'justify-content:center;background:rgba(8,9,16,.94);padding:24px;' +
      'font-family:"PingFang SC","Microsoft YaHei",sans-serif';
    d.innerHTML =
      '<div style="max-width:680px;background:#151726;border:1px solid rgba(255,255,255,.12);' +
      'border-radius:16px;padding:26px 32px;color:#e8e8f2;box-shadow:0 20px 60px rgba(0,0,0,.5)">' +
      '<h2 style="font-size:19px;margin-bottom:14px;color:#ff8f5e">这个页面不能用 file:// 直接打开</h2>' +
      '<p style="font-size:13px;line-height:1.95;color:#b9b9d0">' +
      '浏览器禁止 file:// 协议加载 ES module，Three.js 加载不到，渲染就不会启动。控制台报的是：<br>' +
      '<code style="display:inline-block;margin-top:6px;padding:6px 10px;background:#0c0d18;' +
      'border-radius:6px;color:#9fe3d3;font-size:12px">blocked by CORS policy / origin \'null\'</code></p>' +
      '<p style="font-size:13px;line-height:1.95;color:#fff;margin-top:16px;font-weight:700">三种解决办法：</p>' +
      '<ol style="font-size:13px;line-height:2.1;color:#b9b9d0;margin:8px 0 0 22px">' +
      '<li>直接打开 <b style="color:#69d8c6">viewer_render.standalone.html</b>（单文件版，双击就能看）</li>' +
      '<li>双击 <b style="color:#69d8c6">启动本地预览.bat</b>（起本地服务并自动打开浏览器）</li>' +
      '<li>手工起服务：在本目录执行 <code style="color:#69d8c6">python -m http.server 8777</code>，' +
      '再访问 <code style="color:#69d8c6">http://127.0.0.1:8777/viewer_render.html</code></li>' +
      '</ol></div>';
    document.body.appendChild(d);
  }

  if (document.body) show();
  else addEventListener('DOMContentLoaded', show);
})();
