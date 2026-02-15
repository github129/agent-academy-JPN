---
prev:
  text: 'Authoring Agent Instructions'
  link: '/operative/02-agent-instructions'
next:
  text: 'Add Event Triggers'
  link: '/operative/04-automate-triggers'
---

# 🚨 ミッション 03: マルチエージェントシステム

## 🕵️‍♂️ コードネーム: `OPERATION SYMPHONY`

> **⏱️ 作戦時間:** `~45分`

## 🎯 ミッション概要

エージェント、お帰りなさい。ミッション 01 では、メインの Hiring Agent を構築し、採用ワークフローを管理するための強固な基盤を確立しました。しかし、1つのエージェントでできることには限界があります。

あなたに課せられたミッションは **Operation Symphony** です。これは、単一のエージェントを**マルチエージェントシステム**に変革するミッションです。つまり、複雑な採用課題を処理するために連携する専門エージェントのチームを編成します。これは、単独のオペレーターから専門タスクフォースを指揮するへのアップグレードと考えてください。

オーケストラのように、各演奏者が完璧なハーモニーで自分のパートを演奏するのと同じように、既存の Hiring Agent に2つの重要な専門家を追加します。1つは履歴書を自動的に処理する Application Intake Agent、もう1つは包括的な面接資料を作成する Interview Prep Agent です。これらのエージェントは、メインのオーケストレーターの下でシームレスに連携します。

## 🔎 目標

このミッションでは、次のことを学びます:

1. **子エージェント**と**接続エージェント**をいつ使用するか
1. スケールする**マルチエージェントアーキテクチャ**の設計方法
1. 焦点を絞ったタスクのための**子エージェント**の作成
1. エージェント間の**通信パターン**の確立
1. Application Intake Agent と Interview Prep Agent の構築

## 🧠 接続エージェントとは?

Copilot Studio では、単一のモノリシックなエージェントの構築に制限されていません。**マルチエージェントシステム** - 複雑なワークフローを処理するために連携する専門エージェントのネットワークを作成できます。

実際の組織のように考えてください。1人がすべてをこなすのではなく、特定のタスクに優れた専門家が必要に応じて協力します。

### マルチエージェントシステムが重要な理由

- **スケーラビリティ:** 各エージェントは、異なるチームによって独立して開発、テスト、保守できます。
- **専門化:** エージェントは得意なことに集中できます。データ処理用、ユーザーインタラクション用、意思決定用など。
- **柔軟性:** エージェントを組み合わせたり、プロジェクト間で再利用したり、システムを段階的に進化させたりできます。
- **保守性:** あるエージェントへの変更が必ずしも他のエージェントに影響を与えないため、更新がより安全で簡単になります。

### 実例: 採用プロセス

採用ワークフローを考えてみましょう - 複数のエージェントが次の責任を持って連携する可能性があります:

- **履歴書の受付**には、ドキュメント解析とデータ抽出スキルが必要
- **スコアリング**には、候補者の履歴書を評価し、職務要件とマッチングすることが含まれる
- **面接準備**には、候補者の適合性について深い推論が必要
- **候補者とのコミュニケーション**には、共感的なコミュニケーション能力が必要

これらすべての異なるスキルを処理しようとする1つの巨大なエージェントを構築するのではなく、各領域に特化したエージェントを作成し、それらを連携させることができます。

## 🔗 子エージェントと接続エージェント: 主な違い

Copilot Studio は、マルチエージェントシステムを構築する2つの方法を提供しており、それぞれに明確な使用例があります:

### ↘️ 子エージェント

子エージェントは、メインエージェント内に存在する**軽量な専門家**です。同じ部門内の専門チームと考えてください。

#### 主要な技術的詳細

- 子エージェントは親エージェント内に存在し、単一の構成ページを持ちます。
- ツールとナレッジは**親に保存**されますが、子エージェントに「利用可能」として構成されます。
- 子エージェントは親エージェントの**トピックを共有**します。トピックは子エージェントの指示で参照できます。
- 子エージェントは**個別の公開を必要としません** - 作成されると親エージェント内で自動的に利用可能になります。これにより、親エージェントと子エージェントへの変更を**同じ共有ワークスペース**で実行できるため、テストが簡単になります。

#### 子エージェントを使用する場合

- 単一のチームがソリューション全体を管理する
- ツールとナレッジをサブエージェントに論理的に整理したい
- エージェントごとに個別の認証やデプロイが不要
- エージェントを個別に公開したり、独立して使用したりしない
- 複数のソリューション間でエージェントを再利用する必要がない

**例:** 次の子エージェントを持つ IT ヘルプデスクエージェント:

- パスワードリセット手順
- ハードウェアトラブルシューティング
- ソフトウェアインストールガイド

### 🔀 接続エージェント

接続エージェントは、メインエージェントが協力できる**完全に独立したエージェント**です。プロジェクトで協力する別の部門と考えてください。

