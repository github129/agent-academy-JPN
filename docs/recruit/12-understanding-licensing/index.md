---
prev:
  text: 'Publish your agent'
  link: '/recruit/11-publish-your-agent'
next:
  text: 'Securing Your Recruit Badge'
  link: '/recruit/course-completion-badges-recruit'
---

# 🚨 ミッション 12: ライセンスの理解

## 🕵️‍♂️ コードネーム: `OPERATION KNOW WHAT YOU OWE`

> **⏱️ 作戦実施時間:** `約15分 – インテルのみ、フィールドワークは不要`

## 🎯 ミッション概要

ようこそ、リクルート。エージェントを本番環境にデプロイする前に、動作するプロンプトと洗練された応答以上のものが必要です。それらのエージェントがどのように測定され、課金されるかについての明確な理解が必要です。ライセンスの驚きは、エージェントが稼働した後、使用量がスケールし、コストが予想よりも速く上昇するときに現れる傾向があります。

このミッションはその瞬間を防ぐために存在します。Copilot Studioの使用量がどのように追跡されるか、異なるデプロイメントの選択がコストにどのように影響するか、そしてエージェントを実際のユーザーに公開する前に事前計画が重要な理由を学びます。ライセンスを早期に理解することで、効果的なだけでなく、本番環境で予測可能で持続可能なエージェントを設計できます。

これをコスト管理ブリーフィングと考えてください。適切なコンテキストがあれば、情報に基づいた設計決定を行い、事前に影響を見積もり、エージェントが実際に稼働したときの不快な驚きを回避できます。

## 🔎 目標

このレッスンでは、以下を学びます:

1. Copilot Creditsの消費モデルを使用したCopilot Studioライセンスの仕組み
1. 従量課金制、容量パック、および前払いコミットメントを通じてCopilot Creditsを取得する方法
1. Microsoft 365 Copilotユーザーライセンスに含まれるもの - およびCopilot Studioクレジットがまだ必要な場所
1. 異なるエージェントシナリオ（内部、外部、自動化、統合）がクレジット消費にどのように影響するか
1. スケールでエージェントをデプロイする際に予期しないコストを回避するために、使用量を計画、見積もり、監視する方法

## 🔎 Copilot Creditsとは？

Copilot Creditsは、Copilot Studioで**使用量を測定するために使用される通貨**です。

クレジットを、電話プランの分数やタクシーのマイルのような従量制の使用量と考えてください。

- Copilot creditsは、エージェントが以下を行うたびに使用されます:
  - 情報を検索する
  - 質問に答える
  - ワークフローとアクションを実行する
- すべてのトピック呼び出し、ツール呼び出し、グラウンディング操作、カスタムスキルは、Copilot Creditsを消費します。
- より複雑な動作は、シンプルな回答よりも多くのクレジットを使用します

埋め込みテストチャットでエージェントをテストする場合を除き、エージェントが舞台裏で実際の作業を行うたびに、Copilot Creditsを使用します。

Copilot Creditsは、古い「メッセージ」の概念に取って代わります。対話をカウントする代わりに、クレジットをカウントします。これは、エージェントが行った作業（アクションと高度なツールを含む）に直接マッピングされます。

## Copilot Studioライセンスの仕組み

### 1. **Copilot Studio従量課金制（PAYGO）メーター**

このオプションには以下が含まれます:

- 前払いのコミットメントなし
- 請求月に実際に消費されたCopilot Creditsに対して支払う
- Azure経由で**Copilot Creditあたり$0.01**で請求（消費されたクレジット = コスト）
- 事前に容量制限なしで**柔軟でスケーラブルな使用量**を提供
- これは、初期開発、変動する使用量、または予測不可能なエージェントワークロードに理想的です

### 2. **Copilot Studioライセンス（Copilot Credit容量パック）**

- 月額サブスクリプションで、**パックあたり25,000 Copilot Credits**を提供
- 容量パックはテナントレベルでプールされます
- 推定消費量に応じて複数のパックを購入できます
- 未使用のクレジットは**月ごとにロールオーバーされません**
- 予測可能な使用量に最適
- このオプションは、本番環境のためのより予測可能な容量を提供します

### 3. **Copilot Credit前払いプラン**

- 大量のCopilot Creditsの年間前払いオプション
- クレジットは**Copilot Credit Commit Units（CCCU）**として購入されます
- 各Copilot Credit Commit Unitは**100 Copilot Credits**に変換されます
- 未使用のクレジットは**月ごとにロールオーバーされません**
- このオプションは、スケールでのコスト上の利点と大規模なエージェントフリートの予測可能な予算編成を提供します

