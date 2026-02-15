---
prev:
  text: 'Multi-Agent Systems'
  link: '/operative/03-multi-agent'
next:
  text: 'Understanding Agent Models'
  link: '/operative/05-model-selection'
---

# ミッション 04: イベントトリガーを追加して自律的に行動する

## 🕵️‍♂️ コードネーム: `OPERATION SIGNAL POINT`

> **⏱️ 作戦時間:** `~45分`

## 🎯 ミッション概要

エージェント、お帰りなさい。[ミッション 03](../03-multi-agent/index.md) では、メインの Hiring Agent の機能を拡張するために Application Intake 子エージェントと Interview Prep 接続エージェントを構築する方法を学びました。

あなたに課せられたミッションは **Operation Signal Point** です。これは、**イベントトリガー**をより深く掘り下げ、エージェントシステムを反応的なものから**自律動作**へと昇華させるミッションです。エージェントを、人間の入力を待つものから、外部イベントにプロアクティブに応答し、監視なしでインテリジェントなアクションを実行するものへと変革します。

これは、_質問に答える_エージェントから、_ニーズを予測_して_独立して行動する_エージェントへのアップグレードと考えてください。イベントトリガーと自動化されたワークフローを通じて、Hiring Agent は受信した履歴書のメールを検出し、添付ファイルを自動的に処理し、Dataverse にデータを保存し、Microsoft Teams 経由で HR 採用チームに通知します - すべてあなたがより価値の高いタスクに集中している間に実行されます。

自動化とインテリジェンスが出会う世界へようこそ。

## 🔎 目標

このミッションでは、次のことを学びます:

1. イベントトリガーがユーザーのインタラクションなしで自律的なエージェントの動作を可能にする方法
1. Copilot Studio でのインタラクティブエージェントと自律エージェントの違い
1. メールの添付ファイルを自動的に処理し、ファイルを Dataverse にアップロードするイベントトリガーを作成する方法
1. 通知のために Teams チャネルにアダプティブカードを投稿するエージェントフローを構築する方法
1. エンドツーエンドの自動化のためにイベントトリガーとエージェントフロー間でデータを渡す方法

## 🤔 イベントトリガーとは?

以前[Recruit](../../recruit/10-add-event-triggers/index.md)で、イベントトリガーについて学びました。見逃した場合に備えて、簡単におさらいしましょう。

**イベントトリガー**は、ユーザーメッセージを必要とせずに、別のシステムで何かが発生したときにエージェントが_自分で_行動できるようにします。「新しい SharePoint アイテム」、「新しいメール」、「Planner タスクが割り当てられた」、または時間ベースの繰り返しなど、構成されたイベントが発生すると、コネクタがエージェントにトリガーペイロードを送信します。エージェントは、指示に従って呼び出すアクションまたはトピックを決定します。

### 主な特徴

- **自律的なアクティベーション:**
      - ユーザーがエージェントに入力したときに開始するトピックトリガーとは異なり、イベントトリガーは外部イベントから発火し、プロアクティブな動作を可能にします。

- **ペイロード駆動:**
      - 各イベントは、コネクタを通じてペイロード(変数+オプションの指示)を配信します。エージェントは、定義された指示とペイロードを使用して、次に何をすべきかを選択します。
      - たとえば、_トピックを呼び出す_または_ツールで定義されたアクションを実行する_などです。

- **すぐに使える例:**
      - SharePoint/OneDrive ファイルまたはアイテムの作成
      - Planner タスクの完了/割り当て
      - Microsoft Forms の回答送信
      - 繰り返し/スケジュール

    可用性は、Power Automate で構成された組織のデータポリシーに依存します。

- **生成的オーケストレーションが必要:**
      - イベントトリガーは、エージェントに対して生成的オーケストレーションが有効になっている場合にのみ利用可能です。

- **請求/使用:**
      - 各トリガー配信は、Copilot Studio 容量に対するメッセージとしてカウントされます。
      - たとえば、10分ごとの繰り返しは10分ごとにメッセージを送信します。

- **認証モデルとセットアップ:**
      - エージェントの Overview の下の _Triggers_ 内でトリガーを追加します。トリガーコネクタの認証は、エージェントメーカーのアカウント(「エージェント作成者認証」)を使用します。
      - トリガーパラメータとペイロードは、Power Automate メーカーポータルで編集できます。

- **テストと可観測性:**
      - 公開前に、エージェントのテストペインからトリガーをテストし、アクティビティマップで動作を検査できます。

> [!NOTE] 開発者向け TL;DR
>
> イベントトリガーを、構造化されたペイロードをエージェントにプッシュする**Webhook のようなシグナル**と考えてください。これにより、エージェントはユーザーが尋ねるのを待つことなく、システム全体で作業を_開始_し、アクションを連鎖させることができます。

### トピックトリガー - どのように異なるか

以前[Recruit](../../recruit/07-add-new-topic-with-trigger/index.md)でトピックトリガーについて学びましたが、_トピック_トリガーと_イベント_トリガーがどのように異なるか、そしてその区別がエージェントを自律的にする上で重要な理由について疑問に思っているかもしれません。

トピックトリガーは、通常ユーザーメッセージに応答して、_トピックをいつ実行するか_を制御します。

- 生成的オーケストレーションでは、デフォルトのトリガーは **By agent** です - プランナーは、名前/説明がユーザーのメッセージに最も一致するトピックを選択します。
- 古典的なオーケストレーションでは、デフォルトは **Phrases** です - プランナーは、1つまたは複数のトリガーフレーズがユーザーのメッセージに最も一致するトピックを選択します。

その他のトリガータイプには、`Message received`、`Event received`、`Activity received`、`Conversation update`、`Invoke received`、`On redirect`、`Inactivity`、および `Plan complete` があります。

> [!NOTE] 中核的な違い
>
> トピックトリガーは、チャット内の_会話アクティビティ_スターターです。
>
> イベントトリガーは、会話なしでエージェントを実行できるコネクタ経由で配信されるシステム_イベント_スターターです。

### トピックトリガーとイベントトリガーのクイックガイド

- **トピックトリガー:** ユーザー(またはチャットアクティビティ)が X を言った/実行した ➡️ トピック T を実行する。
- **イベントトリガー:** SharePoint/Planner/Email/Timer がペイロード P で発火した ➡️ エージェントが指示を評価する ➡️ それに応じてアクション/トピックを呼び出す。

## 🏓 インタラクティブエージェント vs 自律エージェント - 比較

トピックトリガーとイベントトリガーの違いがわかったので、次にインタラクティブエージェントと自律エージェントの違いについて学びましょう。

Copilot Studio の用語では、「インタラクティブ」は主に**トピック**を介してチャットまたはチャネルで関与するエージェントにマップされます。「自律」は、ユーザー入力なしで実行するために**イベントトリガー**も活用するエージェントにマップされます。

次の表は、それらの違いと類似点をまとめたものです。

