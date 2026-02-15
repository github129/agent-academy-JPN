---
prev:
  text: 'Document Generation'
  link: '/operative/09-document-generation'
next:
  text: 'Collecting Feedback from Users'
  link: '/operative/11-obtain-user-feedback'
---

# ミッション 10: MCPサーバーとの統合

## 🕵️‍♂️ コードネーム: `OPERATION MCP RENDEZVOUS`

> **⏱️ 作戦時間:** `約45分`

## 🎯 ミッション概要

ようこそ、オペレーター。これまでのミッションで、プロンプトの力を学んできました。マルチモーダルドキュメント分析、Dataverseデータでのプロンプトのグラウンディング、ドキュメント生成について学びました。今度は、別の高度な機能を解き明かします：**Model Context Protocol（MCP）サーバー統合**です。

あなたのミッションは、**Operation MCP Rendezvous**です。このオペレーションでは、エージェントを外部MCPサーバーに接続して機能を拡張し、面接準備ミーティングを手配できるようにします。

## 🔎 目標

このミッションでは、以下のことを学びます：

1. Model Context Protocol（MCP）標準を理解し、使用する方法
1. Agent 365を使用してMCPサーバーをCopilot Studioエージェントと統合する方法
1. Copilot StudioエージェントをMCPサーバーに接続する方法
1. エージェント内でMCPサーバー機能を活用する方法

## 🔌 MCPとは？

**Model Context Protocol（MCP）**は、AIアシスタントが外部データソースやツールに安全に接続できるようにするオープン標準です。MCPを**AIインテグレーションのUSB-C**と考えてください - USB-Cがさまざまなデバイスや周辺機器に汎用コネクタを提供するように、MCPはAIシステムがさまざまなサービス、データベース、アプリケーションに接続する標準化された方法を提供します。

USB-C以前は、各デバイスに独自の専用コネクタがありました（さまざまな充電ケーブルを覚えていますか？）。同様に、MCP以前は、AIエージェントを外部システムに接続するには、各サービスごとにカスタム統合が必要でした。MCPは、ユニバーサルな「プラグアンドプレイ」プロトコルを提供することでこれを解決します。

### ✨ MCPの主なメリット

- **ユニバーサル接続性**: 1つの標準プロトコルがさまざまなAIプラットフォームとデータソース全体で機能
- **安全なアクセス**: 組み込みの認証と許可制御がデータを保護
- **拡張性**: コアロジックを書き換えることなく、エージェントに新しい機能を簡単に追加
- **相互運用性**: MCPサーバーは複数のAIアシスタントとアプリケーションで動作可能

このミッションでは、MCPを使用してCopilot Studioエージェントを外部サービスに接続し、組み込み機能を超えてエージェントができることを劇的に拡張します。

## 🛠️ Agent 365はどこで役立つのか？

**Agent 365**は、エンタープライズ規模でAIエージェントを管理および拡張するためのMicrosoftの包括的なプラットフォームです。各AIエージェントに**Microsoft Entra Agent ID**を提供してID、ライフサイクル、アクセス管理を行い、MCPサーバーを通じてエージェントをビジネスシステムに安全に接続するインフラストラクチャを提供します。

Agent 365を、AIエージェントの**エンタープライズコントロールプレーン**と考えてください - セキュリティ、ガバナンス、可観測性を処理しながら、標準化されたMCPツーリングサーバーを通じてエージェントがMicrosoft 365やビジネスアプリケーションと対話できるようにします。

### 👥 Agent 365が異なる役割にどのように対応するか

Agent 365は、エージェントエコシステムに関わるすべての人のニーズに対応します：

- **IT管理者**: Microsoft 365管理センターを通じてエージェントアクティビティの監視、ポリシーの適用、脅威の管理
- **セキュリティチーム**: Microsoft PurviewとDefenderの統合により、ID、認証、コンプライアンスのためのエンタープライズグレードのコントロールを適用
- **開発者**: Copilot StudioまたはAzure AI Foundryで統一されたSDK、事前構築されたMCPサーバー、フレームワークを使用してエージェントを構築および拡張
- **ビジネス意思決定者**: エージェントを安全にデプロイし、生産性とビジネス成果への影響を測定
- **インフォメーションワーカー**: エージェントとシームレスに協力して生産性を増幅

### 🔧 MCP統合のためのAgent 365ツーリングサーバー

Agent 365は、エージェントにビジネスシステムへの安全でガバナンスされたアクセスを提供する**エンタープライズグレードのMCPサーバー**を提供します：

**Microsoft 365とビジネスアプリケーション向けの事前構築されたMCPサーバー**：

