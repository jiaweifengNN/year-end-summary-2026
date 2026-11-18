#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""起一个本地预览服务并自动打开浏览器。

为什么需要：
    viewer_render.html 用 ES module + importmap 加载 ./vendor/three.module.js，
    浏览器禁止 file:// 下的模块加载（origin 为 null），双击打开会全黑。
    走 http:// 就一切正常。

用法：
    python serve.py          # 默认 8777 端口
    python serve.py 9000     # 指定端口
"""
import http.server
import os
import socketserver
import sys
import threading
import webbrowser

HERE = os.path.dirname(os.path.abspath(__file__))
PAGE = "viewer_render.html"


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8777
    os.chdir(HERE)

    handler = http.server.SimpleHTTPRequestHandler
    socketserver.TCPServer.allow_reuse_address = True
    try:
        httpd = socketserver.TCPServer(("127.0.0.1", port), handler)
    except OSError:
        print("端口 %d 已被占用，换一个：python serve.py 8778" % port)
        return 1

    url = "http://127.0.0.1:%d/%s" % (port, PAGE)
    print("预览地址： " + url)
    print("按 Ctrl+C 停止服务")
    threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n已停止")
    finally:
        httpd.server_close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