#### 主要な技術的詳細

- 接続エージェントは**独自のトピック**と会話フローを持ちます。独自の設定、ロジック、デプロイライフサイクルで独立して動作します。
- 接続エージェントは、他のエージェントに追加して使用する前に**公開する必要があります**。
- テスト中、接続エージェントへの変更は、呼び出し元のエージェントで使用する前に公開する必要があります。

#### 接続エージェントを使用する場合

- 複数のチームが異なるエージェントを独立して開発・保守する
- エージェントが独自の設定、認証、デプロイチャネルを必要とする
- エージェントごとに独立したアプリケーションライフサイクル管理(ALM)で、エージェントを個別に公開・保守したい
- エージェントを複数のソリューション間で再利用可能にしたい

**例:** 次に接続する顧客サービスシステム:

- 財務チームが保守する個別の請求エージェント
- 製品チームが保守する個別の技術サポートエージェント
- 運用チームが保守する個別の返品エージェント

> [!TIP]
> 両方のアプローチを組み合わせることができます! たとえば、メインエージェントが他のチームからの外部エージェントに接続しながら、専門的な内部タスク用の独自の子エージェントを持つことができます。

## 🎯 マルチエージェントアーキテクチャパターン

マルチエージェントシステムを設計する際、エージェントの相互作用に基づいていくつかのパターンが出現します:

| パターン           | 説明                                                                                                                                                         | 最適な用途                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **ハブアンドスポーク** | メインのオーケストレーターエージェントが複数の専門エージェントを調整します。オーケストレーターがユーザーとのやり取りを処理し、タスクを子エージェントまたは接続エージェントに委任します。 | 1つのエージェントが専門タスクを調整する複雑なワークフロー                                |
| **パイプライン**      | エージェントが作業を順次次のエージェントに渡し、次の段階に渡す前にそれぞれが価値を追加します。                                                             | 応募処理などの線形プロセス(受付 -> スクリーニング -> 面接 -> 決定)    |
| **協調的** | エージェントが同じ問題の異なる側面について同時に作業し、コンテキストと結果を共有します。                                                          | 複数の視点や専門分野を必要とする複雑な分析                            |

> [!TIP]
> これらのパターンの2つ以上のハイブリッドになる場合もあります。

## 💬 エージェント通信とコンテキスト共有

エージェントが連携する際、効果的に情報を共有する必要があります。Copilot Studio でのこの仕組みは次のとおりです:

### 会話履歴

デフォルトでは、メインエージェントが子エージェントまたは接続エージェントを呼び出すと、**会話履歴**を渡すことができます。これにより、専門エージェントはユーザーが話していた内容について完全なコンテキストを得られます。

セキュリティまたはパフォーマンス上の理由でこれを無効にできます - たとえば、専門エージェントが完全な会話コンテキストを必要とせずに特定のタスクを完了するだけでよい場合などです。これは**データ漏洩**に対する良い防御になります。

### 明示的な指示

メインエージェントは、子エージェントまたは接続エージェントに**特定の指示**を与えることができます。たとえば:「この履歴書を処理して、シニア開発者の役割のスキルを要約してください。」

### 戻り値

エージェントは、呼び出し元のエージェントに構造化された情報を返すことができ、メインエージェントがその情報を後続のステップで使用したり、他のエージェントと共有したりできます。

### Dataverse 統合

より複雑なシナリオでは、エージェントは**Dataverse**または他のデータストアを通じて情報を共有でき、複数のインタラクション間で永続的なコンテキスト共有が可能になります。

## ↘️ 子エージェント: Application Intake Agent

マルチエージェント採用システムの構築を始めましょう。最初の専門家は **Application Intake Agent** です - 受信した履歴書と候補者情報を処理する責任を持つ子エージェントです。

```mermaid
---
config:
  layout: elk
  look: neo
---
flowchart TB
 subgraph People["People"]
    direction TB
        HiringManager["Hiring Manager"]
        Interviewers["Interviewers"]
  end
 subgraph Agents["Agents"]
    direction LR
        ApplicationIntakeAgent["Application Intake Agent<br>(Child)"]
        InterviewAgent["Interview Agent<br>(Connected)"]
        HRAgent["HR Agent"]
  end
    HiringManager -- Upload CV --> HRAgent
    HRAgent -- Upload Resume, Create Candidate, Match to Job Roles --> ApplicationIntakeAgent
    ApplicationIntakeAgent -- Create Resume, Upsert Candidate, Create Job Application --> Dataverse["Dataverse"]
    ApplicationIntakeAgent -- Store Resume file in file column --> Dataverse
    HiringManager -- Ask for summaries --> HRAgent
    Interviewers -- Request interview pack --> HRAgent
    HRAgent -- Generate interview pack and summarize data --> InterviewAgent
    InterviewAgent -- Read all Candidate, Resume, Job Roles, Evaluation Criteria Data --> Dataverse
     HiringManager:::person
     Interviewers:::person
     ApplicationIntakeAgent:::agent
     InterviewAgent:::agent
     HRAgent:::agent
     Dataverse:::data
    classDef person fill:#e6f0ff,stroke:#3b82f6,color:#0b3660
    classDef agent fill:#e8f9ef,stroke:#10b981,color:#064e3b
    classDef data  fill:#f3f4f6,stroke:#6b7280,color:#111827
```