| 次元                           | インタラクティブエージェント     | 自律エージェント                                                                                              |
|-------------------------------------|-----------------------|---------------------------------------------------------------------------------------------------------------|
| 開始方法                       | ユーザー(またはチャットアクティビティ)がトピックをトリガーする。例: By agent、Phrases、Message received。   | 外部イベントトリガーがコネクタ経由でペイロードをエージェントに送信する。例: SharePoint、Planner、メール、スケジュールなど。 |
| 主な用途                         | チャットでの Q&A、ガイド付きワークフロー、リクエスト駆動型アクション - Teams、Web など。  | プロアクティブな操作とバックグラウンド自動化 - システムの変更に反応し、通知、ファイル、またはタスクを調整する。 |
| トリガーサーフェス                     | トピックトリガー: By agent / Phrases / Message received / Activity types / Invoke / Inactivity / Plan complete | コネクタ経由のイベントトリガーライブラリ; ペイロードにはイベントデータ+オプションの指示が含まれる。 |
| プランナー(生成的オーケストレーション)  | By agent と Plan complete トリガーでトピックを選択/シーケンスするために強く活用される。 | イベントトリガーに必要; エージェントは指示+ペイロードを使用して呼び出すアクション/トピックを決定する。 |
| 典型的な例                     | ユーザーが「返金ポリシーは何ですか?」と尋ねる → トピックが実行され、ナレッジをクエリし、応答する。 | 新しい Planner タスクが割り当てられた → イベントトリガーが発火 → エージェントが Teams メッセージを投稿し、レコードを更新し、またはトピックを呼び出す。 |
| セットアップパス                          | トピックを作成し、トリガータイプを定義し、ダイアログ/アクションを作成; チャネルに公開する。 | イベントトリガー(Overview → Triggers)を追加し、エージェント作成者の資格情報でコネクタを認証し、ペイロード/指示を構成; テストペインでテスト; 公開。 |
| 認証とガバナンス                 | チャネル/認証コンテキストで実行; トピックトリガーは許可されたチャネルのチャットアクティビティに応答する。 | トリガーの可用性は Power Automate データポリシーに依存; コネクタはエージェントメーカーのアカウントで実行される。 |
| 可観測性                       | Copilot Studio 内でトピックをテストし、会話トランスクリプト/アクティビティを検査する。 | Test trigger とアクティビティマップを使用して、公開前に実行を検証し、公開後にアクティビティを監視する。 |
| 容量への影響                     | 各ユーザーメッセージ/エージェント応答が容量を消費するメッセージになる。 | 各イベント配信もメッセージであり、加えて後続のアクション。例: 10分ごとの繰り返し = 6メッセージ/時間 |

### どちらを使用すべきか?

- ユーザーがエージェントの会話を開始する場合は、**トピックトリガー(インタラクティブ)**を選択します - FAQ、ガイド付き受付、またはチャット内のコマンドスタイルのタスク。プランナーの By agent トリガーにより、手動のフレーズキュレーションが削減されます。
- エージェント自身が会話を開始したり、アクションを実行したりする必要がある場合は、**イベントトリガー(自律)**を追加します - SharePoint/Dataverse の更新時、受信メール時、またはスケジュールに基づいて。これにより、反応的なものからプロアクティブな操作に移行します。

## 開発者のヒントと注意点

1. **生成的オーケストレーションを有効にする** 自律化したいエージェントに対して。そうしないとイベントトリガーが表示されません。

1. **ペイロードを早期にモデル化する。** トリガーからエージェントが必要とする最小限のフィールド(`itemId`、`assignedTo`、`dueDate` など)を決定し、ペイロード値に基づいてどのアクション/トピックを呼び出すかをエージェントに伝える簡潔な指示を追加します。

1. **認証スコープが重要。** トリガーは、エージェントメーカーのアカウントを使用して認証します。そのアカウントが適切なコネクタ権限を持ち、Power Automate データポリシーに準拠していることを確認してください。

1. **コストとノイズを制御する。** 高頻度の繰り返しまたは非常におしゃべりなソースは、メッセージ消費を急速に増やす可能性があります - 可能な限りスロットルするか、トリガーに条件を追加してイベントをフィルタリングします。

1. **公開前にテストする。** **Test trigger** とアクティビティマップを使用して、プランと呼び出されたアクションを監視します - 動作が安定するまで指示/ペイロードを反復します。

## 🧪 ラボ 04 - 候補者応募メールの自動化

次に、**Hiring Agent** にイベントトリガーを追加し、子**Application Intake Agent** でエージェントフローを構築して、自律性のためのさらなる処理を処理します。

### ✨ ユースケースシナリオ

**HR 採用担当者として**

**履歴書を含むメールが受信トレイに到着し、Dataverse に自動的にアップロードされたときに通知を受け取りたい**

**そのため** Dataverse に自動的にアップロードされたアプリケーションのために、メールで送信された履歴書の通知を受け続けることができる

次の2つの技術を使用してこれを達成します

1. メールが到着したときのイベントトリガー、
    1. ファイルの `contentType` が形式タイプとして `PDF` に等しいかどうかを確認する。
    1. Dataverse コネクタを通じてアクションを使用して、ファイルを抽出し、Dataverse にアップロードする。
    1. 次に、Dataverse アクションから入力パラメータを渡すことにより、さらなる処理のためにエージェントにプロンプトを送信する。

1. エージェントフローが子**Application Intake Agent** に追加され、イベントトリガーのプロンプトによって呼び出されます。
    1. イベントトリガーのプロンプトから渡された入力パラメータを使用して、Microsoft Teams のチャネルに投稿されたアダプティブカードで HR 採用チームに通知します。アダプティブカードには、**Hiring Agent** で表示できる Dataverse 行へのリンクがあります。

始めましょう!

### ✨ このミッションを完了するための前提条件

このラボを完了するには、次のことが必要です:

- **[ミッション 01](../01-get-started/index.md) と [ミッション 03](../03-multi-agent/index.md) を完了**し、Hiring Agent を準備しておく必要があります。
- また、2番目のラボ演習で Microsoft Teams のチャネルにアダプティブカードを投稿するために、**Microsoft Teams** へのアクセスも必要です。

### 🧪 ラボ 4.1 - メールで受信した履歴書の Dataverse への自動アップロード

1. Hiring Agent で、**Overview タブ**の **Triggers and Channels** セクションまでスクロールダウンし、**+ Add** を選択します。

    ![Add trigger to agent](assets/03_addTrigger.png)

1. トリガーのリストが表示されます。**When a new email arrives (V3)** を選択し、**Next** を選択します。

    ![Select When a new email arrives (V3) trigger](assets/03_selectTrigger.png)

1. 次に、**Trigger name** とリストされているアプリの **Sign in** 接続参照が表示されます。トリガー名を次のように変更します:

    ```text
    When a new email arrives from an applicant
    ```

    注: リストされているアプリの各接続参照の横に緑色のチェックマークが表示されていることを確認してください。緑色のチェックマークが表示されない場合は、省略記号(...) からサインインし、**+ New connection reference** を選択して新しい接続参照を作成します。

    ![Update details for trigger name and check connection references](assets/03_triggerName.png)

1. 最後のステップは、トリガーの入力プロパティを設定することです。次のプロパティを次のように更新します。

     | Property | How to Set | Details |
     |----------|------------|---------|
     | **Include Attachments (Optional)** | Dropdown | Yes |
     | **Subject Filter (Optional)** | Type/Enter with keyboard | Application |
     | **Only with Attachments (Optional)** | Dropdown | Yes |

    **Create trigger** を選択します。

    ![Configure trigger inputs](assets/03_triggerSettings.png)

1. 作成されると、トリガーがエージェントに追加されたことを確認するメッセージが表示されます。**Close** を選択すると、トリガーが **Triggers** セクションにリストされます。
1. 次に、イベントトリガーを更新して、さらに自動化機能を追加します。トリガーの横にある**省略記号(...)** を選択し、**Edit in Power Automate** を選択します。

    ![Select Edit in Power Automate](assets/03_editInPowerAutomate.png)