- **Outlook Calendar**: カレンダーイベントの作成、更新、管理
- **Outlook Mail**: メールの送信、読み取り、検索
- **Teams**: チャットの作成、メッセージの投稿、チャンネルの管理
- **SharePoint & OneDrive**: ファイルのアップロード、リストの管理、ドキュメントの検索
- **Word**: ドキュメントの作成と編集、コメントの追加
- **Dataverse & Dynamics 365**: ビジネスデータに対するCRUD操作の実行
- **User Profile**: ユーザー情報、マネージャー、直属の部下へのアクセス
- **Copilot Search**: Microsoft 365 Copilotとチャットし、ファイルで応答をグラウンディング

**エンタープライズセキュリティとガバナンス**：

- **集中管理**: Microsoft 365管理センターを通じてすべてのMCPサーバーを管理 - 組織全体でサーバーを許可またはブロック
- **スコープ化された権限**: エージェントは、Microsoft Entraスコープに基づいて必要なリソースにのみアクセス
- **完全な可観測性**: Microsoft Defender Advanced Huntingを使用してすべてのツール呼び出しを監視および監査
- **ポリシーの適用**: DLP、MIP、レート制限、ランタイムでのセキュリティスキャンを適用
- **脅威保護**: Microsoft Defenderの統合により、エージェントを標的とする攻撃を検出して修復

**カスタムMCPサーバーの作成**：

- **MCP管理サーバー**を使用してシナリオ固有のサーバーを構築 - カスタムMCPサーバーを作成するためのAPIファーストツール
- **1,500以上のPower Platformコネクタ**（ServiceNow、JIRAなど）に接続
- **Microsoft Graph API**、**REST API**、**DataverseカスタムAPI**を統合
- 組織向けにカスタムサーバーを公開および認定
- ISVが認定されたサーバーを構築して公開できるようにする

**開発者エクスペリエンス**：

- **Copilot Studio**（ローコード）と**Azure AI Foundry**（プロコード）の両方で利用可能
- シームレスな統合のために**Agent 365 SDK**に組み込み
- カスタムMCPサーバーの作成とテストのための**Visual Studio Code**統合
- すべてのツーリングサーバーで一貫した標準化されたインターフェース

### 💡 エージェントにとってこれが重要な理由

Agent 365は、MCPをオープン標準からエンタープライズ対応プラットフォームに変換します。エージェントは以下を取得します：

- **決定論的で監査可能なアクション** - すべてのツール呼び出しが追跡されガバナンスされる
- **本番環境グレードの信頼性** - すべてのMCPサーバーは、精度、レイテンシ、信頼性について厳格なテストを受ける
- **デフォルトでのセキュリティ** - エンタープライズコントロールが組み込まれており、後付けではない
- **迅速な開発** - 一般的なシナリオ用の事前構築されたサーバー、専門的なニーズのための簡単なカスタマイズ
- **統合管理** - 構築場所に関係なく、すべてのエージェント用の1つのコントロールプレーン

### 🎯 このミッションで焦点を当てること

Agent 365は、エージェント管理、ガバナンス、カスタムMCPサーバー開発のための包括的なプラットフォームを提供していますが、**このミッションでは、Copilot Studioで事前構築されたMCPサーバーを使用することに特に焦点を当てています**。

カスタム統合を構築することなく、すぐに使えるツーリングサーバー（Outlook CalendarやTeamsなど）にエージェントを接続し、Microsoft 365アプリケーションで実際のアクションを有効にする方法を学びます。これは、独自のツールを構築する前に、すでにツールボックスにあるツールの使い方を学ぶことと考えてください。

## 🧪 Lab 10: 面接準備ミーティングを手配するためのMCPサーバーの追加

