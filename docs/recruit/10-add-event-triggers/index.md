---
prev:
  text: 'Add an agent flow to your Topic for automation'
  link: '/recruit/09-add-an-agent-flow'
next:
  text: 'Publish your agent'
  link: '/recruit/11-publish-your-agent'
---

# 🚨 ミッション 10: イベントトリガーの追加 - 自律型エージェント機能を有効にする

## 🕵️‍♂️ コードネーム: `OPERATION GHOST ROUTINE`

> **⏱️ 作戦実施時間:** `約45分`

🎥 **ウォークスルー動画を見る**

[![イベントトリガー動画サムネイル](./assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=ZgwHL8PQ1nY "YouTubeでウォークスルーを見る")

## 🎯 ミッション概要

エージェントを会話型アシスタントから自律型オペレーティブへと昇格させる時が来ました。あなたのミッションは、エージェントが呼び出されることなく行動できるようにすることです - デジタルドメイン全体からのシグナルに精度とスピードで応答します。

イベントトリガーを使用すると、エージェントにSharePoint、Teams、Outlookなどの外部システムを監視させ、シグナルを受信した瞬間にインテリジェントなアクションを実行させることができます。この作戦により、エージェントは完全に機能するフィールドアセットに変わります - 静かで、迅速で、常に監視しています。

成功とは、価値を生み出すエージェントを構築することです - 単にそれに応答するだけではありません。

## 🔎 目標

📖 このレッスンでは以下をカバーします:

- イベントトリガーとそれらが自律型エージェントの動作をどのように可能にするかの理解
- トリガーワークフローやペイロードを含む、イベントトリガーとトピックトリガーの違いの学習
- 一般的なイベントトリガーシナリオの探索
- イベント駆動型エージェントの認証、セキュリティ、公開の考慮事項の理解
- SharePointイベントに応答し、メール確認を送信する自律型ITヘルプデスクエージェントの構築

## 🤔 イベントトリガーとは？

**イベントトリガー**は、ユーザーの直接入力を必要とせずに、外部イベントに応答してエージェントが自律的に行動できるようにするメカニズムです。エージェントに特定のイベントを「監視」させ、それらのイベントが発生したときに自動的にアクションを実行させることと考えてください。

ユーザーが何かを入力して会話を開始する必要があるトピックトリガーとは異なり、イベントトリガーは接続されたシステムで発生することに基づいて起動します。例:

- SharePointまたはOneDrive for Businessで新しいファイルが作成されたとき
- Dataverseでレコードが作成されたとき
- Plannerでタスクが完了したとき
- 新しいMicrosoft Formの応答が送信されたとき
- 新しいMicrosoft Teamsメッセージが追加されたとき
- 定期的なスケジュールに基づいて（毎日のリマインダーなど）

![トリガーを追加](./assets/10_AddTriggerDialog.png)

### 自律型エージェントにおけるイベントトリガーの重要性

イベントトリガーは、エージェントを反応型アシスタントからプロアクティブな自律型ヘルパーに変えます:

1. **自律的な動作** - エージェントは人間の介入なしに24時間365日働くことができ、イベントが発生すると応答します。
    - *例:* チームに追加されたときに新しいチームメンバーを自動的に歓迎します。

1. **リアルタイムの応答性** - ユーザーが質問するのを待つのではなく、エージェントは関連するイベントに即座に応答します。
    - *例*: SharePointドキュメントが変更されたときにITチームに警告します。

1. **ワークフロー自動化** - 単一のトリガーイベントに基づいて複数のアクションを連鎖させます。
    - *例:* 新しいサポートチケットが作成されたときに、タスクを作成し、マネージャーに通知し、追跡ダッシュボードを更新します。

1. **一貫したプロセス** - 重要なステップが決して見逃されないように、キーイベントへの応答を自動化します。
    - *例:* すべての新入社員に自動的にオンボーディング資料とアクセス要求を取得します。

1. **データ駆動型アクション** - トリガーイベントからの情報を使用してスマートな決定を下し、適切なアクションを実行します。
    - *例:* トリガーペイロード内の優先度レベルに基づいて、緊急チケットをシニアスタッフにルーティングします。

## ⚙️ イベントトリガーはどのように機能しますか？

イベントトリガーは、エージェントが外部イベントに自律的に応答できるようにする3ステップのワークフローを通じて動作します:

### トリガーワークフロー

1. **イベント検出** - 接続されたシステム（SharePoint、Teams、Outlookなど）で特定のイベントが発生します
1. **トリガー起動** - イベントトリガーがこのイベントを検出し、Power Automateクラウドフローを介してエージェントにペイロードを送信します。
1. **エージェント応答** - エージェントがペイロードを受信し、定義した指示を実行します

### イベントトリガー vs トピックトリガー

これら2つのトリガータイプの違いを理解することは重要です:

| **イベントトリガー** | **トピックトリガー** |
| -------------------- | -------------------- |
| 外部システムイベントによって起動 | ユーザー入力/フレーズによって起動 |
| 自律型エージェントの動作を有効にする | 会話の応答を有効にする |
| メーカーの認証を使用 | ユーザーの認証のオプション |
| ユーザーの対話なしで実行 | ユーザーが会話を開始する必要がある |
| 例: ファイルが作成された、メールを受信した | 例: 「天気はどうですか？」 |

## 📦 トリガーペイロードの理解

イベントが発生すると、トリガーはイベントに関する情報と応答方法の指示を含む**ペイロード**をエージェントに送信します。

### デフォルト vs カスタムペイロード

すべてのトリガータイプにはデフォルトのペイロード構造が付属していますが、カスタマイズできます:

**デフォルトペイロード** - `Use content from {Body}`のような標準形式を使用

- 基本的なイベント情報を含む
- 一般的な処理指示を使用
- シンプルなシナリオに適している

**カスタムペイロード** - 特定の指示とデータフォーマットを追加

- エージェントに詳細な指示を含める
- 使用するデータとその方法を正確に指定
- 複雑なワークフローに適している

### エージェント指示 vs カスタムペイロード指示

イベントトリガーでエージェントの動作をガイドする場所が2つあります:

**エージェント指示**（グローバル）

- すべてのトリガーに適用される広範なガイダンス
- 例: 「チケットを処理するときは、常に最初に重複をチェックします」
- 一般的な動作パターンに最適

**ペイロード指示**（トリガー固有）

- 個々のトリガータイプの特定の指示
- 例: 「このSharePoint更新については、プロジェクトチャネルに要約を送信します」
- 複数のトリガーを持つ複雑なエージェントに最適

💡 **プロのヒント**: これら2つのレベル間で矛盾する指示を避けてください。予期しない動作を引き起こす可能性があります。

## 🎯 一般的なイベントトリガーシナリオ

イベントトリガーがエージェントを強化する実用的な例を以下に示します:

### ITヘルプデスクエージェント

- **トリガー**: 新しいSharePointリストアイテム（サポートチケット）
- **アクション**: 自動的に分類し、優先度を割り当て、適切なチームメンバーに通知

### 従業員オンボーディングエージェント

- **トリガー**: Dataverseに新しいユーザーが追加された
- **アクション**: ウェルカムメッセージを送信し、オンボーディングタスクを作成し、アクセスをプロビジョニング

### プロジェクト管理エージェント

- **トリガー**: Plannerでタスクが完了
- **アクション**: プロジェクトダッシュボードを更新し、関係者に通知し、ブロッカーをチェック

### ドキュメント管理エージェント

- **トリガー**: 特定のSharePointフォルダーにファイルがアップロードされた
- **アクション**: メタデータを抽出し、タグを適用し、ドキュメント所有者に通知

### ミーティングアシスタントエージェント

- **トリガー**: カレンダーイベントが作成された
- **アクション**: 会議前のリマインダーとアジェンダを送信し、リソースを予約

## ⚠️ 公開と認証の考慮事項

本番環境でエージェントがイベントトリガーを使用できるようにする前に、認証とセキュリティの影響を理解する必要があります。

### メーカー認証

イベントトリガーは、すべての認証に**エージェント作成者の資格情報**を使用します:

- エージェントはあなたの権限を使用してシステムにアクセスします
- ユーザーはあなたの資格情報を通じてデータにアクセスする可能性があります
- ユーザーがエージェントと対話している場合でも、すべてのアクションは「あなたとして」実行されます

### データ保護のベストプラクティス

イベントトリガーを持つエージェントを公開するときにセキュリティを維持するには:

1. **データアクセスを評価** - トリガーがアクセスできるシステムとデータをレビュー
1. **徹底的にテスト** - トリガーがペイロードに含める情報を理解
1. **トリガースコープを絞る** - 特定のパラメータを使用して、イベントがトリガーを起動する範囲を制限
1. **ペイロードデータをレビュー** - トリガーが機密情報を公開しないことを確認
1. **使用状況を監視** - トリガーアクティビティとリソース消費を追跡

## ⚠️ トラブルシューティングと制限事項

イベントトリガーを使用する際には、以下の重要な考慮事項に留意してください:

### クォータと課金への影響

- 各トリガー起動は、メッセージ消費にカウントされます
- 頻繁なトリガー（1分ごとの繰り返しなど）は、クォータを急速に消費する可能性があります
- スロットリングを回避するために使用状況を監視

### 技術要件

- 生成的オーケストレーションが有効になっているエージェントでのみ利用可能
- 環境でソリューション対応クラウドフロー共有が有効になっている必要があります

### データ損失防止（DLP）

- 組織のDLPポリシーが利用可能なトリガーを決定します
- 管理者はイベントトリガーを完全にブロックできます
- 期待するトリガーが利用できない場合は、管理者に連絡してください

## 🧪 ラボ 10 - 自律型エージェントの動作のためのイベントトリガーを追加する

### 🎯 ユースケース

ITヘルプデスクエージェントを強化して、新しいサポートリクエストに自動的に応答します。誰かがSharePointサポートチケットリストに新しいアイテムを作成すると、エージェントは:

1. SharePointチケットが作成されたときに自律的にトリガー
1. チケットの詳細と実行したいステップの指示を提供
1. AI生成メールを介して送信者にチケットを自動的に確認

このラボは、イベントトリガーが真に自律的なエージェントの動作を可能にする方法を示しています。

### 前提条件

このラボを開始する前に、以下があることを確認してください:

- ✅ 以前のラボを完了している（特にITヘルプデスクエージェントのラボ6-8）
- ✅ ITサポートチケットリストを持つSharePointサイトへのアクセス
- ✅ イベントトリガーが有効になっているCopilot Studio環境
- ✅ エージェントで生成的オーケストレーションが有効になっている
- ✅ SharePointおよびCopilot Studio環境での適切な権限

### 10.1 生成AIを有効にし、SharePointアイテム作成トリガーを作成する

1. **Copilot Studio**で**ITヘルプデスクエージェント**を開きます

1. まず、エージェントで**生成AI**が有効になっていることを確認します:
   - **Overview**タブに移動
   - オーケストレーションセクションで、まだ有効になっていない場合は**生成的オーケストレーション**を**オン**に切り替えます
     ![生成AIを有効にする](./assets/10_EnableGenerativeAI.png)

1. **Overview**タブに移動し、**トリガー**セクションを見つけます

1. **+ Add trigger**をクリックして、トリガーライブラリを開きます
    ![トリガーに移動](./assets/10_NavigateToTrigger.png)

1. **When an item is created**（SharePoint）を検索して選択します
    ![SharePointトリガーを選択](./assets/10_SelectSharePointTrigger.png)

1. トリガー名と接続を設定します:

   - **Trigger name:** New Support Ticket Created in SharePoint

1. 接続が設定されるのを待ち、**Next**を選択して続行します。
   ![トリガー名と接続を設定](./assets/10_ConfigureTriggerNameAndConnections.png)

1. トリガーパラメータを設定します:

   - **Site Address**: 「Contoso IT」SharePointサイトを選択

   - **List Name**: 「Tickets」リストを選択

   - **Additional instructions to the agent when it's invoked by the trigger:**

     ```text
     New Support Ticket Created in SharePoint: {Body}

     Use the 'Acknowledge SharePoint Ticket' tool to generate the email body automatically and respond.

     IMPORTANT: Do not wait for any user input. Work completely autonomously.
     ```

     ![トリガーパラメータを設定](./assets/10_ConfigureTriggerParams.png)

1. **Create trigger**を選択して、トリガーの作成を完了します。エージェントを自律的にトリガーするために、Power Automateクラウドフローが自動的に作成されます。

1. **Close**を選択します。

### 10.2 トリガーを編集する

1. **Overview**タブの**Triggers**セクション内で、**New Support Ticket Created in SharePoint**トリガーの**...**メニューを選択

1. **Edit in Power Automate**を選択
   ![Power Automateでトリガーを編集](./assets/10_EditTriggerInPowerAutomate.png)

1. **Sends a prompt to the specified copilot for processing**ノードを選択

1. **Body/message**フィールドで、Body コンテンツを削除し、**スラッシュキー**(/)を押して**Insert Expression**を選択
   ![トリガーの式を挿入](./assets/10_InsertExpressionForTrigger.png)

1. 以下の式を入力して、エージェントにチケットに関する特定の詳細を提供します:

    ```text
    concat('Submitted By Name: ', first(triggerOutputs()?['body/value'])?['Author/DisplayName'], '\nSubmitted By Email: ', first(triggerOutputs()?['body/value'])?['Author/Email'], '\nTitle: ', first(triggerOutputs()?['body/value'])?['Title'], '\nIssue Description: ', first(triggerOutputs()?['body/value'])?['Description'], '\nPriority: ', first(triggerOutputs()?['body/value'])?['Priority/Value'],'\nTicket ID : ', first(triggerOutputs()?['body/value'])?['ID'])
    ```

1. **Add**を選択
   ![トリガー出力式](./assets/10_TriggerOutputExpression.png)

1. 右上のツールバーで**Publish**を選択します。

### 10.3 メール確認用のツールを作成する

1. Copilot Studioの**エージェントに戻ります**

1. エージェントの**Tools**タブに移動

1. **+ Add a tool**をクリックして**Connector**を選択

1. **Send an email (V2)**コネクタを検索して選択
    ![Outlookコネクタを選択](./assets/10_SelectOutlookConnector.png)

1. 接続が設定されるのを待ち、**Add and configure**を選択

1. ツール設定を構成します:

   - **Name**: Acknowledge SharePoint ticket
   - **Description**: This tool sends an email acknowledgement that a ticket has been received.

1. 入力パラメータの横にある**Customize**を選択し、以下のように設定します:

    **To**:

    - **Description**: The email address of the person submitting the SharePoint Ticket
    - **Identify as**: Email

    **Body**:

    - **Description**: An acknowledgement that the Ticket was received, and we aim to respond within 3 working days.

    ![入力パラメータを設定](./assets/10_ConfigureInputParameters.png)

1. **Save**を選択

### 10.4 トリガーをテストする

1. **Help Desk Agent**内で、**Overview**タブを選択
1. **New Support Ticket Created in SharePoint**トリガーの横にある**Test Trigger**アイコンをクリックします。これにより、**Test your trigger**ウィンドウがロードされます。
1. 新しいブラウザタブを開き、**SharePoint ITサポートチケットリスト**に移動
1. **+ Add new item**をクリックして、テストチケットを作成します:
   - **Title**: "Unable to connect to VPN"
   - **Description**: "Unable to connect to corporate WIFI network after recent update"
   - **Priority**: "Normal"

1. SharePointアイテムを**保存**
    ![テストチケットを作成](./assets/10_CreateTestTicket.png)
1. **Copilot Studio**に戻り、**Test your trigger**パネルでトリガー起動を監視します。**Refresh**アイコンを使用してトリガーイベントをロードします。これには数分かかる場合があります。
    ![トリガーテストを監視](./assets/10_MonitorTriggerTest.png)
1. トリガーが表示されたら、**Start testing**を選択
1. **Test your agent**パネルの上部にある**Activity Map アイコン**を選択
1. エージェントが以下を行ったことを確認します:
   - トリガーペイロードを受信した
   - 「Acknowledge SharePoint ticket」ツールを呼び出した
     ![トリガーをテスト](./assets/10_TestTrigger.png)
1. 送信者のメール受信トレイをチェックして、確認メールが送信されたことを確認
    ![テストメールが送信されました](./assets/10_TestEmailSent.png)
1. Copilot Studioの**Activity**タブをレビューして、完全なトリガーとツール実行を確認

## ✅ ミッション完了

🎉 **おめでとうございます！** コネクタツールを使用したイベントトリガーを正常に実装し、エージェントがユーザーの介入なしにメール確認を自動的に送信し、サポートチケットを処理できるようにしました。エージェントが公開されると、あなたの代わりに自律的に動作します。

🚀 **次のステップ**: 次のレッスンでは、[エージェントを公開](../11-publish-your-agent/index.md)してMicrosoft TeamsおよびMicrosoft 365 Copilotで利用できるようにする方法を学びます！

⏭️ [**エージェントを公開**レッスンに移動](../11-publish-your-agent/index.md)

## 📚 戦術的リソース

イベントトリガーと自律型エージェントについてさらに深く掘り下げる準備はできましたか？以下のリソースをチェックしてください:

- **Microsoft Learn**: [Copilot Studioでエージェントを自律型にする](https://learn.microsoft.com/training/modules/autonomous-agents-online-workshop/?WT.mc_id=power-177340-scottdurow)
- **ドキュメント**: [イベントトリガーを追加](https://learn.microsoft.com/microsoft-copilot-studio/authoring-trigger-event?WT.mc_id=power-177340-scottdurow)
- **ベストプラクティス**: [Power Automateトリガーの紹介](https://learn.microsoft.com/power-automate/triggers-introduction?WT.mc_id=power-177340-scottdurow)
- **高度なシナリオ**: [エージェントでPower Automateフローを使用する](https://learn.microsoft.com/microsoft-copilot-studio/advanced-flow-create?WT.mc_id=power-177340-scottdurow)
- **セキュリティ**: [Copilot Studioのデータ損失防止](https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention?WT.mc_id=power-177340-scottdurow)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/recruit/10-add-event-triggers" alt="Analytics" />