1. トリガーが Power Automate メーカーポータルでフローとしてロードされます。フローデザイナーが開き、さらにロジックとアクションを追加してより多くの自動化を実現できます。トリガーが上部に表示され、**Sends a prompt to the specified copilot for processing** がフローの最後のアクションとして表示されます。

    ![Flow designer in Power Automate maker portal](assets/3.1_06_EditInPowerAutomate.png)

1. デフォルトでは、Power Automate の **When a new email arrives** トリガーは、複数のメールが一度に到着した場合、それらをまとめて処理し、バッチに対してフローを1回だけ実行する可能性があります。

    フローが各メールに対して個別に実行されるようにするには、トリガーの設定で **Split On** 設定を有効にし、ドロップダウン配列フィールドで `@triggerOutputs()?['body/value']` を選択します。

    **Split On** をオンにして、配列フィールドを `@triggerOutputs()?['body/value']` に設定すると、多数のメッセージが同時に到着しても、フローは各メッセージに対して個別に実行されます。

    ![Turn on Split On settings in the trigger](assets/3.1_07_UpdateTriggerSettings.png)

1. 次に、添付ファイルのファイルタイプをチェックするロジックを追加しましょう。.PDF ファイルの添付ファイルのみをアップロードし、画像(メール署名から来る可能性があります)はアップロードしないようにします。トリガーの下の **+** アイコンを選択し、**Built in tools** セクションの下の **Control** を選択します。

    ![Select Control](assets/3.1_08_Control.png)

1. **Condition** アクションを選択します。

    ![Select Condition action](assets/3.1_09_AddConditionAction.png)

1. 次に、ファイル添付のタイプが .PDF かどうかをチェックする条件を構成します。左側の **Choose a value** フィールドで、**lightning bolt icon** を選択します。

1. **Search** フィールドに次のように入力します。

    ```text
    content type
    ```

1. 次に、トリガーから **Attachments Content-Type** パラメータを選択します。

    ![Condition](assets/03_flowconditionval.png)

1. ここで一時停止しましょう。**For each** アクションが自動的に表示されたことに気づいたでしょう。

    ![For each](assets/03_flowforeach.png)

    このアクションは、メール内の各添付ファイルをループすることを表します。**Attachments Content-Type** パラメータは各添付ファイルに関連付けられているためです。

    舞台裏では、これは配列であり、**Condition** アクションで **Attachments Content-Type** パラメータを選択したときに **For each** アクションが自動的に追加された理由です。

    これについて詳しく学ぶには、次の追加学習ブロックを展開してください。

    ::: details 追加学習: For each アクションが自動的に表示される
    🤔 **「Apply to each」または「For each」が自動的に表示されるのはなぜですか?**

    リスト項目またはアイテムの配列を表すパラメータ(動的コンテンツ)を選択すると - たとえば、添付ファイル、メール、または行のリストなど - Power Automate は、各アイテムを個別に処理したい可能性があることを認識します。

    これを支援するために、Power Automate はアクションの周りに **"Apply to each"**(または **For each**)ループを自動的に追加します。これにより、アクションがリスト全体を一度に処理しようとする(エラーが発生する可能性があります)のではなく、リスト内のすべてのアイテムに対して1回実行されます。

    🦋 **例**

    - 前のアクションから「Attachments」を選択し(これは配列です)、単一のファイルを期待するアクションで使用しようとすると、Power Automate はアクションを **"Apply to each"**(または **For each**)ループでラップします。
    - これにより、アクションは**各添付ファイル**に対して - 一度に1つずつ実行されます。

    💡 **重要なポイント**

    - **自動:** ループは、コレクション内の各アイテムを処理するのに役立つように自動的に表示されます。
    - **エラーを防ぐ:** ループがないと、アクションは一度に複数のアイテムを処理できないため失敗する可能性があります。
    - **視覚的な手がかり:** これは、フローがリスト内のすべてのアイテムに対してアクションを繰り返すことを示す視覚的な方法です。
    :::

    ![For Each action explained](assets/3.1_11_ForEach.png)

    ::: details 追加学習: 条件付き制御ロジックの代わりにトリガー条件を使用する
    **トリガー条件は、選択的に発火する機能でトリガー自体を拡張します**
    💡 フロー内で分岐ロジックを実行する代わりに、Power Automate のトリガーには、トリガー条件自体を含めることもできます。
    トリガー条件は、トリガーのペイロードにアクセスできます。このケースでは、添付ファイルがトリガーボディ内の `attachments` と呼ばれる配列にあります
    次の式は、添付ファイル配列が空でない**かつ**最初のアイテムのコンテンツタイプが `application/pdf` であるかどうかをチェックします。注: これは配列内の最初の添付ファイルのみをチェックします。

    ```text
        @and(not(empty(triggerOutputs()?['body/attachments'])),equals(toLower(first(triggerOutputs()?['body/attachments'])?['contentType']),'application/pdf'))
    ```

    この条件は、トリガーを選択したときの **Settings** タブで指定できます
    ![Trigger Conditions](assets/3.1.11.1_triggercondition.png)

    :::

1. 次に、**Condition** ブロックの右側の他の **Choose a value** フィールドに、次のように入力します。

    ```text
    application/pdf
    ```

    これにより、各ファイル添付に対して、ファイル拡張子形式が .PDF であることを確認します。

    ![EqualToValue](assets/3.1_12_EqualToValue.png)

1. 次に、**True** パスを構成して、メールからファイルを抽出し、**Resume** Dataverse テーブルにアップロードします。

    **True** パスの下に新しいアクションを追加し、`html to text` を検索します。**Html to text** アクションを選択します。

    **Html to text** アクションについて詳しく学ぶには、次の追加学習ブロックを展開してください。

    ::: details 追加学習: Html to text アクション
    🤔 **「HTML to text」アクションとは?**

    Power Automate の **HTML to text** アクションは、HTML 形式のコンテンツをプレーンテキストに変換するために使用されます。これは、HTML タグを含むデータ(メール、Web コンテンツ、または API 応答など)を受け取り、フォーマットやコードなしで読みやすいテキストだけを抽出したい場合に特に便利です。

    ⚙️ **どのように機能しますか?**

    - **入力:** HTML コンテンツの文字列を提供します(たとえば、メールの本文)。
    - **出力:** アクションはすべての HTML タグを削除し、プレーンテキストのみを返します。

    👍🏻 **いつ使用すべきですか?**

    - メール、Web ページ、または HTML を含む API 応答から読みやすいテキストを抽出したい場合。
    - HTML フォーマットをサポートしていないシステム(SMS、Teams メッセージ、またはデータベースなど)にコンテンツを送信する前。
    - さらなる処理や分析のためにデータをクリーンアップする。

    🔭 **どこで見つけられますか?**

    - エージェントフローで、`HTML to text` というアクションを検索します。**Data Operations** コネクタの下にあります。

    💡 **重要なポイント**

    - すべての HTML タグを削除し、テキストのみを残します。
    - スクリプト/スタイルを解釈または実行しません - タグを削除するだけです。
    - データクリーニングやプレーンテキスト出力のコンテンツ準備に便利です。
    :::

    ![Add HTML to text action](assets/3.1_13_AddHTMLToTextAction.png)

1. 次に、**Create new** を選択して、**Html to text** アクションの新しい接続参照を作成する必要があります。

    ![Add new connection reference](assets/03_createnewhtmlconnection.png)

1. アクションを構成できるようになりました。トリガーから **Body** パラメータを追加しましょう。**Content** フィールドで、右側の **lightning bolt icon** または **fx icon** を選択します。

    ![Add Dynamic Content](assets/3.1_15_AddDynamicContent.png)