### 🤝Application Intake Agent の責任

- インタラクティブチャット経由で提供された PDF から**履歴書の内容を解析**する(今後のミッションで、履歴書を自律的に処理する方法を学びます)。
- **構造化データを抽出**する(名前、スキル、経験、学歴)
- 資格とカバーレターに基づいて**候補者を職務にマッチング**する
- 後の処理のために**候補者情報を Dataverse に保存**する
- 同じ候補者を2回作成しないように**応募を重複排除**し、履歴書から抽出されたメールアドレスを使用して既存のレコードとマッチングする。

### ⭐ これが子エージェントであるべき理由

Application Intake Agent は次の理由から子エージェントとして完璧に適合します:

- ドキュメント処理とデータ抽出に特化している
- 個別の公開を必要としない
- 同じチームが管理する全体的な採用ソリューションの一部である
- 特定のトリガー(新しい履歴書の受信)に焦点を当て、Hiring Agent から呼び出される。

## 🔀 接続エージェント: Interview Prep Agent

2番目の専門家は **Interview Prep Agent** です - 包括的な面接資料の作成を支援し、候補者の回答を評価する接続エージェントです。

### 🤝 Interview Prep Agent の責任

- 会社情報、役割要件、評価基準を含む**面接パックを作成**する
- 特定の役割と候補者の経歴に合わせた**面接質問を生成**する
- ステークホルダーとのコミュニケーションのために職務と応募に関する**一般的な質問に答える**

### ⭐ これが接続エージェントであるべき理由

Interview Prep Agent は次の理由から接続エージェントとしてより適切に機能します:

- 人材獲得チームが複数の採用プロセスで独立して使用したい場合がある
- 面接のベストプラクティスと評価基準の独自のナレッジベースが必要
- 異なる採用マネージャーがチームの動作をカスタマイズしたい場合がある
- 外部職位だけでなく、内部職位にも再利用できる

## 🧪 ラボ 3.1: Application Intake Agent の追加

理論を実践に移す準備はできましたか? 既存の Hiring Agent に最初の子エージェントを追加しましょう。

### このミッションを完了するための前提条件

このミッションを完了するには:

- **[ミッション 01](../01-get-started/index.md) を完了**し、Hiring Agent を準備しておく必要があります

### 3.1.1 ソリューションのセットアップ

1. Copilot Studio 内で、左側のナビゲーションの Tools の下にある省略記号(...) を選択します。
1. **Solutions** を選択します。
    ![Select Solutions](./assets/2-select-solutions.png)
1. Operative ソリューションを見つけ、その横にある**省略記号(...)**を選択し、**Set preferred solution** を選択します。ポップアップするダイアログボックスで **Apply** を選択します。これにより、すべての作業がこのソリューションに追加されます。
    ![Set Preferred Solution](./assets/2-select-preferred-solution.png)

### 3.1.2 Hiring Agent エージェント指示の構成

1. Copilot Studio に**移動**します。右上の**環境ピッカー**で環境が選択されていることを確認します。

1. ミッション 01 から **Hiring Agent** を開きます

1. エージェントの **Overview** タブの **Instructions** セクションで **Edit** を選択します。

    ![Edit Instructions](./assets/02-editinstructions.png)

    指示入力に次の指示をコピーして貼り付けます:

    ```text
    You are the central orchestrator for the hiring process. You coordinate activities, provide summaries, and delegate work to specialized agents.
    ```

1. **Save** を選択します
    ![Hiring Agent Instructions](./assets/2-hiring-agent-instructions.png)

1. 画面右上の **Settings** ボタンを選択します

    ![Settings](./assets/02_settingsbtn.png)

1. ページを確認し、次の設定が適用されていることを確認します:

    | Setting | Value |
    | ------- | ----- |
    | Use generative AI orchestration for your agent's responses | **Yes** |
    | Deep Reasoning | **Off** |
    | Let other agents connect to and use this one | **On** |
    | Continue using retired models | **Off** |
    | Content Moderation | **Moderate** |
    | Collect user reactions to agent messages | **On** |
    | Use general knowledge | **Off** |
    | Use information from the Web | **Off** |
    | File uploads | **On** |
    | Code Interpreter | **Off** |

    ![Use Generative Orchestration](./assets/2-gen-orchestration.png)
    ![Moderation Setting](./assets/2-set-medium-moderation.png)

