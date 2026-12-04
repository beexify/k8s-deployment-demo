# Kubernetes Deployment 更新機制範例與互動圖解

透過互動式動畫網頁與完整的 Kubernetes YAML 範例，說明 `Deployment` 的兩種主要更新策略：**`RollingUpdate`（滾動更新）** 與 **`Recreate`（重建更新）**。

## 線上互動動畫頁面（GitHub Pages）

👉 **[開啟互動式圖解頁面](https://beexify.github.io/k8s-deployment-demo/)**

頁面功能包含：
- 即時模擬 **RollingUpdate**、**Recreate** 與 **同步並排對比 (Side-by-Side)**
- 支援切換 **ReplicaSet 視角**（邏輯副本控制器視角）與 **Node 視角**（Worker Node 分散排程與 CPU / Memory 資源配置視角）
- 動態調整 `replicas`、`maxSurge`、`maxUnavailable` 參數，觀察 Pod 生命週期、Service 流量導向與 `503` 服務中斷差異
- 時間軸可用性圖表、原理比較表，以及與參數即時同步的 YAML 範例

## 檔案清單

- `index.html`：離線單檔版互動式動畫教學網頁（GitHub Pages 入口）
- `deployment-rolling-update.yaml`：`RollingUpdate` Deployment + Service 完整範例
- `deployment-recreate.yaml`：`Recreate` Deployment + Service 完整範例

## 快速於叢集測試

### 1. RollingUpdate（滾動更新）

```bash
kubectl apply -f deployment-rolling-update.yaml
kubectl set image deployment/demo-web-app web=nginx:1.27-alpine
kubectl rollout status deployment/demo-web-app
kubectl rollout undo deployment/demo-web-app
```

### 2. Recreate（重建更新）

```bash
kubectl apply -f deployment-recreate.yaml
kubectl set image deployment/demo-web-app-recreate web=nginx:1.27-alpine
kubectl rollout status deployment/demo-web-app-recreate
```