1. **Dynamic content** タブで、`body` を検索し、**Body** パラメータを選択してから、**Add** を選択します。

    ![Add Body parameter](assets/3.1_16_AddDynamicContent.png)

1. このアクションの構成が完了したので、左を向いている2つの山括弧(«)を選択してパネルを折りたたみ、アクションから終了しましょう。

    ![Collapse action panel](assets/3.1_17_CollapseAction.png)

1. **Html to text** アクションの下にある **+ icon** を選択して新しいアクションを追加すると、アクションを追加するパネルがロードされます。**Dataverse add** を検索します。**Add a new row** アクションを選択します。

    ![Add a new row action](assets/3.1_19_AddANewRow.png)

1. プロパティパネルの左上隅の名前として次のように貼り付けて、アクションの名前を変更します。

    ```text
    Add a new Resume row
    ```

    **Table name** パラメータには、`res` を検索し、**Resumes** テーブルを選択します。

    ![Rename action and configure Table name parameter](assets/3.1_20_RenameAndSelectResumesTable.png)

1. 次に **Resume Title** フィールドを選択し、右側の **fx icon** を選択します。

    ![Configure Resume Title parameter](assets/3.1_21_AddDynamicContent.png)

1. **Function tab** で、`item()` 関数を使用する次の式を入力します。

    ```text
    item()?['name']
    ```

    **Add** を選択して、式を **Resume Title** パラメータに追加します。

    `item()` 関数について詳しく学ぶには、次の追加学習ブロックを展開してください。

    ::: details 追加学習: item() 関数
    🤔 **`item()` 関数とは?**

    - **Apply to each** アクションを使用すると、Power Automate はコレクション(配列)内の各要素を処理します。
    - **Apply to each**(または **For each**)、**Select**、または **Filter array** などのアクション内で最も頻繁に使用されます。

    ⚙️ **どのように機能しますか?**

    - `item()` は、ループまたは配列操作で処理されている現在のアイテムを返す関数です。
    - そのループ内で、`item()` は処理されている_現在の要素_を参照します。

    📌 **どこで使用しますか?**

    - **Apply to each:** 現在のアイテムのプロパティにアクセスする。
    - **Select:** 配列内の各アイテムを変換する。
    - **Filter array:** 評価されている現在のアイテムを参照する。

    🦋 **例**

    - ループ内の式:
            -  `item()?['Email']`
    - これは、現在のアイテムの `Email` プロパティを取得します。

    💡 **重要なポイント**

    - `item()` は_コンテキスト依存_です: 常にあなたがいるループまたは配列操作の現在のアイテムを参照します。
    - ループをネストする場合は、`items('LoopName')` を使用して特定のループ内のアイテムを参照できます。
    :::

    ![Add expression for Resume Title parameter](assets/3.1_22_ResumeTitleParameter.png)

1. さらにいくつかのパラメータを構成する必要があります。**Show all** を選択し、**Cover Letter** フィールドで右側の **fx icon** を選択します。

    **Function tab** で、前の[ミッション](../03-multi-agent/index.md)で使用したのと同じ式である次の式を入力します。

    ```text
    if(greater(length(body('Html_to_text')), 2000), substring(body('Html_to_text'), 0, 2000), body('Html_to_text'))
    ```

    この式は、**Html to text** アクションからの_テキスト_が2000文字より長いかどうかをチェックし、そうであれば最初の2000文字のみを返し、そうでなければ完全なテキストを返します。

    ![Add expression for Cover Letter parameter](assets/3.1_23_CoverLetterParameter.png)

1. 式が **Cover Letter** フィールドに追加されます。

    ![Expression added to the Cover Letter parameter](assets/3.1_24_ExpressionForCoverLetter.png)

1. **Source Email Address** フィールドには、**lightning bolt icon** を選択し、`from` を検索して、トリガーから **From** パラメータを選択します。これにはメールアドレスの値が含まれています。

    ![Source Email Address parameter](assets/3.1_25_FromParameter.png)

1. **Upload Date** フィールドには、右側の **fx icon** を選択します。**Function tab** で、`utcNow()` 関数を使用する次の式を入力します。

    ```text
    utcNow()
    ```

    `utcNow` 関数について詳しく学ぶには、次の追加学習ブロックを展開してください。

    ::: details 追加学習: utcNow 関数
    🤔 **`utcNow()` 関数とは?**

    - Power Automate の utcnow() 関数は、協定世界時(UTC)で現在の日付と時刻を ISO 8601 形式で返します。例: `2025-09-23T04:32:14Z`

    🦋 **例**

    - 式:
            -  `concat('Report generated on ', utcnow())`
    - 出力は:
            - Report generated on `2025-09-23T04:32:14Z`

    💡 **重要なポイント**

    - **引数(入力パラメータ)が不要:** 常に現在の UTC タイムスタンプを提供します。
        - **ユースケース**
            - ログまたはファイル名にタイムスタンプを追加する
            - 現在の時刻を他の日付と比較する
            - スケジューリングまたは時間ベースの条件
    :::

    ![Upload Date Parameter](assets/3.1_26_UploadDateParameter.png)

1. **Add a new Resume row** アクションの構成が完了したので、パネルを折りたたんで終了しましょう。

    ![Exit from action panel](assets/3.1_27_CollapseAction.png)

1. **Add a new Resume row** アクションの下にある **+ icon** を選択して新しいアクションを追加すると、アクションを追加するパネルがロードされます。**Dataverse Upload** を検索します。**Upload a file or an image** アクションを選択します。

    ![Add the Upload a file or an image action](assets/3.1_29_AddUploadAFileOrAnImage.png)

1. 次のように名前として貼り付けて、アクションの名前を変更します。

    ```text
    Upload Resume File
    ```

    ![Rename action](assets/3.1_30_RenameAction.png)

1. 次に **Content name** フィールドを選択し、右側の **fx icon** を選択します。

    **Function tab** で、`item()` 関数を使用する次の式を入力します。これは、現在のアイテム(添付ファイル)の `name` プロパティを取得します。

    ```text
    item()?['name']
    ```

    ![Configure Content name parameter](assets/3.1_31_ContentNameParameter.png)

1. **Table name** パラメータには、`resumes` を検索し、**Resumes** テーブルを選択します。

    ![Configure Table name parameter](assets/3.1_32_SelectResumesTable.png)

1. 次に **Row ID** フィールドを選択し、右側の **lightning bolt icon** を選択します。

    `ID` を検索し、_Add a new row_ Dataverse アクションから **Resume** パラメータを選択します。これには、PDF ファイルをアップロードする行の ID 値が含まれています。

    **Add** を選択します。

    ![Select Row ID](assets/3.1_33_RowIDParameter.png)

1. **Column name** フィールドを選択し、**Resume PDF** オプションを選択します。

    ![Configure Column name parameter](assets/3.1_34_ColumnNameParameter.png)

1. **Content** フィールドを選択し、右側の **fx icon** を選択します。

    **Function tab** で、`item()` 関数を使用する次の式を入力します。これは、現在のアイテム(添付ファイル)の `contentBytes` プロパティを取得します。`contentBytes` は、Base64 文字列としてエンコードされたファイルまたは添付ファイルの生のバイナリデータを参照します。

    ```text
    item()?['contentBytes']
    ```

1. このアクションの構成が完了したので、左を向いている2つの山括弧(«)を選択してパネルを折りたたみ、アクションから終了しましょう。

    ![Collapse action panel](assets/3.1_36_CollapseAction.png)