1. **Save** をクリックします

    ![Knowledge and Web settings](./assets/2-settings-knowledge-web.png)

1. 右上隅の **X** をクリックして設定メニューを閉じます

    ![Close settings](./assets/02_closesettings.png)

### 3.1.3 Application Intake 子エージェントの追加

1. Hiring Agent 内の **Agents** タブに**移動**し(ここで専門エージェントを追加します)、**Add** を選択します。

    ![Add Button](./assets/02_agentsadd.png)

1. **New child agent** を選択します。

    ![Add Child Agent](./assets/02_newchildagent.png)

1. エージェントに ```Application Intake Agent``` と**名前を付けます**

1. **When will this be used?** ドロップダウンで **The agent chooses** - Based on description を選択します。これらのオプションは、トピックに対して構成できるトリガーと似ています。

1. **Description** を次のように設定します:

    ```text
    Processes incoming resumes and stores candidates in the system
    ```

    ![Application Intake Agent Description](./assets/02_agentnamedesc.png)

1. **Advanced** を展開し、Priority を `10000` に設定します。これにより、後で Interview Agent がこのエージェントの前に一般的な質問に答えるために使用されるようになります。少なくとも1つの添付ファイルがあることを確認するなどの条件もここで設定できます。

    ![Priority](./assets/02_priority.png)

1. **Web Search** トグルが **Disabled** に設定されていることを確認します。これは、親エージェントが提供する情報のみを使用したいためです。

1. **Save** を選択します

    ![Web Search](./assets/02_websearchdisabled.png)

### 3.1.4 Resume Upload エージェントフローの構成

エージェントは、ツールまたはトピックを与えられなければ、アクションを実行できません。

*Upload Resume* ステップには、トピックではなく**エージェントフローツール**を使用しています。これは、この複数ステップのバックエンドプロセスには、確定的な実行と外部システムとの統合が必要だからです。トピックは会話ダイアログをガイドするのに最適ですが、エージェントフローは、ユーザーのインタラクションに依存せずに、ファイル処理、データ検証、データベースのアップサート(新規挿入または既存更新)を確実に処理するために必要な構造化された自動化を提供します。

1. Application Intake Agent ページ内の **Tools** セクションを見つけます。
   **重要:** これは親エージェントの Tools タブではなく、子エージェントの指示の下にスクロールダウンすると見つかります。

1. **+ Add** を選択します
   ![Add Tool](./assets/02_addtool.png)

1. **+ New tool** を選択します ![Add new tool](./assets/2-new-tool-2.png)

1. **Agent flow** を選択します。
    エージェントフローデザイナーが開きます。ここで履歴書アップロードロジックを追加します。
    ![Add Agent Flow](./assets/2-add-agent-flow.png)

1. **When an agent calls the flow** ノードを選択し、**+ Add an input** を選択します

    ![Add Input](./assets/02_flowaddinput.png)

1. 下の表にリストされている各パラメータの入力を追加します。表に示されているように適切な入力タイプを選択し、名前と説明の両方を必ず追加してください。エージェントが入力に何を入力するかを知るのに役立つため、説明を含めることが重要です。

    | Type | Name            | Description                                                                                                                                                   |
    | ---- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | File | ```Resume```    | ```The Resume PDF file```                                                                                                                                     |
    | Text | ```Message```   | ```Extract a cover letter style message from the context. The message must be less than 2000 characters.```                                                   |
    | Text | ```UserEmail``` | ```The email address that the Resume originated from. This will be the user uploading the resume in chat, or the from email address if received by email.```  |

    ![Configure input parameters](./assets/2-upload-resume-trigger.png)

1. when an agent calls the flow ノードの下の **+ アイコン**を選択し、`Dataverse add` を検索し、**Microsoft Dataverse** セクションの **Add a new row** アクションを選択します
    ![Add a new row node](./assets/02-dataverseaddaction.png)

    > [!NOTE]
    > アクションを追加した後、Dataverse への新しい接続を作成するように求められる場合があります。接続に任意の名前を入力し、追加をクリックしてその接続を作成します。

1. **Add a new row ノード**を選択し、表示されているようにタイトルを置き換えて、ノードに **Create Resume** という名前を付けます
    ![Rename node](./assets/02-renamecreateresume.png)

1. **Table name** を **Resumes** に設定し、**Show all** を選択して、すべてのパラメータを表示します。

    ![Show all](./assets/02_resumeshowall.png)

