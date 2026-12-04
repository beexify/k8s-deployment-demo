# Kubernetes 從無到有佈署互動圖解（多頁視覺化學習網站）

以純原生 HTML / CSS / JavaScript 建置的多頁互動視覺化教學網站，從零認識 Kubernetes 叢集架構一路走到 Gateway API 對外曝光、HPA 自動擴縮與故障自癒。

## 線上互動網站（GitHub Pages）

- **首頁：從無到有全景互動地圖** — https://beexify.github.io/k8s-deployment-demo/
- **第 1 課：叢集架構與第一個 Pod** — https://beexify.github.io/k8s-deployment-demo/01-cluster-and-pod/
- **第 2 課：ConfigMap、Secret 與三大 Probe** — https://beexify.github.io/k8s-deployment-demo/02-config-and-probes/
- **第 3 課：Deployment 更新策略（RollingUpdate / Recreate 雙視角）** — https://beexify.github.io/k8s-deployment-demo/03-deployment/
- **第 4 課：Service 導流與 EndpointSlice** — https://beexify.github.io/k8s-deployment-demo/04-service-networking/
- **第 5 課：Gateway API 路由與金絲雀分流** — https://beexify.github.io/k8s-deployment-demo/05-gateway-api/
- **第 6 課：HPA 自動擴縮與故障重啟自癒** — https://beexify.github.io/k8s-deployment-demo/06-hpa-and-self-healing/
- **第 7 課：從 0 到上線完整佈署實戰沙盒** — https://beexify.github.io/k8s-deployment-demo/07-end-to-end-deploy/

## 目錄與檔案結構

```text
├── index.html                        # 首頁：全景互動架構圖與課程地圖
├── shared/
│   ├── theme.css                     # 共用樣式、淺色/深色主題（無外部相依）
│   └── nav.js                        # 全站導覽列與上下課切換元件
├── 01-cluster-and-pod/index.html     # 第 1 課
├── 02-config-and-probes/index.html   # 第 2 課
├── 03-deployment/index.html          # 第 3 課（整合 RollingUpdate/Recreate 與雙視角）
├── 04-service-networking/index.html  # 第 4 課
├── 05-gateway-api/index.html         # 第 5 課
├── 06-hpa-and-self-healing/index.html# 第 6 課
├── 07-end-to-end-deploy/index.html   # 第 7 課
└── manifests/                        # 各課對應的可直接 kubectl apply 範例 YAML
    ├── 01-namespace-and-pod.yaml
    ├── 02-configmap-secret.yaml
    ├── 03-deployment-rolling-update.yaml
    ├── 03-deployment-recreate.yaml
    ├── 04-services.yaml
    ├── 05-gateway-api.yaml
    └── 06-hpa.yaml
```

## 快速於叢集測試

```bash
kubectl apply -f manifests/01-namespace-and-pod.yaml
kubectl apply -f manifests/02-configmap-secret.yaml
kubectl apply -f manifests/03-deployment-rolling-update.yaml
kubectl apply -f manifests/04-services.yaml
kubectl apply -f manifests/05-gateway-api.yaml
kubectl apply -f manifests/06-hpa.yaml
```