1. 次に、**Sends a prompt to the specified copilot for processing** を選択し、このアクションを条件の _True_ パスの **Upload Resume File** アクションの下にドラッグアンドドロップします。

    ![Drag and drop action in True path](assets/3.1_37_DragAndDropAction.png)

1. **Sends a prompt to the specified copilot for processing** を選択して構成します。

    ![Select action](assets/3.1_38_SelectAction.png)

1. **Body/message** フィールドで、すべてのフィールドコンテンツを選択してクリア/削除します。

    ![Clear Body parameter](assets/3.1_39_ClearBodyParameter.png)

1. 次のテキストを **Body/message** フィールドにコピーして貼り付け、`RESUME ID PLACEHOLDER` をハイライトします。

    ```text
    Send [ResumeId (text)] = "RESUME ID PLACEHOLDER" and [ResumeTitle (text_1)] = "RESUME TITLE PLACEHOLDER" and [ResumeNumber (text_2)]= "RESUME NUMBER PLACEHOLDER" to the Tool "Notify Teams Applicant channel" in the child agent "Application Intake Agent"
    ```

    ![Replace Resume ID Placeholder text](assets/3.1_40_ReplaceResumeIDPlaceholder.png)

1. 右側の **lightning bolt icon** を選択します。

    `resume` を検索し、_Add a new row Dataverse_ アクションから **Resume** パラメータを選択します。これには、作成された Resume 行の `ID` 値が含まれています。

    **Add** を選択します。

    ![Select Resume parameter](assets/3.1_41_SelectResumeParameter.png)

1. `RESUME TITLE PLACEHOLDER` をハイライトします。右側の **lightning bolt icon** を選択します。

    `title` を検索し、_Add a new row Dataverse_ アクションから **Resume Title** パラメータを選択します。これには、作成された Resume 行の `resume title` 値が含まれています。

    **Add** を選択します。

    ![Select Resume parameter](assets/3.1_42_SelectResumeTitleParameter.png)

1. `RESUME NUMBER PLACEHOLDER` をハイライトします。右側の **lightning bolt icon** を選択します。

      `resume number` を検索し、_Add a new row Dataverse_ アクションから **Resume Number** パラメータを選択します。これには、作成された Resume 行の `Resume Number` 値が含まれています。

    **Add** を選択します。

    ![Select Resume parameter](assets/3.1_43_SelectResumeNumberParameter.png)

1. このアクションとエージェントフローの構成が完了しました 🙌🏻 素晴らしい仕事です! 次に、**Save** を選択してイベントトリガーフローを保存しましょう。

    ![Save](assets/03_saveTriggerFlow.png)

1. 次に、エージェントフローの詳細を編集する必要があります。**Back** を選択します。

    ![Select Back](assets/3.1_45_Back.png)

1. **Details** セクションで **Edit** を選択し、**Plan** を **Copilot Studio** オプションに更新します。

    > [!NOTE]
    > プランを Copilot Studio に変換すると、Copilot Studio でイベントトリガーフローを管理し、Power Automate の請求ではなく Copilot Studio の容量を消費できるようになります。

    **Save** を選択します。

    ![Change Copilot Studio plan](assets/3.1_46_ChangePlanDetails.png)

1. Copilot Studio プランに切り替えることを確認するモーダルが表示されます。**Confirm** を選択します。

    ![Confirm Copilot Studio plan change](assets/3.1_47_ConfirmCopilotStudioPlan.png)

1. プランが **Copilot Studio** に更新されました。エージェント用にイベントトリガーフローを公開する必要があるため、**Edit** を選択します。

    ![Edit flow](assets/3.1_48_PlanChangedAndEdit.png)

1. **Publish** を選択します。

    ![Publish](assets/3.1_49_Publish.png)

    万歳! イベントトリガーフローが公開されました 😃

    ![Published](assets/3.1_50_Published.png)

子**Intake Application Agent** によって呼び出される新しいエージェントフローの作成に進みましょう。

### ラボ 4.2 - アダプティブカードを使用して Teams チャネルに通知する

次に、子**Intake Application Agent** 用の新しいエージェントフローを作成します。このフローは、イベントトリガーによって渡された値を使用して、Teams チャネルにアダプティブカードを投稿します。このアダプティブカードは、自動的にアップロードされた PDF について HR 採用チームにアラートを送信し、レビューできるようにします。

始めましょう!

1. **Hiring Agent** で **Agents** タブを選択し、**Application Intake Agent** を選択します

    ![Select Application Intake Agent](assets/03_selectAppIntakeAgent.png)

1. **Tools** までスクロールダウンし、**+ Add** を選択します。

    ![Add Tool](assets/03_addToolHiring.png)

1. **Add tool** モーダルが表示されます。**+ New tool** を選択します。

    ![Select New Tool](assets/03_newToolbtn.png)

1. **Agent flow** を選択します。

    ![Select Agent flow](assets/03_agentflowselect.png)

1. **agent flow designer** が次にロードされます。**When an agent calls the flow** トリガーで、**+ Add an input** を選択します。

    ![Select add an input](assets/3.2_05_SelectAddAnInput.png)

1. ユーザー入力のタイプとして **Text** を選択します。

    ![Select Text](assets/3.2_06_SelectText.png)

1. 入力テキストフィールドに、入力パラメータ名として次のようにコピーして貼り付けます。

    ```text
    ResumeId
    ```

    ![ResumeId input](assets/3.2_07_ResumeIdInput.png)

1. 同じステップを繰り返して、2番目のテキスト入力を追加します。入力パラメータ名として次のようにコピーして貼り付けます。

    ```text
    ResumeTitle
    ```

    ![ResumeTitle input](assets/3.2_08_ResumeTitleInput.png)

1. 同じステップを繰り返して、3番目のテキスト入力を追加します。入力パラメータ名として次のようにコピーして貼り付けます。

    ```text
    ResumeNumber
    ```

    ![ResumeNumber input](assets/3.2_09_ResumeNumberInput.png)