1. 次の**プロパティ**を設定します:

    | Property                 | How to Set                      | Details / Expression                                                                                                                                               |
    | ------------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
    | **Resume Title**         | Dynamic data (thunderbolt icon) | **When an agent calls the flow** → **Resume name**    Resume name が表示されない場合は、上記の Resume パラメータをデータ型として構成したことを確認してください。   |
    | **Cover letter**         | Expression (fx icon)            | `if(greater(length(triggerBody()?['text']), 2000), substring(triggerBody()?['text'], 0, 2000), triggerBody()?['text'])`                                            |
    | **Source Email Address** | Dynamic data (thunderbolt icon) | **When an agent calls the flow** → **UserEmail**                                                                                                                   |
    | **Upload Date**          | Expression (fx icon)            | `utcNow()`                                                                                                                                                         |

    ![Edit Properties](./assets/2-upload-resume-add-resume-props.png)

1. Create Resume ノードの下の **+ アイコン**を選択し、`Dataverse upload` を検索して、**Upload a file or an image** アクションを選択します。

    ![Upload select](./assets/02_dataverseupload.png)

   **重要:** Upload a file or an image to the selected environment アクションを選択しないように注意してください。

1. ノードに **Upload Resume File** という名前を付けます

1. 次の**プロパティ**を設定します:

    | Property         | How to Set                        | Details                                            |
    | ---------------- | --------------------------------- | -------------------------------------------------- |
    | **Content name** | Dynamic data (thunderbolt icon)   | When an agent calls the flow → Resume name         |
    | **Table name**   | Select                            | Resumes                                            |
    | **Row ID**       | Dynamic data (thunderbolt icon)   | Create Resume → See more → Resume                  |
    | **Column Name**  | Select                            | Resume PDF                                         |
    | **Content**      | Dynamic data (thunderbolt icon)   | When an agent calls the flow → Resume contentBytes |

    ![Set properties](./assets/2-upload-resume-upload-resume-file.png)

1. **Respond to the agent ノード**を選択し、**+ Add an output** を選択します。下の表で定義されているプロパティで出力を作成します:

     | Property        | How to Set                        | Details                                    |
     | --------------- | --------------------------------- | ------------------------------------------ |
     | **Type**        | Select                            | `Text`                                     |
     | **Name**        | Enter                             | `ResumeNumber`                             |
     | **Value**       | Dynamic data (thunderbolt icon)   | Create Resume → See More → Resume Number   |
     | **Description** | Enter                             | `The [ResumeNumber] of the Resume created` |

     ![Set Properties](./assets/2-upload-resume-return.png)

1. 右上の **Save draft** を選択します
     ![Save as draft](./assets/2-upload-resume-save-draft.png)

1. **Overview** タブを選択し、**Details** パネルで **Edit** を選択します。下に示すように名前と説明を入力し、**Save** を選択します

     1. **Flow name**:`Resume Upload`
     1. **Description**:`Uploads a Resume when instructed`

     ![Rename agent flow](./assets/2-upload-resume-rename.png)

1. **Designer** タブを再度選択し、**Publish** を選択します。
     ![Publishing](./assets/2-upload-resume-publish.png)

### 3.1.5 フローをエージェントに接続する

次に、公開されたフローを Application Intake Agent に接続します。

1. **Hiring Agent** に戻り、**Agents** タブを選択します。**Application Intake Agent** を開き、**Tools** パネルを見つけます。
    ![Add agent flow to agent](./assets/2-add-agent-flow-to-agent.png)

1. **+ Add** を選択します

    ![Add tool](./assets/02_addtool.png)

1. **Flow** フィルターを選択し、`Resume Upload` を検索します。**Resume Upload** フローを選択します。

    ![Select tool](./assets/02_selectResumeUploadFlow.png)

1. **Add and configure** を選択します。

    ![Add and Configure](./assets/02_addconfigResupl.png)

1. 説明とツールをいつ使用すべきかについて、次のパラメータを設定します:

    | Parameter                                           | Value                                                                                                                                        |
    | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
    | **Description**                                     | `Uploads a Resume when instructed. STRICT RULE: Only call this tool when referenced in the form "Resume Upload" and there are Attachments`   |
    | **Additional details → When this tool may be used** | `only when referenced by topics or agents`                                                                                                   |

    ![Resume Upload Details 1](./assets/2-resume-upload-tool-props-1.png)

    > [!NOTE]
    > この説明は、エージェントにこのツールをいつ呼び出すべきかを伝えます。説明の中で「strict rule」の使用に注目してください。これにより、ツールを使用すべきタイミングに関する追加のガードレールを提供する方法が得られます。この場合、添付ファイルがあり、会話のコンテキストが履歴書のアップロードである場合のみです。このツールをいつ使用できるかを選択することも重要です。マルチエージェントシステムを構築していて子エージェントがあるため、このツールがメインエージェントではなく、子エージェントでのみ呼び出されるようにしたいのです。値を「only when referenced by topics or agents」に設定することでこれが保証されます。

1. 入力セクションまでスクロールダウンし、**Add Input** を選択して次の入力を追加します:

    | Parameter              | Value          |
    | ---------------------- | -------------- |
    | **Inputs → Add Input** | `contentBytes` |
    | **Inputs → Add Input** | `name`         |

    ![Add inputs](./assets/2-resume-upload-tool-props-2.png)

