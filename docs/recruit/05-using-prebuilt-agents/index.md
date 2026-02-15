---
prev:
  text: 'Creating a Solution for Your Agent'
  link: '/recruit/04-creating-a-solution'
next:
  text: 'Create a custom agent using natural language with Copilot'
  link: '/recruit/06-create-agent-from-conversation'
---

# 🧰 ミッション 05: 事前構築済みエージェントの使用

## 🕵️‍♂️ コードネーム: `OPERATION SAFE TRAVELS`

> **⏱️ 作業時間の目安:** `約30分`

🎥 **ウォークスルー動画を見る**

[![事前構築済みエージェント動画サムネイル](./images/video-thumbnail.jpg)](https://www.youtube.com/watch?v=NmXsx8WjWuM "YouTubeでウォークスルーを見る")

## 🎯 ミッション概要

Copilot Studio Agent Academyの次のミッションへようこそ。これから**事前構築済みエージェント**の世界を探索します。これは、デプロイメントを加速し、価値実現までの時間を短縮するためにMicrosoftが作成した、インテリジェントで目的主導型のエージェントです。

ゼロから構築するのではなく、事前構築済みエージェント(**エージェントテンプレート**とも呼ばれます)を使用することで、カスタマイズして数分でデプロイできる、すぐに使えるシナリオを提供します。

このミッションでは、**Safe Travels**エージェントをデプロイします。このエージェントは、ユーザーが出張の準備をし、会社のポリシーを理解し、計画を効率化するのを支援します。

## 🧭 目標

このミッションの目標は以下の通りです:

1. 事前構築済みエージェントとは何か、なぜ重要なのかを理解する
1. **Safe Travels**エージェントテンプレートをデプロイする
1. エージェントの応答とコンテンツをカスタマイズする
1. エージェントをテストして公開する

## 🧠 事前構築済みエージェントとは

事前構築済みエージェントは、Microsoftが作成したターンキーAIエージェントで、以下の特徴があります:

- 一般的なビジネスニーズ(旅行、人事、ITサポートなど)に対応
- 完全に機能するトピック、トリガーフレーズ、指示、サンプルナレッジを含む
- 独自のデータで編集、拡張、グラウンディングが可能

これらのエージェントは、すぐに開始したり、エージェントの構造を学ぶのに最適です。

## 🧪 ラボ 05: 事前構築済みエージェントですぐに開始する

ここでは、事前構築済みエージェントを選択してカスタマイズする方法を学びます。

前述の例を続けて、専用のCopilot Studio環境でソリューションを作成し、ITヘルプデスクエージェントを構築します。

それでは始めましょう!

### 5.1 Copilot Studioを起動する

1. [https://copilotstudio.microsoft.com](https://copilotstudio.microsoft.com)に移動します

1. Microsoft 365の職場または学校アカウントでサインインします

> [!WARNING]
> Copilot Studioが有効になっているテナントにいる必要があります。Copilot Studioが表示されない場合は、[ミッション 00](../00-course-setup/index.md)に戻ってセットアップを完了してください。

### 5.2 Safe Travelsエージェントテンプレートを選択する

1. Copilot Studioのホームページから、**+ 作成**をクリックします
    ![エージェントを作成する](./images/create.png)

1. **エージェントテンプレートから始める**セクションまでスクロールダウンします

1. **Safe Travels**を見つけて選択します

    ![Safe Travelsテンプレートを選択する](./images/choose_template.png)

1. テンプレートには、説明、指示、ナレッジがあらかじめ読み込まれていることに注意してください。

    ![テンプレートを確認する](./images/template-setup.png)

1. **作成**をクリックします

    ![エージェントを作成する](./images/create-agent-setup.png)

これにより、Safe Travels構成に基づいて環境に新しいエージェントが作成されます。

### 5.3 エージェントをカスタマイズする

エージェントが作成されたので、組織に合わせてカスタマイズしましょう:

1. **生成AIを有効化**を選択して、テンプレートで提供される指示を使用できるように生成AI機能をオンにします。

    ![生成回答を有効にする](./images/gen-answers.png)

1. 次に、ヨーロッパ旅行に関する質問に答えられるように、追加のナレッジソースをエージェントに装備します。これを行うには、**ナレッジ**セクションまでスクロールダウンし、**ナレッジを追加**を選択します

    ![ナレッジを追加する](./images/knowledge.png)

1. **パブリックWebサイト**を選択します

    ![パブリックWebサイトを追加する](./images/public-website.png)

1. テキスト入力に**<https://european-union.europa.eu/>**を貼り付けて、**追加**を選択します

    ![Webサイトを追加する](./images/paste-add.png)

1. **エージェントに追加**を選択します

    ![エージェントに追加する](./images/add-to-agent.png)

### 5.4 テストと公開

1. 右上の**テスト**をクリックしてテストウィンドウを起動します

1. 次のようなフレーズを試してみてください:

    - `"Do I need a visa to travel from the US to Amsterdam?"`
    - `"How long does it take to get a US Passport?"`
    - `"Where is the closest US embassy in Valencia, Spain?"`

1. エージェントが正確で役立つ情報で応答することを確認し、アクティビティマップを確認して情報がどこから取得されたかを確認します。

    ![エージェントに追加する](./images/response-passport.png)

1. 準備ができたら、**公開**をクリックします

    ![エージェントに追加する](./images/publish-1.png)

1. ダイアログボックスで再度**公開**を選択します
    ![エージェントに追加する](./images/publish-2.png)

1. オプションで、組み込みの**チャネル**機能を使用してエージェントをMicrosoft Teamsに追加します。

> [!NOTE] 🧳 ボーナス目標
> SharePointサイトまたはFAQファイルでSafe Travelsエージェントをグラウンディングして、会社の出張ポリシーにより関連性を持たせてみてください。

## ✅ ミッション完了

以下を正常に完了しました:

- Microsoftの事前構築済みエージェントをデプロイしました
- エージェントをカスタマイズしました
- **Safe Travels**エージェントテンプレートの独自バージョンをテストして公開しました

⏭️ [**ゼロからカスタムエージェントを作成する**レッスンに進む](../06-create-agent-from-conversation/index.md)。

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/recruit/05-using-prebuilt-agents" alt="Analytics" />
