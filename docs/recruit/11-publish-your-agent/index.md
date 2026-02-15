---
prev:
  text: 'Add Event Triggers'
  link: '/recruit/10-add-event-triggers'
next:
  text: 'Understanding Licensing'
  link: '/recruit/12-understanding-licensing'
---

# 🚨 ミッション 11: エージェントを公開する

## 🕵️‍♂️ コードネーム: `OPERATION PUBLISH PUBLISH PUBLISH`

> **⏱️ 作戦実施時間:** `約30分`

🎥 **ウォークスルー動画を見る**

[![エージェント公開動画サムネイル](./assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=eVZmljhYlSI "YouTubeでウォークスルーを見る")

## 🎯 ミッション概要

一連の困難なモジュールを完了した後、エージェントメーカー、あなたは最も重要なステップの準備ができています:エージェントの公開。Microsoft TeamsおよびMicrosoft 365 Copilotのユーザーがあなたの作品を利用できるようにする時が来ました。

明確なミッション、強力なツール、主要な知識ソースへのアクセスを備えたエージェントは、サービスを提供する準備ができています。Microsoft Copilot Studioを使用して、エージェントをデプロイし、実際のユーザーが働く場所でアシストを開始できるようにします。

エージェントをアクションに投入しましょう。

## 🔎 目標

📖 このレッスンでは以下をカバーします:

1. エージェントを公開することの重要性
1. エージェントを公開したときに何が起こるか
1. チャネル（Microsoft Teams & Microsoft 365 Copilot）を追加する方法
1. Microsoft Teamsでエージェントを追加する方法
1. 組織全体でMicrosoft Teamsでエージェントを利用可能にする方法

## 🚀 エージェントを公開する

Copilot Studioでエージェントを操作するたびに、知識やツールを追加して更新する可能性があります。すべての変更の準備ができ、徹底的にテストしたら、公開する準備ができています。公開により、最新の更新がライブになります。新しいツールでエージェントを更新しても、公開ボタンを押さない場合、エンドユーザーにはまだ利用できません。

エージェントの更新をユーザーにプッシュするときは、常に公開ボタンを押すようにしてください。エージェントにチャネルが追加されている可能性があり、公開を押すと、エージェントに追加したすべてのチャネルで更新が利用可能になります。

!!! important
    ❗ Copilot Studio試用環境に最近の変更があり、エージェントの公開が禁止されています。試用環境にいる場合、このモジュールを完了してエージェントを公開することはできません。エージェントを公開するには、有料環境が必要です。エージェントの公開は、バッジを受け取るために必要ありません。

## ⚙️ チャネルを設定する

チャネルは、ユーザーがエージェントにアクセスして対話できる場所を決定します。エージェントを公開した後、複数のチャネルで利用可能にすることができます。各チャネルは、エージェントのコンテンツを異なる方法で表示する場合があります。

エージェントを以下のチャネルに追加できます:

- **Microsoft TeamsとMicrosoft 365 Copilot** - Teamsチャットや会議、およびMicrosoft 365 Copilotエクスペリエンス内でエージェントを利用可能にします（[詳細はこちら](https://learn.microsoft.com/microsoft-copilot-studio/publication-add-bot-to-microsoft-teams)）
- **デモWebサイト** - Copilot Studioが提供するデモWebサイトでエージェントをテストします（[詳細はこちら](https://learn.microsoft.com/microsoft-copilot-studio/publication-connect-bot-to-web-channels)）
- **カスタムWebサイト** - エージェントを自分のWebサイトに直接埋め込みます（[詳細はこちら](https://learn.microsoft.com/microsoft-copilot-studio/publication-connect-bot-to-web-channels)）
- **モバイルアプリ** - エージェントをカスタムモバイルアプリケーションに統合します（[詳細はこちら](https://learn.microsoft.com/microsoft-copilot-studio/publication-connect-bot-to-custom-application)）
- **SharePoint** - ドキュメントとサイトのアシストのためにSharePointサイトにエージェントを追加します（[詳細はこちら](https://learn.microsoft.com/microsoft-copilot-studio/publication-add-bot-to-sharepoint)）
- **Facebook Messenger** - Facebookのメッセージングプラットフォームを通じてユーザーと接続します（[詳細はこちら](https://learn.microsoft.com/microsoft-copilot-studio/publication-add-bot-to-facebook)）
- **Power Pages** - エージェントをPower Pages Webサイトに統合します（[詳細はこちら](https://learn.microsoft.com/microsoft-copilot-studio/publication-add-bot-to-power-pages)）
- **Azure Bot Serviceチャネル** - Slack、Telegram、Twilio SMSなどの追加チャネルにアクセスします（[詳細はこちら](https://learn.microsoft.com/microsoft-copilot-studio/publication-connect-bot-to-azure-bot-service-channels)）

チャネルを追加するには、エージェントの**Channels**タブに移動し、設定するチャネルを選択します。各チャネルには特定のセットアップ要件があり、追加の認証または設定ステップが必要な場合があります。

![エージェントのChannelsタブ](./assets/channels.png)

## 📺 チャネルエクスペリエンス

異なるチャネルには異なるユーザーエクスペリエンスがあります。複数のチャネル用にエージェントを構築する場合は、チャネルごとの違いに注意してください。エージェントが意図したとおりに機能するかどうかを確認するために、複数のチャネルでエージェントをテストすることは常に良い戦略です。

| エクスペリエンス | Webサイト | TeamsとMicrosoft 365 Copilot | Facebook | Dynamics Omnichannel for Customer Service |
| :-- | :-- | :-- | :-- | :-- |
| 顧客満足度調査 | アダプティブカード | テキストのみ | テキストのみ | テキストのみ |
| 複数選択オプション | サポート | [最大6つサポート（ヒーローカードとして）][1] | [最大13サポート][3] | [部分的にサポート][5] |
| Markdown | サポート | [部分的にサポート][2] | [部分的にサポート][4] | [部分的にサポート][6] |
| ウェルカムメッセージ | サポート | サポート | サポートなし | [チャット][7]でサポート。他のチャネルではサポートなし。 |
| Did-You-Mean | サポート | サポート | サポート | [Microsoft Teams][8]、[チャット][7]、Facebook、テキストのみのチャネル（[TeleSign][9]および[Twilio][10]経由のショートメッセージサービス（SMS）、[WhatsApp][11]、[WeChat][12]、[Twitter][13]）でサポート。提案されたアクションはテキストのみのリストとして表示され、ユーザーは応答するためにオプションを再入力する必要があります。 |

[1]: https://learn.microsoft.com/microsoftteams/platform/concepts/cards/cards-reference#hero-card
[2]: https://learn.microsoft.com/microsoftteams/platform/bots/how-to/format-your-bot-messages#text-only-messages
[3]: https://developers.facebook.com/docs/messenger-platform/send-messages/quick-replies/
[4]: https://www.facebook.com/help/147348452522644?helpref=related
[5]: https://learn.microsoft.com/dynamics365/customer-service/asynchronous-channels#suggested-actions-support
[6]: https://learn.microsoft.com/dynamics365/customer-service/asynchronous-channels#preview-support-for-formatted-messages
[7]: https://learn.microsoft.com/dynamics365/customer-service/set-up-chat-widget
[8]: https://learn.microsoft.com/dynamics365/customer-service/configure-microsoft-teams
[9]: https://learn.microsoft.com/dynamics365/customer-service/configure-sms-channel
[10]: https://learn.microsoft.com/dynamics365/customer-service/configure-sms-channel-twilio
[11]: https://learn.microsoft.com/dynamics365/customer-service/configure-whatsapp-channel
[12]: https://learn.microsoft.com/dynamics365/customer-service/configure-wechat-channel
[13]: https://learn.microsoft.com/dynamics365/customer-service/configure-twitter-channel

> [!NOTE]
> 異なるチャネルに異なるロジックを使用できる例があります。Power Platform Snippetsリポジトリで例を見つけることができます:
>
> Henry JammesがチャネルがMicrosoft Teamsの場合に異なるアダプティブカードを表示する方法の例を共有しました。（[例へのリンク](https://github.com/pnp/powerplatform-snippets/blob/main/copilot-studio/multiple-topics-matched-topic/source/multiple-topics-matched.yaml#L40)）

## 🧪 ラボ 11: エージェントをTeamsとMicrosoft 365 Copilotに公開する

### 🎯 ユースケース

Contoso ITヘルプデスクエージェントは、強力な機能で完全に構成されています - SharePoint知識ソースにアクセスし、サポートチケットを作成し、プロアクティブな通知を送信し、ユーザークエリにインテリジェントに応答できます。ただし、これらの機能はすべて、現在、それらを構築した開発環境でのみ利用可能です。

**課題:** エージェントの機能が適切に公開され、実際に作業するチャネルを通じてアクセス可能になるまで、エンドユーザーはエージェントの機能から恩恵を受けることができません。

**解決策:** エージェントを公開することで、最新バージョン - すべての最近の更新、新しいトピック、強化された知識ソース、および構成されたフローを含む - が実際のユーザーに利用可能になります。公開しないと、ユーザーは重要な機能が欠けている可能性があるエージェントの古いバージョンと対話することになります。

TeamsとMicrosoft 365 Copilotチャネルの追加も同様に重要です。理由は以下のとおりです:

- **Teams統合**: 組織の従業員は、コラボレーション、会議、コミュニケーションのためにMicrosoft Teamsで1日のほとんどを過ごします。エージェントをTeamsに追加することで、ユーザーは主要な作業環境を離れることなくITサポートを受けることができます。

- **Microsoft 365 Copilot**: ユーザーは、Microsoft 365 Copilotエクスペリエンス内で専門的なITヘルプデスクエージェントに直接アクセスでき、Officeアプリケーション全体の日常的なワークフローにシームレスに統合されます。

- **一元化されたアクセス**: 別のWebサイトやアプリケーションを覚えるのではなく、ユーザーはすでに使用しているプラットフォームを通じてITサポートにアクセスでき、摩擦を減らし、採用を増やします。

このミッションは、開発作業を、組織のエンドユーザーに実際の価値を提供する本番環境対応のソリューションに変えます。

### 前提条件

このラボを開始する前に、以下があることを確認してください:

- ✅ 以前のラボを完了し、完全に構成されたContoso Helpdesk Agentを持っている
- ✅ エージェントがテストされ、本番環境で使用する準備ができている
- ✅ Copilot Studio環境でエージェントを公開する権限
- ✅ 組織でMicrosoft Teamsへのアクセス

### 11.1 エージェントを公開する

エージェントでのすべての作業が完了したので、すべての作業がエージェントを使用するエンドユーザーに利用可能であることを確認する必要があります。コンテンツがすべてのユーザーに利用可能であることを確認するには、エージェントを公開する必要があります。

1. Copilot StudioのContoso Helpdesk Agentに移動します（[Copilot Studioメーカーポータル](https://copilotstudio.microsoft.com)経由）

    Copilot Studioでは、エージェントを簡単に公開できます。エージェント概要の上部にある公開ボタンを選択するだけです。

    ![エージェント概要を公開](./assets/publish.png)

1. エージェントで**Publish**ボタンを選択します

    公開ポップアップが開き、エージェントを本当に公開したいことを確認します。

    ![公開の確認](./assets/publish-popup.png)

1. **Publish**を選択してエージェントの公開を確認します

    エージェントが公開中であるというメッセージが表示されます。このポップアップを開いたままにする必要はありません。エージェントが公開されると通知されます。

    ![エージェントが公開中](./assets/publishing.png)

    エージェントの公開が完了すると、エージェントページの上部に通知が表示されます。

    ![公開完了の通知](./assets/publish-notification.png)

しかし - エージェントを公開しただけで、まだチャネルに追加していないので、今すぐ修正しましょう！

### 11.2 TeamsとMicrosoft 365 Copilotチャネルを追加する

1. エージェントにTeamsとMicrosoft 365 Copilotチャネルを追加するには、エージェントの上部ナビゲーションで**Channel**を選択する必要があります

    ![Channelsタブ](./assets/channels-tab.png)

    ここで、このエージェントに追加できるすべてのチャネルを確認できます。

1. **Teams and Microsoft 365**を選択

    ![Teams and Microsoft 365を選択](./assets/teams-m365-copilot.png)

1. **Add channel**を選択してウィザードを完了し、エージェントにチャネルを追加します

    ![チャネルを追加を選択](./assets/add-channel.png)

    追加されるまでしばらく時間がかかります。追加されると、サイドバーの上部に緑色の通知が表示されます。

    ![チャネルが追加されました](./assets/channel-added.png)

1. **See agent in Teams**を選択して新しいタブを開きます

    ![Teamsでエージェントを見る](./assets/see-agent-teams.png)

1. **Add**を選択してContoso Helpdesk AgentをTeamsに追加します

    ![エージェントをTeamsに追加](./assets/add-teams.png)

    これにはしばらく時間がかかります。その後、以下の画面が表示されます:

    ![エージェントが正常に追加されました](./assets/teams-added.png)

1. **Open**を選択してTeamsでエージェントを開きます

    これにより、TeamsアプリとしてTeamsでエージェントが開きます

    ![Microsoft Teamsでエージェントを開く](./assets/agent-teams-open.png)

これで、Microsoft Teamsで動作するエージェントを公開しましたが、より多くの人が利用できるようにしたい場合があります。

### 11.3 テナント内のすべてのユーザーがエージェントを利用できるようにする

1. Contoso Helpdesk Agentが開いているブラウザタブを閉じます

    これにより、TeamsとMicrosoft 365 Copilotサイドパネルがまだ開いているCopilot Studioに戻ります。Teamsでエージェントを開いただけですが、ここでもっと多くのことができます。エージェントの詳細を編集したり、より多くのユーザーにエージェントをデプロイしたりできます。

1. **Edit details**を選択

    ![詳細を編集](./assets/m365-teams-edit-details.png)

    これにより、エージェントの詳細や設定を変更できるペインが開きます。アイコン、アイコンの背景色、説明などの基本的な詳細を変更できます。ここでTeams設定（たとえば、ユーザーがエージェントをチームに追加できるようにするか、グループや会議チャットでこのエージェントを使用できるようにするか）を変更することもできます。*more*を選択すると、開発者名、Webサイト、プライバシーステートメント、利用規約などの開発者の詳細も変更できます。

    ![詳細編集ペイン](./assets/edit-details.png)

1. **Cancel**を選択して詳細編集ペインを閉じます

1. **Availability options**を選択

    ![可用性オプション](./assets/m365-teams-availability-options.png)

    これにより、可用性オプションペインが開きます。ここで、このエージェントを使用するためにユーザーに送信するリンクをコピーできます（エージェントもユーザーと共有する必要があることに注意してください）、また、Microsoft TeamsまたはMicrosoft 365ストアにエージェントを追加するためのファイルをダウンロードできます。ストアにエージェントを表示するには、他のオプションもあります:チームメイトと共有ユーザーに表示する（*Built with Power Platform*セクションに表示）、または組織内のすべての人に表示する（これには管理者の承認が必要です）。

1. **Show to everyone in my org**を選択

    ![可用性オプション](./assets/availability-options.png)

1. **Submit for admin approval**を選択

    ![承認のために送信](./assets/submit-for-approval.png)

    これで、管理者はエージェントの送信を承認する必要があります。Teams管理センターに移動してAppsでContoso Helpdesk Agentを検索することで、承認できます。スクリーンショットでは、管理者がTeams管理センターで表示するものを確認できます。

    ![Teamsアプリ承認待ち](./assets/pending-approval.png)

    管理者はContoso Helpdesk Agentを選択し、*Publish*を選択して、すべての人にContoso Helpdesk Agentを公開する必要があります。

    ![Teamsアプリ公開](./assets/teams-apps-publish.png)

    管理者がエージェントの送信を公開すると、Copilot Studioを更新でき、可用性オプションに*available in app store*バナーが表示されます。

    ![アプリストアで利用可能](./assets/available-in-app-store.png)

さらに可能性があります。管理者はグローバルセットアップポリシーを変更して、テナント内のすべての人にContoso Helpdesk Agentを自動インストールできます。さらに、Contoso Helpdesk Agentを左側のレールにピン留めして、すべての人が簡単にアクセスできるようにすることができます。

## ✅ ミッション完了

🎉 **おめでとうございます！** エージェントを正常に公開し、TeamsとMicrosoft 365 Copilotに追加しました！次はコースの最後のミッション:ライセンスの理解です。

⏭️ [**ライセンスの理解**ミッションに移動](../12-understanding-licensing/index.md)

## 📚 戦術的リソース

🔗 [公開チャネルのドキュメント](https://learn.microsoft.com/microsoft-copilot-studio/publication-fundamentals-publish-channels)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/recruit/11-publish-your-agent" alt="Analytics" />