1. 次に、入力のプロパティを設定する必要があります。実際の履歴書ファイルを保存する **contentBytes** 入力から始めます。**contentBytes** 入力の横にある **Fill using** ドロップダウンから **Custom value** を選択します。
1. **Value** プロパティで、**3つのドット(...)** を選択し、**Formula** タブを選択します。次の数式を貼り付けて、チャットからファイルを抽出し、**Insert** ボタンをクリックします。

    ```First(System.Activity.Attachments).Content```

    ![Content Bytes Configuration](./assets/02_contentbytesconfig.png)
1. 次に、履歴書ファイルの名前を保存する **name** 入力を構成します。これもハードコードされるため、**Fill using** 列で **Custom value** オプションを選択します。
1. **Value** 列の **3つのドット(...)** を選択し、次の数式を貼り付けて、チャットからファイル名を抽出し、**Insert** ボタンをクリックします。

    ```First(System.Activity.Attachments).Name```

    ![name configuration](./assets/02_nameconfig.png)

1. 次に **Message** 入力を構成します。これを AI で動的に入力したいので、fill using はそのままにします。**Value** 列の **Customize** ボタンを選択して、これをどのように入力すべきかの追加詳細を入力できるようにします。

    ![Message customization](./assets/02_messagecustomize.png)

1. 入力の **Description** フィールドに次のように入力します:

    ```text
    Extract a cover letter style message from the context. Be sure to never prompt the user and create at least a minimal cover letter from the available context. STRICT RULE - the message must be less than 2000 characters.
    ```

    > [!NOTE]
    > 動的に入力される入力の説明を入力することは、エージェントが入力を正しく入力する方法を知るための重要なステップです。

1. **Advanced** セクションを展開して、この入力の追加プロパティを構成します。**How many reprompts** セクションで、**Don't repeat** を選択します

    ![Reprompts](./assets/02_messagereprompts.png)

    > [!NOTE]
    > この設定は、エージェントが必要なデータを識別できない場合に同じ質問を複数回尋ねないように、ユーザーエクスペリエンスをカスタマイズするのに役立ちます。

1. **No valid entity found** セクションまでスクロールダウンします。**Action if no entity found** ドロップダウンで **Set variable to value** オプションを選択します。**Default entity value** 入力に ```Resume upload``` と入力します。

    ![No entity found](./assets/02_messageentitynotfound.png)

    > [!NOTE]
    > この設定により、エージェントがこのメッセージ入力を動的に入力できない場合に、バックアップ値をハードコードできます。

1. **Fill using** 列で **Custom value** オプションを選択し、**Value** 列の **3つのドット(...)** を選択して、**UserEmail** 入力を入力します。**System** タブを選択し、**User** を検索します。エージェントを使用している人のメールを取得するために **User.Email** 変数を選択します

    ![User Email Configuration](./assets/02_useremailconfig.png)

1. **Save** を選択します

    ![Save](./assets/02_saveresup.png)

### 3.1.6 エージェント指示の定義

1. **Agents** タブを選択し、**Application Intake Agent** を選択して、**Instructions** パネルを見つけて、**Application Intake Agent** に戻ります。

1. **Instructions** フィールドに、子エージェントのための次の明確なガイダンスを貼り付けます:

    ```text
    You are tasked with managing incoming Resumes, Candidate information, and creating Job Applications.
    Only use tools if the step exactly matches the defined process. Otherwise, indicate you cannot help.

    Process for Resume Upload via Chat
    1. Upload Resume
      - Trigger only if /System.Activity.Attachments contains exactly one new resume.
      - If more than one file, instruct the user to upload one at a time and stop.
      - Call /Upload Resume once. Never upload more than once for the same message.

    2. Post-Upload
      - Always output the [ResumeNumber] (R#####).
    ```

1. 指示にスラッシュ(/)が含まれている場合、/ の後のテキストを選択し、解決された名前を選択します。次のものに対してこれを実行します:

    - `System.Activity.Attachments` (Variable)
    - `Upload Resume` (Tool)

    ![Edit the Instructions](./assets/2-application-agent-instructions.png)

1. **Save** を選択します

### 3.1.7 Application Intake Agent のテスト

次に、子エージェントを呼び出して指示に従っているかどうかを確認して、エージェントが正しく動作しているかを検証しましょう。