## 📌 Copilot Studioユーザーライセンス

容量またはクレジットが利用可能であっても、メーカーには適切なアクセスが必要です:

- **Copilot Studioテナントライセンス**（クレジット容量パックまたは従量課金制）は、テナントで**Copilot Studio**を有効にします。
- **Copilot Studioユーザーライセンス**（$0ライセンス）は、Copilot Studioでエージェントを**作成または管理**するすべての人に割り当てる必要があります。

この分離により、個々のメーカーがエージェントを構築できるようにしながら、容量の管理者制御が可能になります。

## 🧠 Microsoft 365 Copilotライセンスに含まれるもの

Microsoft 365 Copilot（たとえば、$30/ユーザー/月のビジネスプラン）には以下が含まれます:

- Word、Teams、Outlook、ExcelなどのアプリでのCopilotアクセス。
- ライセンスユーザーがTeamsやMicrosoft 365 Copilotなどのホストされたチャネルで**エージェントを作成および対話**する能力。

### Copilot Studioクレジットがまだ適用される場合

ユーザーがMicrosoft 365 Copilotライセンスを持っている場合でも、エージェントがより高度な作業を行う場合、**Copilot Studio容量からのCopilot Credits**が使用されます。以下を含む:

- エージェントフローの実行
- コネクタまたは外部サービスの使用
- 内部Microsoft 365エクスペリエンス外でのエージェントの公開と使用
- シンプルな応答以上のアクションを含むトピック、トリガー、またはワークフローの実行

これらの使用は、個人のCopilotユーザーサブスクリプションだけでなく、Copilot Studio容量（有料クレジット）から引き出されます。

### シンプルな経験則

- **M365での内部対話と基本的な応答** — 通常、ユーザーがサインインして組み込みチャネルを使用している場合、Microsoft 365 Copilotユーザーライセンスでカバーされます。
- **自動化、統合、外部公開** — 個々のCopilotサブスクリプションに関係なく、Copilot Studioクレジットを消費します。

## 📊 容量計画のヒント

エージェントを起動する前に:

- **消費量を見積もる** [Copilot Studioエージェント使用量推定ツール](https://aka.ms/copilotstudioestimator)を使用して、エージェントあたり月あたりに使用されるクレジットを予測します。
- **未使用のツールを無効にする** エージェントで使用していない場合は、追加コストの発生を避けるために無効にします。
- **クレジットパック + 従量課金制を組み合わせる** 容量パックが不足した場合にサービスの中断を防ぎます。
- すべてのビルダーに**Copilot Studioユーザーライセンス**を割り当てて、アクセスの問題を回避します。
- **Power Platform管理センター**（Billing > License > Copilot Studio）で消費量を監視します。

> [!TIP]
> ✅ 計画プロセスの早い段階でCopilot Studio使用量推定ツールを実行し、構築後に再度実行して、予想される使用量と実際の使用量を比較します。

## 🧠 実際のライセンスシナリオ

| シナリオ | ライセンス/クレジット |
| -------- | ------------------- |
| デフォルトの知識ソースから質問に答える内部Teamsエージェント | 基本的な対話についてはユーザーライセンスでカバー、外部アクションは引き続きクレジットを使用 |
| Power Automate/コネクタアクションを持つエージェント | Copilot Creditsを使用 |
| 自律型エージェント | Copilot Creditsを使用 |
| 外部WebまたはシステムでPublished | Copilot Creditsを使用 |
| エージェントを構築するメーカー | Copilot Studioユーザーライセンスが必要 |

## 🏁 ミッション完了

次のことを理解しました:

- Copilot Studioで**Copilot Credits**がどのように機能するか
- Microsoft 365 Copilotライセンスに含まれるものと含まれないもの
- 容量パック、従量課金制、前払いプランで計画する方法

この知識により、ソリューションをスケールするときにエージェントの使用量をコスト効率よく自信を持って管理する準備ができています。

## 📚 戦術的リソース

Copilot Studioのライセンスと課金についてさらに学ぶ

- 📄 [Copilot Studioライセンスとメッセージレート](https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing?WT.mc_id=power-170631-apdunnam)
- 📘 [Power Platformライセンスガイド（2025年7月）](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp//microsoft/bade/documents/products-and-services/en-us/bizapps/Power-Platform-Licensing-Guide-July-2025.pdf?WT.mc_id=power-170631-apdunnam)
- 📊 [メッセージ管理と容量監視](https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-messages-capacity?WT.mc_id=power-170631-apdunnam)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/recruit/12-understanding-licensing" alt="Analytics" />