1. [Recruit](../../recruit/08-add-adaptive-card/index.md#81-create-a-new-topic-with-an-adaptive-card-for-user-to-submit-their-request)で、エージェント用のトピック内にアダプティブカードを追加した方法を覚えていますか? 今回は、エージェントフロー内にアダプティブカードを追加します。次に、Teams チャネルにアダプティブカードを投稿する別のアクションをエージェントフローに追加します。

    トリガーの下の **+ icon** を選択します。

    ![Add new action](assets/3.2_10_AddNewAction.png)

1. **Microsoft Teams post** を検索し、**Post card in a chat or channel** アクションを選択します。

    ![Select post card in a chat or channel action](assets/3.2_11_SelectPostCardInAChatOrChannel.png)

1. サインインしているユーザーアカウントで Microsoft Teams への接続参照を作成する必要があります。**Sign in** を選択します。

    ![Select sign in](assets/3.2_12_SignInToCreateConnectionReference.png)

1. ユーザーアカウントを選択し、**Allow access** を選択します。

    ![Select Allow access](assets/3.2_13_AllowAccess.png)

1. 次の入力パラメータに従って構成します:

    | Parameter | How to Set | Details |
    |----------|------------|---------|
    | **Post as** | Dropdown | `Flow bot` オプションを選択 |
    | **Post in** | Dropdown | `Channel` オプションを選択 |
    | **Team** | Dropdown | このラボ演習を完了する目的で、環境内にアクセス可能なチームを選択 |
    | **Team** | Dropdown | このラボ演習を完了する目的で、環境内にアクセス可能なチャネルを選択 |

    ![Configure input parameters](assets/3.2_14_ConfigureParameters.png)

1. 次に、**Adaptive Card** フィールドを構成します。**Adaptive Card** フィールドを選択します。

    ![Select Adaptive Card field](assets/3.2_15_SelectAdaptiveCardParameter.png)

1. [Resume Table Updated JSON ファイル](https://raw.githubusercontent.com/microsoft/agent-academy/main/docs/operative/04-automate-triggers/assets/3.2_ResumeTableUpdated.json)を開き、その内容全体をコピーして、Adaptive Card フィールドに貼り付けます。

    ![Copy and paste JSON](assets/3.2_16_JSON.png)

1. [Recruit](../../recruit/08-add-adaptive-card/index.md#81-create-a-new-topic-with-an-adaptive-card-for-user-to-submit-their-request)で行ったのと同様に、JSON ペイロード内の既存の値を実際の値または動的コンテンツに置き換えます。

    まず、`selectAction` プロパティ内の `url` プロパティの URL を更新しましょう。この URL は、**Hiring Hub** モデル駆動型アプリの Resumes システムビューの URL に置き換えられます。これにより、採用担当者がアクションを選択して、モデル駆動型アプリの Resumes システムビューに誘導されます。

    現在の URL 値をハイライトして削除します。

    ![Select URL value](assets/3.2_17_SystemViewURL.png)

1. **Hiring Hub** モデル駆動型アプリで、左側のメニューを使用して **Resumes** システムビューに移動し、URL をコピーします。次に、エージェントフローに戻り、コピーした URL を `selectAction property` 内の **url** プロパティに貼り付けます。

    ![Copy Resumes system view URL](assets/3.2_18_CopyResumesSystemViewURL.png)

1. 次のように表示されるはずです。黄色でハイライトされているのは、**Hiring Hub** モデル駆動型アプリの環境詳細です。

    | Parameter | Value | Explanation |
    |----------|------------|---------|
    | **Organization URI** | GUID | Dataverse/Dynamics 365 環境組織 URL |
    | **appid** | GUID | 特定のモデル駆動型アプリを開くために、appid または appname のクエリパラメータが使用されます。この場合、appid が使用されます |
    | **viewid** | GUID | ビューの id であるクエリパラメータ |

    ![Paste URL](assets/3.2_19_PasteURL.png)

1. 次に、いくつかのプロパティに動的コンテンツ値を追加します。イベントトリガーによって自律的に作成された行の Resume Number 参照を表示するテキストから始めましょう。

      **panel** アイコンを選択して、アクションパネルをロードします。

    ![Select panel icon](assets/3.2_20_SelectPannelIcon.png)

1. `RESUME NUMBER PLACEHOLDER` の `text` プロパティが表示される行までスクロールダウンします。プレースホルダー値をハイライトして削除します。

    ![Delete placeholder](assets/3.2_21_DeleteResumeNumberPlaceholder.png)

1. 二重引用符の間をクリックし、右側の **lightning bolt icon** または **fx icon** を選択します。

      **Dynamic Content** タブで **ResumeNumber** パラメータを選択し、**Add** を選択します。

    ![SAdd ResumeNumber parameter](assets/3.2_22_SelectResumeNumberParameter.png)

1. **ResumeNumber** パラメータが `text` プロパティに動的コンテンツとして追加されます。

    ![ResumeNumber dynamic content](assets/3.2_23_ResumeNumberDynamicContent.png)

1. `RESUME NAME PLACEHOLDER` についても同じステップを繰り返します。`RESUME NAME PLACEHOLDER` の `text` プロパティが表示される行までスクロールダウンします。プレースホルダー値をハイライトして削除します。

    ![Resume Name Placeholder](assets/3.2_24_ResumeNamePlaceholder.png)

1. 二重引用符の間をクリックし、右側の **lightning bolt icon** または **fx icon** を選択します。

      **Dynamic Content** タブで **ResumeTitle** パラメータを選択し、**Add** を選択します。

    ![SAdd ResumeNumber parameter](assets/3.2_25_SelectResumeTitleParameter.png)

1. **ResumeTitle** パラメータが `text` プロパティに動的コンテンツとして追加されます。

    ![ResumeNumber dynamic content](assets/3.2_26_ResumeTitleDynamicContent.png)

1. 採用担当者が履歴書をレビューすべき期限を表す **Due Date** 値についても同じステップを繰り返します。`May 21, 2023` の `text` プロパティが表示される行までスクロールダウンします。

    ![Select Allow access](assets/3.2_27_DueDatePlaceholder.png)

1. この日付プレースホルダー値を削除し、二重引用符の間をクリックします。

    ![Delete](assets/3.2_28_DeleteDueDatePlaceholder.png)

1. 右側の **lightning bolt icon** または **fx icon** を選択し、**Function** タブで次の式を入力して、**Add** を選択します。

    ```text
    addDays(utcNow(), 3, 'MMM dd, yyyy')
    ```

    この式は2つの関数を利用します。

    | Function | Explanation |
    |----------|------------|
    | **addDays** | 指定された日付に指定された日数を追加し、結果の日付を文字列形式で返します |
    | **utcNow** | 協定世界時(UTC)形式の現在の日付と時刻を文字列として返します。 |

    utcNow 値については、日付を月と日、その後に年としてフォーマットしています。

    ![Expression Due Date](assets/3.2_29_01_ExpressionDueDate.png)

    式が `text` プロパティに追加されます。

    ![Expression Due Date](assets/3.2_29_02_ExpressionDueDate.png)

1. 最後に、JSON ペイロードの下部にある `actions` 配列プロパティ内の `url` プロパティの URL を更新します。この現在のプレースホルダー URL は、**Hiring Hub** モデル駆動型アプリの Resume 行の URL に置き換えられます。これにより、採用担当者がアダプティブカードの `Action.OpenURL` アクションを選択して、モデル駆動型アプリの Resume に誘導されます。

    ![Delete View Resume URL placeholder](assets/3.2_30_ViewResumeURLPlaceholder.png)

1. **Hiring Hub** モデル駆動型アプリで、左側のメニューを使用して **Resumes** システムビューの行を開きます。Resume 行がモデル駆動型アプリでフォームとしてロードされます。

    Resume 行の URL をコピーします。

    ::: details 終了/閉じた場合に Hiring Hub モデル駆動型アプリに戻る方法
    1. [https://make.powerapps.com](https://make.powerapps.com) にアクセスし、これらのラボ演習に使用している開発者環境にいることを確認します。そうでない場合は切り替えます。

        ![Browse to make.powerapps.com](assets/3.2_31_Note_01_BrowseToURL.png)

    1. 左側のメニューペインで **Apps** を選択し、**Hiring Hub** モデル駆動型アプリで **Play** アイコンを選択してブラウザにロードします。

        ![Select Hiring Hub model-driven app](assets/3.2_31_Note_02_HiringHubApp.png)
    :::

    ![Copy Resume row URL](assets/3.2_31_CopyResumeURL.png)

1. 次に、エージェントフローに戻り、現在のプレースホルダー URL 値をハイライトして削除します。

    ![Delete Resume row URL placeholder](assets/3.2_32_SelectResumeURLPlaceHolder.png)

1. 次に、コピーした URL を `url property` 内の **url** プロパティに貼り付けます。

    ![Paste the copied Resume row URL](assets/3.2_33_PasteResumeRowURL.png)

1. 次のように表示されるはずです。最後の `GUID` id 値を削除します。これを動的コンテンツ - **ResumeId** パラメータに置き換えます。

    ![Delete View Resume URL placeholder](assets/3.2_34_DeleteViewResumePlaceholderURL.png)

1. 右側の **lightning bolt icon** または **fx icon** を選択します。

    **Dynamic Content** タブで **ResumeId** パラメータを選択し、**Add** を選択します。

    ![ResumeId parameter](assets/3.2_35_ResumeIdParameter.png)

1. **ResumeId** が動的コンテンツとして追加されます。黄色でハイライトされている次のものは、**Hiring Hub** モデル駆動型アプリの環境詳細です。

     | Parameter | Value | Explanation |
     |----------|------------|---------|
     | **Organization URI** | GUID | Dataverse/Dynamics 365 環境組織 URL |
     | **appid** | GUID | 特定のモデル駆動型アプリを開くために、appid または appname のクエリパラメータが使用されます。この場合、appid が使用されます |
     | **id** | GUID | Resume 行の id であるクエリパラメータ |

    ![ResumeId dynamic content](assets/3.2_36_ResumeIdDynamicContent.png)

1. **Post card in a chat or channel** アクションの構成が完了しました 👏🏻 **x** アイコンを選択して、アクション構成パネルから終了します。

    ![Close panel](assets/3.2_37_CloseActionPanel.png)

1. 最後に、最後のアクション **Respond to the agent** を構成して、エージェントにテキストを送り返して処理を終了します。

      **Respond to the agent** アクションで、**+Add an output** を選択します。

    ![Select Add an output](assets/3.2_38_AddAnOutput.png)

1. 出力のタイプとして **Text** を選択します。

    ![Select test as the type output](assets/3.2_39_SelectText.png)

1. 出力の名前として次のように入力します: ```EndConversation```

    ![End Conversation Output](assets/3.2_40_EndConversationOutput.png)

1. 出力の値として次のように入力します。

    ```text
    Finished
    ```

    ![End Conversation Output value](assets/3.2_41_EndConversationOutputValue.png)

1. エージェントフローの構成が完了しました。**Save draft** を選択してエージェントフローを保存します。保存されると確認メッセージが表示されます。

    ![Save draft](assets/3.2_42_SaveDraft.png)

1. エージェントフローを公開する前に、エージェントフローの詳細を更新する必要があります。**Overview** タブを選択し、**Edit** を選択します。

    flow name フィールドに次のように入力します。

    ```text
    Notify Teams Applicant channel
    ```

    その後、**Refresh** アイコンを選択して、AI を使用してエージェントフローの説明を更新します。

    次に **Save** を選択して、エージェントフローの更新された詳細を保存します。

    ![Edit and save details](assets/3.2_43_EditDetails.png)

1. **Designer** タブに戻り、**Publish** を選択してエージェントフローを公開します。保存されると確認メッセージが表示されます。

    ![Publish agent flow](assets/3.2_44_PublishAgentFlow.png)

1. エージェントフローを **Application Intake Agent** のツールとして追加する必要があります。**Hiring Agent** に戻り、**Agents** タブを選択してから、**Application Intake Agent** を選択します。

    ![Select Application Intake Agent](assets/3.2_45_ApplicationIntakeAgent.png)

1. エージェントの **Details** セクションで、**Description** フィールドを更新します。次のようにコピーして、説明テキストの最後に貼り付けます。

    ```text
    and also notifies the Teams Applicant channel
    ```

    ![Update Agent Description](assets/3.2_46_UpdateAgentDescription.png)

1. 次に、エージェントフローをツールとして追加します。**tools** セクションまでスクロールダウンし、**+ Add** を選択します。

    ![Select Add](assets/3.2_47_AddTools.png)

1. **Flow** タブを選択し、先ほど作成したエージェントフロー **Notify Teams Applicant Channel** を選択します。

    ![Select agent flow](assets/3.2_48_NotifyTeamsApplicantChannelAgentFlow.png)

1. 次に **Add and configure** を選択します。

    ![Select Add and configure](assets/03_addAndConfig.png)

1. **Inputs** セクションでは、エージェントフローで先ほど構成した3つの入力が表示されます。デフォルトでは、**Fill using** 構成は **Dynamically fill with AI** に設定されています。イベントトリガー(最後のアクション **Sends a prompt to the specified copilot for processing** - これは **ラボ 4.1 - メールで受信した履歴書の Dataverse への自動アップロード**のステップ 38 - 44 です)のプロンプトには、AI が抽出するパラメータ値が含まれているため、この設定をそのまま保持します。

    ![Tool agent flow inputs](assets/3.2_50_Inputs.png)

1. ツールが **Application Intake Agent** に追加されたので、エージェントの指示を更新する必要があります。**back arrow** アイコンを選択して、エージェントのリストに戻ります。

    ![Select back arrow icon](assets/3.2_51_SelectBack.png)

1. **Hiring Agent** の **Agents** タブで **Application Intake Agent** を選択します。

    ![Select Application Intake Agent](assets/3.2_52_SelectApplicationIntakeAgent.png)

1. **Instructions** フィールドで、`2.Post-Upload` 指示の後に新しい行を入力します。次の指示をコピーして貼り付けます。

    ```text
    Process for Resume Upload via Email
    1. When you receive a message, **Send [ResumeId (text)] = "1680265f-5793-f011-b41b-7c1e525be9f7" and [ResumeTitle (text_1)] = "TAYLOR TESTPERSON (FICTITIOUS).pdf" and [ResumeNumber (text_2)]= "R01026" to the Tool "Notify Teams Applicant channel"** in the child agent "Application Intake Agent", call [AGENT FLOW PLACEHOLDER]
    ```

    ![Update instructions of Application Intake Agent](assets/3.2_53_PasteCopiedInstructions.png)

1. `[AGENT FLOW PLACEHOLDER` テキストをハイライトします。

    ![Highlight placeholder](assets/3.2_54_HighlightPlaceholder.png)

1. スラッシュ文字 `/` を入力し、**Notify Teams Applicant Channel** ツールを選択します。

    ![Select Notify Teams Applicant Channel tool](assets/3.2_55_NotifyTeamsApplicatnChannelTool.png)

1. イベントトリガーの最後のアクション(**Sends a prompt to the specified copilot for processing**)がパラメータ値を含むプロンプトをエージェントに送り返した後、エージェントフローが **Application Intake Agent** によって指示に従って呼び出されるようになります。

    **Save** を選択して、**Application Intake Agent** の更新された指示を保存します。

    ![Select Save](assets/3.2_56_Save.png)

1. エージェントが保存されると、指示が更新されます。

    ![Instructions updated](assets/3.2_57_InstructionsUpdated.png)

1. 次に、**Hiring Agent** を **Publish** する必要があります。右上の **Publish** を選択し、表示される _Publish this agent modal_ で **Publish** を選択します。

    ![Publish Hiring Agent](assets/3.2_58_PublishAgent.png)

1. 公開されると、エージェントが公開されたことを確認するメッセージが表示されます。

    ![Confirmation message](assets/3.2_59_AgentPublished.png)

これでエージェントをテストできます!

### ラボ 4.3 - イベントトリガーのテスト

1. イベントトリガーを実行するには、Resume pdf ファイルを添付したメールを送信する必要があります。Outlook で新しいメールメッセージを作成します。

     | Email Component | Details |
     |----------|------------|
     | **To recipient** | サインインしているユーザーアカウントを値として使用 |
     | **File attachment** | [TAYLOR TESTPERSON (FICTITIOUS)](https://raw.githubusercontent.com/microsoft/agent-academy/main/docs/operative/test-data/resumes/TAYLOR%20TESTPERSON%20(FICTITIOUS).pdf) ファイルをアップロード  |
     |**Subject**| Job Application|
     |**Body** | 以下をメールの本文としてコピーして貼り付けます  |

    ```text
    Dear Hiring Manager,

    I am writing to express my interest in the Senior Power Platform Engineer position at your organization. With over nine years of experience delivering secure and scalable solutions on Microsoft cloud platforms, I am confident in my ability to contribute effectively to your team.

    In my most recent role as Lead Power Platform Engineer, I developed an automated resume-intake pipeline, reducing manual triage and improving searchability. I have delivered HR case management applications, introduced solution-aware flows, and implemented PR checks to enhance deployment lead times. My expertise includes Power Apps, Power Automate, Power Pages, Dataverse, and a range of Microsoft 365 services, as well as integration with Graph/REST APIs and Azure Functions.

    Previously, I developed Teams approvals with adaptive cards, cutting approval times to the same day, and created robust error-handling frameworks. My background also includes migrating legacy workflows to Power Automate and building self-service portals adopted by hundreds of employees.

    I hold a B.Sc. in Computer Science and am certified as a Power Platform Developer (PL-400) and Solution Architect (PL-600). I am also passionate about mentoring and have volunteered with local maker groups.

    Please find my CV attached for your consideration. I would welcome the opportunity to discuss how my skills and experience align with your needs.

    Thank you for your time and consideration.

    Kind regards,
    Taylor Testperson
    ```

    作成したらメールを**送信**します。

    ![Compose email with PDF file attachment](assets/3.3_01_ComposeEmailWithAttachment.png)

1. イベントトリガーフローの [Power Automate メーカーポータル](https://make.powerautomate.com/)で、**Refresh** アイコンを選択して、送信されたメールで成功したフロー実行を表示します。

    ![Select refresh icon to view flow run](assets/3.3_02_FlowRun.png)

1. Copilot Studio の **Hiring Agent** に戻り、**Activity** タブを選択します。

    ![Select Activity tab](assets/3.3_03_SelectActivity.png)

1. **Activity** タブがロードされ、**Hiring Agent** のすべてのアクティビティが表示されます。**Automated** という名前の値を持つアクティビティがあり、ステータスは **Complete** です。このアクティビティは、イベントトリガーと呼び出されたエージェントフローを表します。

    ![Activity completed](assets/3.3_04_StatusComplete.png)

1. アクティビティを選択し、アクティビティマップでイベントトリガーを選択します。右側のパネルに、プロンプト内の入力パラメータに、作成された **Dataverse** 行からの `Resume Id`、`Resume Title`、および `Resume Number` パラメータ値が含まれていることに注目してください。これは、**ラボ 4.1 - メールで受信した履歴書の Dataverse への自動アップロード**のステップ 38 - 44 で先ほど構成した動的コンテンツ値からのものです。

    ![Event trigger](assets/3.3_05_EventTrigger.png)

1. **Hiring Hub** モデル駆動型アプリに戻り、**Resumes system view** で **Refresh** を選択してビューを更新します。メールで送信された履歴書用に新しく作成された行がリストされます。これはイベントトリガーを通じて作成されたためです。

    ![Resume row created](assets/3.3_06_ResumeRowCreated.png)

1. Copilot Studio に戻り、アクティビティマップの **Application Intake Agent** 内で **Notify Teams Applicant Channel** エージェントフローを選択します。右側のパネルに、入力に Dataverse 行からの値があることに注目してください。これは、新しく作成された Dataverse 行からのパラメータ値を含むイベントトリガーの最後のアクション(**Sends a prompt to the specified copilot for processing**)によって送信されたプロンプトからのものです。これが、イベントトリガーからエージェントフローにパラメータ値を渡す方法です。

    ![Select agent flow](assets/3.3_07_NotifyTeamsApplicantChannel.png)

1. 最後に、**Microsoft Teams** のチャネルに投稿されたアダプティブカードを見てみましょう。チャネルには、Dataverse で新しく作成された Resume 行に関する情報を表示するアダプティブカードが表示されます。アダプティブカードの先頭にあるハイパーリンクにカーソルを合わせると、JSON(**ラボ 4.2 - アダプティブカードを使用して Teams チャネルに通知する**のステップ 15 - 19)ペイロードで先ほど構成した Resumes システムビュー URL であることに注目してください。

    ![Adaptive Card Resume Table system view URL](assets/3.3_08_AdaptiveCardResumeTableURL.png)

1. ハイパーリンクを選択すると、ブラウザの **Hiring Hub** モデル駆動型アプリの Resumes システムビューに誘導されます。

    ![Resume system view in Hiring Hub model-driven app](assets/3.3_09_ResumeTableSystemView.png)

1. Microsoft Teams のチャネルに投稿されたアダプティブカードに戻ります。今度は、アダプティブカードの `Action.OpenURL` アクションである **View Resume** にカーソルを合わせます。JSON(**ラボ 4.2 - アダプティブカードを使用して Teams チャネルに通知する**のステップ 30 - 36)ペイロードで先ほど構成した Resumes 行の URL であることに注目してください。

    ![Adaptive Card Resume row URL](assets/3.3_10_AdaptiveCardResumeRowURL.png)

1. アクションを選択すると、ブラウザの **Hiring Hub** モデル駆動型アプリの Resume 行フォームに誘導されます。

    ![Resume row in Hiring Hub model-driven app](assets/3.3_11_ResumeRow.png)

## ✅ ミッション完了

おめでとうございます! 👏🏻 素晴らしい仕事です、Operative。

✅ イベントトリガー: Dataverse パラメータ値をエージェントフローに渡すイベントトリガーを作成しました。
✅ エージェントフローを構築: Dataverse パラメータ値を使用して、Microsoft Teams のチャネルにアダプティブカードを投稿し、HR 採用チームにアラートを送信しました。
✅ 子エージェント指示を更新: イベントトリガーが完了したらフローを呼び出すようにしました。

これにより、**Hiring Agent** は、メールの添付ファイルとして履歴書が受信されるたびに自律的に動作し、手動レビューのために HR 採用チームに通知できるようになります。

これで **ラボ 04 - 候補者応募メールの自動化** は終了です。下のリンクを選択して次のミッションに進んでください。

⏭️ ミッション [**Understanding Agent Models and Response Formatting**](../05-model-selection/index.md) に進む

## 📚 戦術リソース

📖 [Make your agent autonomous in Copilot Studio](https://learn.microsoft.com/training/modules/autonomous-agents-online-workshop/?WT.mc_id=power-188561-ebenitez)

📖 [Add an event trigger](https://learn.microsoft.com/microsoft-copilot-studio/authoring-trigger-event?WT.mc_id=power-188561-ebenitez)

📖 [Use agent flows with your agent](https://learn.microsoft.com/microsoft-copilot-studio/advanced-flow?WT.mc_id=power-188561-ebenitez)

📖 [Power Automate triggers introduction](https://learn.microsoft.com/power-automate/triggers-introduction?WT.mc_id=power-188561-ebenitez)

📖 [Using Power Automate flows with agents](https://learn.microsoft.com/microsoft-copilot-studio/advanced-flow-create?WT.mc_id=power-188561-ebenitez)

📖 [Data loss prevention for Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention?WT.mc_id=power-188561-ebenitez)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/operative/04-automate-triggers" alt="Analytics" />
