(function () {
  'use strict';

  var LESSONS = [
    { id: 'home', short: '首頁地圖', title: '從無到有全景地圖', path: 'index.html' },
    { id: '01', short: '01 叢集與Pod', title: '第 1 課：叢集基礎與第一個 Pod', path: '01-cluster-and-pod/index.html' },
    { id: '02', short: '02 設定與Probe', title: '第 2 課：ConfigMap、Secret 與三大 Probe', path: '02-config-and-probes/index.html' },
    { id: '03', short: '03 Deployment', title: '第 3 課：Deployment 更新策略（雙視角）', path: '03-deployment/index.html' },
    { id: '04', short: '04 Service', title: '第 4 課：Service 導流與 EndpointSlice', path: '04-service-networking/index.html' },
    { id: '05', short: '05 Gateway API', title: '第 5 課：Gateway API 路由與金絲雀分流', path: '05-gateway-api/index.html' },
    { id: '06', short: '06 HPA與自癒', title: '第 6 課：HPA 自動擴縮與故障重啟自癒', path: '06-hpa-and-self-healing/index.html' },
    { id: '07', short: '07 實戰總演練', title: '第 7 課：從 0 到上線完整佈署沙盒', path: '07-end-to-end-deploy/index.html' }
  ];

  var THEME_KEY = 'k8s-guide-theme';

  function resolveHref(basePath, lessonPath) {
    var prefix = (!basePath || basePath === '.') ? './' : (basePath.replace(/\/+$/, '') + '/');
    return prefix + lessonPath;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function getInitialTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {
      // ignore storage failure
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function applyTheme(theme, dispatch) {
    document.documentElement.setAttribute('data-theme', theme);
    var toggleBtn = document.getElementById('site-theme-toggle');
    if (toggleBtn) {
      toggleBtn.textContent = theme === 'dark' ? '切換淺色模式' : '切換深色模式';
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // ignore storage failure
    }
    if (dispatch) {
      window.dispatchEvent(new CustomEvent('k8s-themechange', { detail: theme }));
    }
  }

  function bindCopyButton(btnEl, getTextFn) {
    if (!btnEl) return;
    btnEl.addEventListener('click', function () {
      var text = getTextFn();
      var orig = btnEl.getAttribute('data-orig-label') || btnEl.textContent;
      btnEl.setAttribute('data-orig-label', orig);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btnEl.textContent = '已複製！';
          setTimeout(function () { btnEl.textContent = orig; }, 1600);
        });
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        btnEl.textContent = '已複製！';
        setTimeout(function () { btnEl.textContent = orig; }, 1600);
      }
    });
  }

  function init(opts) {
    var activeId = (opts && opts.activeId) || 'home';
    var basePath = (opts && opts.basePath) || '.';

    var navMount = document.getElementById('site-nav-mount');
    if (navMount) {
      var linksHtml = LESSONS.map(function (lesson) {
        var cls = 'site-nav-link' + (lesson.id === activeId ? ' active' : '');
        return '<a class="' + cls + '" href="' + resolveHref(basePath, lesson.path) + '">' + escapeHtml(lesson.short) + '</a>';
      }).join('');

      navMount.innerHTML =
        '<nav class="site-nav" aria-label="課程導覽">' +
          '<div class="site-nav-inner">' +
            '<div class="site-nav-links">' + linksHtml + '</div>' +
            '<button id="site-theme-toggle" type="button" class="btn" style="flex-shrink: 0;">切換深色模式</button>' +
          '</div>' +
        '</nav>';
    }

    var pagerMount = document.getElementById('lesson-pager-mount');
    if (pagerMount) {
      var idx = -1;
      for (var i = 0; i < LESSONS.length; i++) {
        if (LESSONS[i].id === activeId) {
          idx = i;
          break;
        }
      }
      var prevHtml = (idx > 0)
        ? '<a class="btn" href="' + resolveHref(basePath, LESSONS[idx - 1].path) + '">← 上一課：' + escapeHtml(LESSONS[idx - 1].short) + '</a>'
        : '<span></span>';
      var homeHtml = '<a class="btn" href="' + resolveHref(basePath, LESSONS[0].path) + '">回到全景地圖</a>';
      var nextHtml = (idx >= 0 && idx < LESSONS.length - 1)
        ? '<a class="btn btn-primary" href="' + resolveHref(basePath, LESSONS[idx + 1].path) + '">下一課：' + escapeHtml(LESSONS[idx + 1].short) + ' →</a>'
        : '<span></span>';

      pagerMount.innerHTML =
        '<div class="lesson-pager">' +
          '<div>' + prevHtml + '</div>' +
          '<div>' + homeHtml + '</div>' +
          '<div>' + nextHtml + '</div>' +
        '</div>';
    }

    var initialTheme = getInitialTheme();
    applyTheme(initialTheme, false);

    var toggleBtn = document.getElementById('site-theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark', true);
      });
    }
  }

  window.K8sSite = {
    LESSONS: LESSONS,
    init: init,
    resolveHref: resolveHref,
    escapeHtml: escapeHtml,
    bindCopyButton: bindCopyButton
  };
})();