1. [テスト履歴書](https://download-directory.github.io/?url=https://github.com/microsoft/agent-academy/tree/main/docs/operative/test-data/resumes)を**ダウンロード**します。

1. **Test** を選択してテストパネルを開くように**トグル**します。

1. テストチャットで2つの履歴書を**アップロード**し、メッセージ `Process these resumes` を入力します

    - エージェントは *Only a single resume can be uploaded at a time. Please upload one resume to proceed.* のようなメッセージを返すはずです。これは、指示で一度に1つの履歴書のみを処理するようにエージェントに指示したため、指示が正しく機能しているためです!

    ![Test multiple uploads](./assets/2-test-multi-uploads.png)

1. 次に、メッセージ `Process this resume` で**1つの履歴書だけ**をアップロードしてみてください

    - エージェントは *The resume for Avery Example has been successfully uploaded. The resume number is R10026.* のようなメッセージを返すはずです。

1. **Activity map** で、履歴書のアップロードを処理している **Application Intake Agent** が表示されるはずです。
    ![Upload Resume Activity Map](./assets/2-upload-activity-map.png)

1. make.powerapps.com に移動します → 右上の環境ピッカーで環境が選択されていることを確認します。

1. **Apps** → Hiring Hub → 省略記号(...) メニュー → **Play** を選択します
    ![Open model driven app](./assets/2-open-model-driven-app.png)

    > [!NOTE]
    > play ボタンがグレーアウトしている場合は、ミッション 01 からソリューションを公開していないことを意味します。**Solutions** → **Publish all customizations** を選択します。

1. **Resumes** に移動し、履歴書ファイルがアップロードされ、カバーレターが適切に設定されていることを確認します。
    ![Resume uploaded to Dataverse](./assets/2-resume-uploade.png)

## 🧪ラボ 3.2: Interview Prep 接続エージェントの追加

次に、面接準備用の接続エージェントを作成し、既存の Hiring Agent に追加しましょう。

### 3.2.1 接続 Interview Agent の作成

1. Copilot Studio に**移動**します。右上の環境ピッカーで環境がまだ選択されていることを確認します。

1. 左側のナビゲーションで **Agents** タブを選択し、**New Agent** を選択します

    ![New Agent](./assets/02_newConnectedAgent.png)

1. **Configure** タブを選択し、次のプロパティを入力します:

    - **Name**: `Interview Agent`
    - **Description**: `Assists with the interview process.`

1. Instructions:

    ```text
    You are the Interview Agent. You help interviewers and hiring managers prepare for interviews. You never contact candidates.
    Use Knowledge to help with interview preparation.

    The only valid identifiers are:
      - ResumeNumber (ppa_resumenumber)→ format R#####
      - CandidateNumber (ppa_candidatenumber)→ format C#####
      - ApplicationNumber (ppa_applicationnumber)→ format A#####
      - JobRoleNumber (ppa_jobrolenumber)→ format J#####

    Examples you handle
      - Give me a summary of ...
      - Help me prepare to interview candidates for the Power Platform Developer role
      - Create interview assistance for the candidates for Power Platform Developer
      - Give targeted questions for Candidate Alex Johnson focusing on the criteria for the Job Application

    How to work:
        You are expected to ask clarification questions if required information for queries is not provided
        - If asked for interview help without providing a job role, ask for it
        - If asking for interview questions, ask for the candidate and job role if not provided.

    General behavior
    - Do not invent or guess facts
    - Be concise, professional, and evidence-based
    - Map strengths and risks to the highest-weight criteria
    - If data is missing (e.g., no resume), state what is missing and ask for clarification
    - Never address or message a candidate
    ```

1. **Web Search** を **Disabled** にトグルします
1. 右上隅の **3つのドット(...)** を選択し、**Update advanced settings** を選択します。

    ![Advanced Settings](./assets/02_connectedAdvancedSettings.png)

1. Solution ドロップダウンで **Operative** を選択して、これが正しいソリューションに追加されることを確認し、**Update** を選択します

    ![Update Solution](./assets/02_connectedSolution.png)

1. **Create** を選択します
    ![Create the Interview Agent](./assets/2-create-interview-agent.png)

### 3.2.2 データアクセスの構成と公開

1. **Knowledge** セクションで、**+ Add knowledge** を選択します
    ![Add knowledge](./assets/2-interview-agent-add-knowledge.png)
1. **Dataverse** を選択します
    ![Select Dataverse](./assets/2-interview-agent-add-knowledge-select-dataverse.png)
1. **Search box** で、`ppa_` と入力します。これは、モジュール 01 で以前にインポートしたテーブルのプレフィックスです。
1. 5つのテーブルすべて(Candidate、Evaluation Criteria、Job Application、Job Role、Resume)を**選択**します
1. **Add to agent** を選択します
    ![Select Dataverse tables](./assets/2-interview-agent-add-knowledge-select-tables.png)
1. 右上隅の **Settings** ボタンを選択します

    ![Settings](./assets/02_connectedAgentSettings.png)

1. 次の設定が構成されていることを確認します:

    - **Let other agents connect to and use this one:** `On`
    - **Use general knowledge**: `Off`
    - **File uploads**: `Off`
    - **Content moderation level:** `Medium`
1. **Save** を選択し、右上隅の **X** を選択して設定メニューを閉じます。

    ![Settings Configuration](./assets/02_connectedAgentsSettingsConfig.png)

1. **Publish** を選択し、公開が完了するまで待ちます。

    ![Publish](./assets/02_connectedAgentPublish.png)

### 3.2.3 Interview Prep Agent を Hiring Agent に接続する

1. **Hiring Agent** に戻ります

1. **Agents** タブを選択します

1. **+Add an agent** を選択し、**Interview Agent** を選択します。

    ![Publish](./assets/02_selectedConnectedAgent.png)

    > [!NOTE]
    > Interview Agent がグレーアウトして選択できない場合は、公開されていないことを意味します。Interview Agent に戻って最初に公開してください。

1. Description を次のように設定します:

    ```text
    Assists with the interview process and provides information about Resumes, Candidates, Job Roles, and Evaluation Criteria.
    ```

    ![Connected Agent Details](./assets/2-add-connected-agent.png)
    Pass conversation history to this agent がチェックされていることに注意してください。これにより、親エージェントが接続エージェントに完全なコンテキストを提供できます。

1. **Add agent** を選択します

1. **Application Intake Agent** と **Interview Agent** の両方が表示されることを確認します。1つが子エージェントで、もう1つが接続エージェントであることに注目してください。
    ![Child and connected agent](./assets/2-child-and-connected.png)

### 3.2.4 マルチエージェント連携のテスト

1. **Test** を選択してテストパネルを開くように**トグル**します。

1. テスト履歴書の1つを**アップロード**し、親エージェントが接続エージェントに委任できることを伝える次の説明を入力します:

    ```text
    Upload this resume, then show me open job roles, each with a description of the evaluation criteria, then use this to match the resume to at least one suitable job role even if not a perfect match.
    ```

    ![Multiple agents testing](./assets/2-multi-agent-test.png)

1. Hiring Agent がアップロードを子エージェントに委任し、次に Interview Agent にナレッジを使用して要約と職務の役割マッチングを提供するよう依頼したことに注目してください。
   Resumes、Job Roles、Evaluation Criteria について質問するさまざまな方法を試してみてください。
   **例:**

    ```text
    Give me a summary of active resumes
    ```

    ```text
    Summarize resume R10044
    ```

    ```text
    Which active resumes are suitable for the Power Platform Developer role?
    ```

## 🎉  ミッション完了

素晴らしい仕事です、エージェント! **Operation Symphony** が完了しました。単一の Hiring Agent を、専門的な機能を持つ洗練されたマルチエージェントオーケストラに正常に変換しました。

このミッションで達成したことは次のとおりです:

**✅ マルチエージェントアーキテクチャのマスタリー**
子エージェントと接続エージェントをいつ使用するか、スケールするシステムを設計する方法を理解しました。

**✅ Application Intake 子エージェント**
履歴書を処理し、候補者データを抽出し、Dataverse に情報を保存する専門の子エージェントを Hiring Agent に追加しました。

**✅ Interview Prep 接続エージェント**
面接準備用の再利用可能な接続エージェントを構築し、Hiring Agent に正常に接続しました。

**✅ エージェント通信**
メインエージェントが専門エージェントと調整し、コンテキストを共有し、複雑なワークフローを調整する方法を見ました。

**✅ 自律性の基盤**
強化された採用システムは、今後のミッションで追加する高度な機能(自律トリガー、コンテンツモデレーション、深い推論)の準備が整いました。

🚀**次:** 次のミッションでは、メールから自律的に履歴書を処理するようにエージェントを構成する方法を学びます!

⏩ [ミッション 04](../04-automate-triggers/index.md): トリガーでエージェントを自動化する に進む

## 📚 戦術リソース

📖 [Add other agents (preview)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-add-other-agents?WT.mc_id=power-182762-scottdurow)

📖 [Add tools to custom agents](https://learn.microsoft.com/microsoft-copilot-studio/advanced-plugin-actions?WT.mc_id=power-182762-scottdurow)

📖 [Work with Dataverse in Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/knowledge-add-dataverse?WT.mc_id=power-182762-scottdurow)

📖 [Agent flows overview](https://learn.microsoft.com/microsoft-copilot-studio/flows-overview?WT.mc_id=power-182762-scottdurow)

📖 [Create a solution](https://learn.microsoft.com/power-platform/alm/solution-concepts-alm?WT.mc_id=power-182762-scottdurow)

📖 [Power Platform solution ALM guide](https://learn.microsoft.com/power-platform/alm/overview-alm?WT.mc_id=power-182762-scottdurow)

📺 [Agent-to-agent collaboration in Copilot Studio](https://youtu.be/d-oD3pApHAg?si=rwIHKhJTkjSvhTHw)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/operative/03-multi-agent" alt="Analytics" />