> [!IMPORTANT]
> このラボでは、Microsoft Agent 365への早期アクセスを得るために[Frontierプレビュープログラム](https://adoption.microsoft.com/copilot/frontier-program/)に参加している必要があります。Frontierは、Microsoftの最新のAIイノベーションに直接接続します。Frontierプレビューは、お客様の契約の既存のプレビュー条件の対象となります。これらの機能はまだ開発中であるため、その可用性と機能は時間とともに変更される可能性があります。
>
> Frontierプログラムへのアクセスを取得できない場合は、このラボをスキップしてかまいません - それでもOperativeバッジを取得できます。

### Interview AgentにMCPサーバーを追加する

> [!WARNING]
> このラボでは、*Microsoft 365 User Profile MCPサーバー*と*Microsoft Outlook Calendar MCP*の2つのMCPサーバーを追加する方法を学びます。ラボが機能するには、テナントで事前に以下を構成する必要があります：
>
> - ユーザーのマネージャーがM365管理センターで構成されている
> - 今後24時間以内にカレンダーに予定がある - これは、「Get my meetings for today」と尋ねてMCPサーバーをテストするためです
> - 面接準備ミーティングに招待できるように、テナントに追加のユーザーが作成されている（[M365でユーザーを作成する方法](#-戦術リソース)）
> - その追加ユーザーのメールボックスがプロビジョニングされており、勤務日/時間を設定することをお勧めします

エージェントにMCPサーバーを追加するには、MCPサーバーごとに1つのツールを追加するだけです。これは、すべてのコネクタアクションごとにツールを追加する必要があるコネクタツールとは異なります。複数のアクションを処理する単一のツールを追加できるこの機能は、MCPサーバーの操作をはるかに簡単にするものの1つです。

#### Microsoft 365 User Profile MCPサーバーの追加

1. [Copilot Studio](https://copilotstudio.microsoft.com)を開き、以前に作成したInterview Agentを**開きます**
1. トップナビゲーションで**Tools**を選択します

    ![Tools navigation](./assets/tools.png)

1. **Add a tool**を選択してMCPサーバーの追加を開始します

    ![Add a tool](./assets/add-a-tool.png)

1. フィルターで**Model Context Protocol**を選択して、ツールをMCPサーバーのみにフィルタリングします

    ![Filter the tools to only MCP Servers](./assets/filter-mcp.png)

1. ツールリストから**Microsoft 365 User Profile MCP server**を選択します

    ![Select the User Profile MCP Server from the tools list](./assets/select-user-profile-mcp.png)

1. 接続ドロップダウンから**Create new connection**を選択します

    ![Creation dropdown - create a connection](./assets/create-new-connection.png)

1. **Create**を選択して接続作成プロセスを開始します

    ![Create connection process start](./assets/create-connection-create.png)

1. アカウント選択ポップアップで**your account**を選択して接続を作成します

1. アカウントを選択すると、次の画面が表示されます。**Add and configure**を選択して、Microsoft 365 User Profile MCPサーバーをInterview Agentに追加します

    ![Add and configure User Profile MCP server](./assets/add-and-configure.png)

1. ツール概要ページを下にスクロールすると、MCPサーバーの一部であるMCPツールを見つけることができます：

    ![Tools overview](./assets/user-profile-mcp-tools.png)

1. 次に、**Test**を選択して新しく追加されたツールをテストします
1. テストペインでエージェントに次のプロンプトを送信します：

    ```text
    Who is my manager?
    ```

1. **Allow**を選択して、MCPサーバーがデータを使用することに同意します。この同意カードは、エージェントとこのMCPサーバーの組み合わせに対して一度だけ表示されます。このエージェントで許可した後は、再度プロンプトされません（同じコネクタを使用する別のMCPサーバーを追加しない限り）。

    ![Consent card](./assets/user-profile-manager-test-allow.png)

    次に、エージェントからの応答が表示されます。すべてがうまくいけば、次のようなものが表示されます：

    ![Who is my manager test](./assets/user-profile-manager-test.png)

    *Test your agent*ペインの左側を見ると、エージェントがMCPサーバーを初期化し、*getMyManager* MCPツールをトリガーしたことがわかります。エージェントがMCPツールに送信および受信した内容の詳細も確認できます。

    ![Debug MCP tool](./assets/user-profile-manager-test-debug.png)

ラボの最初の部分が完了しました。テナント上のユーザーについて質問できるようになりました。これにより、次のような質問ができます：

    - Who is my manager?
    - Who are my direct reports?
    - What is the job role of Daniel Laskewitz?
    - その他多数...

他のツールも試してみることができます。準備ができたら、他のMCPサーバーも追加しましょう。

#### Microsoft Outlook Calendar MCPサーバーの追加

前のセクションでは、User Profile MCPサーバーを追加しました。これにより、テナント上のユーザーの詳細を操作できるようになります。これは、たとえばミーティングを計画する場合に非常に役立ちます。なぜなら、エージェントのユーザーは通常、ミーティングを計画したいときにメール/ユーザープリンシパル名を含むプロンプトを送信しないからです。代わりに、次のようなプロンプトを送信します：

```text
meeting with Daniel Laskewitz tomorrow
```

このような機能を追加するには、別のMCPサーバーであるMicrosoft Outlook Calendar MCPサーバーを追加する必要があります。お付き合いください：次の手順は前のセクションと非常に似ています。

1. トップナビゲーションで**Tools**を選択します
1. **Add a tool**を選択します
1. **Model Context Protocol**を選択してツールをフィルタリングします
1. 下にスクロールして**Microsoft Outlook Calendar MCP Server**を選択します

    ![Add Microsoft Outlook Calendar MCP Server](./assets/select-outlook-calendar-mcp.png)

1. **Add and configure**を選択します

    次に、下にスクロールして、Microsoft Outlook Calendar MCPサーバーのツールを確認できます：

    ![Microsoft Outlook Calendar MCP Server tools](./assets/outlook-calendar-mcp-tools.png)

    このMCPサーバーをテストしましょう。

1. 次のプロンプトを入力します：

    ```text
    Get my meetings for today
    ```

1. 別のMCPサーバーを追加したので、エージェントは再び同意カードで応答します。**Allow**を選択して、MCPサーバーがデータを使用することに同意します

    ![Consent card](./assets/outlook-calendar-test-allow.png)

1. 今日のカレンダーにあるミーティングの応答が表示されます：

    ![Get my meetings for today response](./assets/outlook-calendar-test-output.png)

### 面接準備ミーティングの計画

これで、両方のMCPサーバーが機能することがわかりました。しかし、面接準備ミーティングを計画したいと考えています。それでは、それも機能するか見てみましょう！

1. **New test session**を選択して新しいテストセッションを開始します

    ![New test session](./assets/new-test-session.png)

1. 次のプロンプトを入力します：

    ```text
    Can you find 3 meeting times for a 30 minute meeting with Jane Doe for an interview prep-meeting?
    ```

    これにより*findMeetingTimes* MCPツールがトリガーされ、エージェントのユーザーとJane Doeの両方のカレンダーを見て、彼らの空き状況に基づいて機能する時間を把握します。その後、3つのミーティングオプションで応答します：

    ![Find meeting times output](./assets/outlook-calendar-meeting-test-output.png)

    また、テストペインでどのツールが呼び出されたかを把握できます：

    ![Debug](./assets/outlook-calendar-test-debug.png)

    実際のミーティングを計画するには、まだエージェントに応答する必要があります。

1. 次のプロンプトを入力します（エージェントから取得した提案されたミーティングスロットの1つに時間を置き換えてください）：

    ```text
    Please schedule the one on 10:30 AM UTC
    ```

    これにより*createEvent* MCPツールがトリガーされ、ミーティングがスケジュールされます。

    ![Schedule meeting](./assets/outlook-calendar-meeting-create-event.png)

    Jane Doeのメールボックスに次のミーティングリクエストが表示されます：

    ![Meeting Request](./assets/outlook-calendar-meeting-schedule-meeting-request.png)

このラボは完了です。MCPサーバーがエージェントでどのように役立つかについての良い概要が得られたことを願っています！

## 🎉 ミッション完了

お疲れ様でした、オペレーター！**Operation MCP Rendezvous**は完了しました。Copilot Studioエージェントと外部MCPサーバーを正常に統合し、エージェントの機能を拡張するための強力な新機能を解き放ちました！

🚀 **次は：** 次のミッションでは、エージェントのパフォーマンスを継続的に改善するためのユーザーフィードバックの収集と分析方法を学びます。

⏩ [ミッション 11](../11-obtain-user-feedback/index.md)に移動: ユーザーからのフィードバックの収集

## 📚 戦術リソース

📖 [Microsoft Copilot Studio ❤️ MCP Lab](https://aka.ms/mcsmcp/lab)

📖 [Model Context Protocol - はじめに](https://modelcontextprotocol.io/docs/getting-started/intro)

📖 [Copilot StudioでMCPを使用してエージェントを拡張する](https://learn.microsoft.com/microsoft-copilot-studio/agent-extend-action-mcp?WT.mc_id=power-215684-dlaskewitz)

📖 [Microsoft Agent 365 概要](https://learn.microsoft.com/microsoft-agent-365/overview?WT.mc_id=power-215684-dlaskewitz)

📖 [Microsoft Agent 365 ツーリングサーバー概要](https://learn.microsoft.com/microsoft-agent-365/tooling-servers-overview?WT.mc_id=power-215684-dlaskewitz)

📖 [Microsoft 365 User Profile MCP Server](https://learn.microsoft.com/microsoft-agent-365/mcp-server-reference/me?WT.mc_id=power-215684-dlaskewitz)

📖 [Microsoft Outlook Calendar MCP Server](https://learn.microsoft.com/microsoft-agent-365/mcp-server-reference/calendar?WT.mc_id=power-215684-dlaskewitz)

📖 [ユーザーの追加とライセンスの割り当て](https://learn.microsoft.com/microsoft-365/admin/add-users/add-users?view=o365-worldwide&WT.mc_id=power-215684-dlaskewitz)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/operative/10-mcp" alt="Analytics" />
