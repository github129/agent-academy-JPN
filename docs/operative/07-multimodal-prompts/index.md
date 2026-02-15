---
prev:
  text: 'AI Safety and Content Moderation'
  link: '/operative/06-ai-safety'
next:
  text: 'Dataverse Grounding'
  link: '/operative/08-dataverse-grounding'
---

# 🚨 ミッション07: マルチモーダルプロンプトによる履歴書コンテンツの抽出

## 🕵️‍♂️ コードネーム: `DOCUMENT RESUME RECON`

> **⏱️ 作戦時間枠:** `~45分`

## 🎯 ミッションブリーフ

ようこそ、オペレーティブ。これまでのミッションで強力なエージェントオーケストレーションスキルを身につけてきましたが、今こそゲームを変える機能を解き放つ時です: **マルチモーダルドキュメント分析**。

あなたの任務は、受け入れるならば、**Document Resume Recon** - あらゆるドキュメントから構造化データを精度よく抽出することです。エージェントはテキストを簡単に処理できますが、現実世界では毎日PDF、画像、複雑なドキュメントを扱う必要があります。履歴書が山積みになり、請求書を処理する必要があり、フォームを即座にデジタル化する必要があります。

このミッションは、あなたをテキストのみのエージェントビルダーから**マルチモーダルエキスパート**に変身させます。人間のアナリストのようにドキュメントを読んで理解するAIを設定する方法を学びます - しかしAIのスピードと一貫性で。ミッション終了時には、採用ワークフローと統合する完全な履歴書抽出システムを構築しているでしょう。

ここで学ぶ技術は、次のミッションでの高度なデータグラウンディング操作に不可欠です。

## 🔎 目標

このミッションでは、以下を学びます:

1. マルチモーダルプロンプトとは何か、異なるAIモデルをいつ使用するか
1. 画像やドキュメント入力を使用してプロンプトを設定する方法
1. 構造化データ抽出のためにプロンプト出力をJSONとしてフォーマットする方法
1. ドキュメント分析を使用したプロンプトエンジニアリングのベストプラクティス
1. マルチモーダルプロンプトをエージェントフローと統合する方法

## 🧠 マルチモーダルプロンプトの理解

### プロンプトを「マルチモーダル」にするものは何か?

従来のプロンプトはテキストのみで動作します。しかし、マルチモーダルプロンプトは複数のタイプのコンテンツを処理できます:

- **テキスト**: 書かれた指示とコンテンツ
- **画像**: 写真、スクリーンショット、チャート、図(.PNG、.JPG、.JPEG)
- **ドキュメント**: 請求書、履歴書、フォーム(.PDF)

この機能は、履歴書の分析、請求書の処理、フォームからのデータ抽出などの強力なシナリオを開きます。

### マルチモーダルがワークフローにとって重要な理由

毎日、組織はこれらのドキュメント処理の課題に直面します:

- **履歴書スクリーニング**: 何百もの履歴書を手動で読むには貴重な時間がかかります
- **請求書処理**: さまざまなドキュメント形式からベンダーの詳細、金額、日付を抽出する
- **フォーム分析**: 紙のフォームをデジタルデータに変換する

マルチモーダルプロンプトは、AIの言語理解と視覚分析機能を組み合わせることで、これらのボトルネックを解消します。これにより、AIはテキストと同じくらい効果的にドキュメントを処理する能力を得ます。

### 一般的なビジネスシナリオ

マルチモーダルプロンプトを適用できる方法の例を以下に示します:

| シナリオ                | タスク                                                                                                                                      | 出力フィールドの例                                                                                   |
|-------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------|
| **履歴書スクリーニング**    | 候補者名、メール、電話、現在の役職、経験年数、主要スキルを抽出します。                                                 | 候補者名、メールアドレス、電話番号、現在の職位、経験年数、主要スキル         |
| **請求書処理**  | この請求書からベンダー情報、請求日、合計金額、明細項目を抽出します。                                                 | ベンダー名、請求日、合計金額、請求書明細項目                                             |
| **フォーム分析**       | この申請フォームを分析し、すべての記入されたフィールドを抽出します。                                                                              | フィールド名(例: 申請者名)、入力された値(例: John Doe)、...                                  |
| **ID文書検証** | この識別文書から名前、ID番号、有効期限、住所を抽出します。すべてのテキストが明確に読み取れることを確認し、不明瞭なセクションにフラグを立てます。 | 氏名、識別番号、有効期限、住所、不明瞭なセクションフラグ                        |

## ⚙️ AI Builderでのモデル選択

AI Builderは、特定のタスク用に最適化された異なるモデルを提供します。どのモデルを使用するかを理解することは成功のために重要です。

> [!NOTE] 2025年9月時点で正確
> AI Builderモデルは定期的に更新されるため、現在のモデルの可用性については最新の[AI Builderモデル設定ドキュメント](https://learn.microsoft.com/ai-builder/prompt-modelsettings)を確認してください。

### モデルの比較

以下のすべてのモデルは、ビジョンとドキュメント処理をサポートしています

| モデル | 💰コスト | ⚡速度 | ✅最適な用途 |
|-------|------|-------|----------|
| **GPT-4.1 mini** | Basic(最もコスト効率が良い) | 高速 | 標準ドキュメント処理、要約、予算重視のプロジェクト |
| **GPT-4.1** | Standard | 中程度 | 複雑なドキュメント、高度なコンテンツ作成、高精度のニーズ |
| **o3** | Premium | 低速(最初に推論) | データ分析、批判的思考、洗練された問題解決 |
| **GPT-5 chat** | Standard | 強化済み | 最新のドキュメント理解、最高の応答精度 |
| **GPT-5 reasoning** | Premium | 低速(複雑な分析) | 最も洗練された分析、計画、高度な推論 |

### Temperature設定の説明

Temperatureは、AI応答がどれだけクリエイティブまたは予測可能かを制御します:

- **Temperature 0**: 最も予測可能で一貫した結果(データ抽出に最適)
- **Temperature 0.5**: クリエイティビティと一貫性のバランス
- **Temperature 1**: 最大のクリエイティビティ(コンテンツ生成に最適)

ドキュメント分析には、一貫したデータ抽出を保証するために**temperature 0**を使用してください。

## 📊 出力形式: テキスト vs JSON

適切な出力形式を選択することは、ダウンストリーム処理にとって重要です。

### テキスト出力を使用する場合

テキスト出力は以下に適しています:

- 人間が読める要約
- シンプルな分類
- 構造化処理を必要としないコンテンツ

### JSON出力を使用する場合

JSON出力は以下に不可欠です:

- 構造化データ抽出
- データベースまたはシステムとの統合
- Power Automateフロー処理
- 一貫したフィールドマッピング

### JSONのベストプラクティス

1. **明確なフィールド名を定義**: 説明的で一貫した命名を使用する
1. **例を提供**: 各フィールドのサンプル出力と値を含める
1. **データ型を指定**: 日付、数値、テキストの例を含める
1. **欠損データを処理**: nullまたは空の値を計画する
1. **構造を検証**: さまざまなドキュメントタイプでテストする

### ドキュメント品質の考慮事項

- **解像度**: 画像が明確で読み取り可能であることを確認する
- **向き**: 処理前にドキュメントを適切な向きに回転させる
- **形式サポート**: 特定のドキュメントタイプ(PDF、JPG、PNG)でテストする
- **サイズ制限**: 環境内のファイルサイズ制限に注意する

### パフォーマンスの最適化

- **適切なモデルを選択**: 必要な場合にのみモデルをアップグレードする
- **プロンプトを最適化**: 多くの場合、短く明確な指示の方が良い結果をもたらす
- **エラー処理**: 処理できないドキュメントを計画する
- **コストを監視**: 異なるモデルは異なる量のAI Builderクレジットを消費する

## 🧪 ラボ7: 履歴書抽出システムの構築

マルチモーダルの知識を実践に移す時です。候補者ドキュメントを分析し、採用ワークフロー用の構造化データに変換する包括的な履歴書抽出システムを構築します。

### このミッションを完了するための前提条件

1. 以下が必要です:

    - **ミッション06を完了している**こと、およびマルチエージェント採用システムの準備ができていること
    - [Test Resumes](https://download-directory.github.io/?url=https://github.com/microsoft/agent-academy/tree/main/docs/operative/test-data/resumes)からサンプル履歴書ドキュメントをダウンロードする

### 7.1 マルチモーダルプロンプトの作成

最初の目標: 履歴書ドキュメントを分析し、構造化データを抽出できるプロンプトを作成します。

1. [Copilot Studio](https://copilotstudio.microsoft.com)にサインインし、左ナビゲーションから**Tools**を選択します。

1. **+ New tool**を選択し、**Prompt**を選択します。
    ![新しいプロンプト](./assets/7-new-prompt.png)

1. プロンプトをデフォルトのタイムスタンプ名(例: *Custom prompt 09/04/2025, 04:59:11 PM*)から`Summarize Resume`に**名前変更**します。

    ![名前変更](./assets/7-promptname.png)

1. Instructionsフィールドに、このプロンプトを追加します:

    ```text
    You are tasked with extracting key candidate information from a resume and cover letter to facilitate matching with open job roles and creating a summary for application review.

    Instructions:
    1. Extract Candidate Details:
        - Identify and extract the candidate's full name.
        - Extract contact information, specifically the email address.
    2. Create Candidate Summary:
        - Summarize the candidate's profile as multiline text (max 2000 characters) with the following sections:
            - Candidate name
            - Role(s) applied for if present
            - Contact and location
            - One-paragraph summary
            - Experience snapshot (last 2–3 roles with outcomes)
            - Key projects (1–3 with metrics)
            - Education and certifications
            - Top skills (Top 10)
            - Availability and work authorization

    Guidelines:
    - Extract information only from the provided resume and cover letter documents.
    - Ensure accuracy in identifying all details such as contact details and skills.
    - The summary should be concise but informative, suitable for quick application review.

    Resume: /document
    CoverLetter: /text
    ```

    > [!TIP] Copilotアシスタンスを使用
    > 「Get started with Copilot」を使用して、自然言語でプロンプトを生成できます。Copilotに履歴書を要約するプロンプトの作成を依頼してみてください!

1. **入力パラメータを設定**:

    | パラメータ | タイプ | 名前 | サンプルデータ |
    |-----------|------|------|-------------|
    | Resume | Image or document | Resume | test-dataフォルダからサンプル履歴書をアップロード |
    | CoverLetter | Text | CoverLetter | Here is a Resume! |

1. **Test**を選択して、プロンプトからの初期テキスト出力を確認します。
    ![パラメータを設定してテスト](./assets/7-prompt-parameters.png)

### 7.2 JSON出力の設定

次に、プレーンテキストの代わりに構造化されたJSONデータを出力するようにプロンプトを変換します。

1. プロンプト指示の最後にこのJSON形式仕様を追加します:
Output Format:
    有効なJSON形式で以下の構造の出力を提供してください:

    ```text

    {
    "CandidateName": "string",
    "Email": "string",
    "Summary": "string max 2000 characters",
    "Skills": [{"item": "Skill 1"}, {"item": "Skill 2"}],
    "Experience": [{"item": "Experience 1"}, {"item": "Experience 2"}]
    }
    ```

1. **Output**設定を「Text」から**JSON**に変更します。

1. 出力がJSONとしてフォーマットされていることを確認するために**Test**を再度選択します。
    ![プロンプトをJSONに設定](./assets/7-json-prompt.png)

1. **オプション:** さまざまなAIモデルで試して出力がどのように変わるかを確認し、デフォルトモデルに戻します。

1. **Save**を選択してプロンプトを作成します。

1. **Configure for use in Agent**ダイアログで、**Cancel**を選択します。

    > [!NOTE] まだツールとして追加しない理由
    > このプロンプトをツールとして直接使用するのではなく、エージェントフローで使用します。これにより、データ処理ワークフローをより細かく制御できます。

### 7.3 エージェントフローにプロンプトを追加

Dataverseに保存された履歴書を処理するためにプロンプトを使用するエージェントフローを作成します。

> [!TIP] エージェントフロー式
> 式は前のノードを名前で参照するため、ノードの命名と式の入力に関する指示に正確に従うことが非常に重要です! 簡単な復習については、[Recruitのエージェントフローミッション](../../recruit/09-add-an-agent-flow/index.md#you-mentioned-expressions-what-are-expressions)を参照してください!

1. Copilot Studio内の**Hiring Agent**に移動

1. **Agents**タブを選択し、子の**Application Intake Agent**を選択

    ![エージェントを選択](./assets/7-AppIntakeAgentSelect.png)

1. **Tools**パネル内で、**+ Add** → **+ New tool** → **Agent flow**を選択

1. When an agent calls the flowノードを選択し、**+ Add an input**を使用して以下のパラメータを追加します:

    | タイプ | 名前 | 説明 |
    |------|------|-------------|
    | Text | ResumeNumber | [ResumeNumber]を必ず使用してください。これは常に文字Rで始まる必要があります |

    ![トリガー](./assets/7-AgentFlowTrigger.png)

1. 最初のノードの下の**+** Insert actionアイコンを選択し、**Dataverse list rows**を検索し、**List rows**アクションを選択

    ![List Rowsを追加](./assets/7-AddListRows.png)

1. List rowsノードの**省略記号(...)**を選択し、**Rename**を選択して`Get Resume Record`にし、以下のパラメータを設定します:

    | プロパティ | 設定方法 | 値 |
    |----------|------------|-------|
    | **Table name** | Select | Resumes |
    | **Filter rows** | Dynamic data(サンダーボルトアイコン) | `ppa_resumenumber eq 'ResumeNumber'` **ResumeNumber**を**When an agent calls the flow** → **ResumeNumber**に置き換えます |
    | **Row count** | Enter | 1 |

    > [!TIP] クエリを最適化!
    > 本番環境でこの技術を使用する場合は、エージェントフローで必要な列のみに選択する列を常に制限する必要があります。

    ![Get Resume Record](./assets/7-summarize-resume-1.png)

1. Get Resume Recordノードの下の**+** Insert actionアイコンを選択し、**Dataverse download**を検索し、**Download a file or an image**アクションを選択します。

    > [!TIP] 正しいアクションを選択!
    > 「from selected environment」で終わるアクションを選択しないでください

    ![Dataverse Download](./assets/7-DataverseDownload.png)

1. 前と同様に、アクションを`Download Resume`に名前変更し、以下のパラメータを設定します:

    | プロパティ | 設定方法 | 値 |
    |----------|------------|-------|
    | **Table name** | Select | Resumes |
    | **Row ID** | Expression(fxアイコン) | `first(body('Get_Resume_Record')?['value'])?['ppa_resumeid']` |
    | **Column name** | Select | Resume PDF |

    ![Download Resume](./assets/7-summarize-resume-2.png)

1. 次に、Download Resumeの下の**+** Insert actionアイコンを選択し、**AI capabilities**の下で**Run a prompt**を選択します、

    ![Run Prompt](./assets/7-RunPrompt.png)

1. アクションを`Summarize Resume`に名前変更し、以下のパラメータを設定します:

    | プロパティ | 設定方法 | 値 |
    |----------|------------|-------|
    | **Prompt** | Select | Summarize Resume |
    | **CoverLetter** | Expression(fxアイコン) | `first(body('Get_Resume_Record')?['value'])?['ppa_coverletter']` |
    | **Resume** | Dynamic data(サンダーボルトアイコン) | Download Resume → File or image content |

    ![Summarize Resumeプロンプト](./assets/7-summarize-resume-3.png)

    > [!TIP] プロンプトパラメータ
    > 記入しているパラメータは、プロンプトを作成したときに入力パラメータとして設定したものと同じであることに注意してください。

### 7.4 候補者レコードの作成

次に、プロンプトが提供した情報を取得し、まだ存在しない場合は新しい候補者レコードを作成する必要があります。

1. Summarize Resumeノードの下の**+** Insert actionアイコンを選択し、**Dataverse list**を検索し、**List rows**アクションを選択

1. ノードを`Get Existing Candidate`として名前変更し、以下のパラメータを設定します:

    | プロパティ | 設定方法 | 値 |
    |----------|------------|-------|
    | **Table name** | Select | Candidates |
    | **Filter rows** | Dynamic data(サンダーボルトアイコン) | `ppa_email eq 'Email'` **Email**を**Summarize Resume → Email**に**置き換え** |
    | **Row count** | Enter | 1 |

    ![Get Existing Candidate](./assets/7-summarize-resume-4.png)

1. Get Existing Candidateノードの下の**+** Insert actionアイコンを選択し、**Control**を検索し、**See more**を選択してから、**Condition**アクションを見つけます

1. 条件プロパティで、以下の条件を設定します:

    | 条件 | 演算子 | 値 |
    |-----------|----------|-------|
    | Expression(fxアイコン): `length(outputs('Get_Existing_Candidate')?['body/value'])` | is equal to | 0 |

    ![Get Existing Candidate条件](./assets/7-summarize-resume-5.png)

1. **True**ブランチの**+** Insert actionアイコンを選択し、**Dataverse add**を検索し、**Add a new row**アクションを選択します。

1. ノードを`Add a New Candidate`として名前変更し、以下のパラメータを設定します:

    | プロパティ | 設定方法 | 値 |
    |----------|------------|-------|
    | **Table name** | Select | Candidates |
    | **Candidate Name** | Dynamic data(サンダーボルトアイコン) | Summarize Resume → `CandidateName` |
    | **Email** | Dynamic data(サンダーボルトアイコン) | Summarize Resume → `Email` |

![新しい候補者を追加](./assets/7-summarize-resume-6.png)

### 7.5 履歴書の更新とフロー出力の設定

履歴書レコードを更新し、エージェントに返すデータを設定してフローを完成させます。

1. 条件の下の**+** Insert actionアイコンを選択し、**Dataverse update**を検索し、**Update a row**アクションを選択

1. タイトルを選択してノードを`Update Resume`として名前変更し、**Show all**を選択してから、以下のパラメータを設定します:

    | プロパティ | 設定方法 | 値 |
    |----------|------------|-------|
    | **Table name** | Select | Resumes |
    | **Row ID** | Expression(fxアイコン) | `first(body('Get_Resume_Record')?['value'])?['ppa_resumeid']` |
    | **Summary** | Dynamic data(サンダーボルトアイコン) | Summarize Resume → Text |
    | **Candidate (Candidates)** | Expression(fxアイコン) | `concat('ppa_candidates/',if(equals(length(outputs('Get_Existing_Candidate')?['body/value']), 1), first(outputs('Get_Existing_Candidate')?['body/value'])?['ppa_candidateid'], outputs('Add_a_New_Candidate')?['body/ppa_candidateid']))` |

    ![Update Resume](./assets/7-summarize-resume-7.png)

1. **Respond to the agent**ノードを選択し、**+ Add an output**を使用して設定します:

    | タイプ | 名前              | 設定方法                      | 値                                                        | 説明                                            |
    | ---- | ----------------- | ------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------ |
    | Text | `CandidateName`   | Dynamic data(サンダーボルトアイコン) | Summarize Resume → See more → CandidateName                  | 履歴書に記載されている[CandidateName]                |
    | Text | `CandidateEmail`  | Dynamic data(サンダーボルトアイコン) | Summarize Resume → See more → Email                          | 履歴書に記載されている[CandidateEmail]               |
    | Text | `CandidateNumber` | Expression(fxアイコン)            | `if(equals(length(outputs('Get_Existing_Candidate')?['body/value']), 1), first(outputs('Get_Existing_Candidate')?['body/value'])['ppa_candidatenumber'], outputs('Add_a_New_Candidate')?['body/ppa_candidatenumber'])` | 新規または既存の候補者の[CandidateNumber] |
    | Text | `ResumeSummary`   | Dynamic data(サンダーボルトアイコン) | Summarize Resume → See more → body/responsev2/predictionOutput/structuredOutput | JSON形式の履歴書要約と詳細            |

    ![エージェントに応答](./assets/7-summarize-resume-8.png)

1. 右上の**Save draft**を選択します。エージェントフローは次の画像のようになるはずです。Update Resumeステップが条件ブロックの外側にあることを確認してください。
    ![Summarize Resumeエージェントフロー](./assets/7-summarize-resume-9.png)

1. **Overview**タブを選択し、**Details**パネルの**Edit**を選択

    1. **Flow name**:`Summarize Resume`
    1. **Description**:

    ```text
    Summarize an existing Resume stored in Dataverse using a [ResumeNumber] as input, return the [CandidateNumber], and resume summary JSON
    ```

1. **Save**を選択

1. **Designer**タブを再度選択し、**Publish**を選択します。

### 7.6 エージェントにフローを接続

次に、フローをツールとして追加し、エージェントを使用するように設定します。

1. Copilot Studio内の**Hiring Agent**を開く

1. **Agents**タブを選択し、**Application Intake Agent**を開きます

1. **Tools**パネルを選択し、**+ Add a tool** -> **Flow** -> **Summarize Resume** **(Agent Flow)**を選択

    ![Summarize Resumeエージェントフロー](./assets/7-SummarizeResumeFlowselect.png)

1. **Add and configure**を選択

1. ツール設定を次のように構成します:

    | 設定 | 値 |
    |---------|-------|
    | **Description** | Summarize an existing Resume stored in Dataverse using a [ResumeNumber] as input, return the [CandidateNumber], and resume summary JSON |
    | **When this tool may be used** | Only when referenced by topics or agents |

1. **Save**を選択
    ![Summarize Resumeツールの設定](./assets/7-configure-summarize-resume-tool.png)

1. Hiring Agent内のToolsを選択すると、両方のツールが**Application Intake Agent**によって使用可能であることが表示されます。
    ![エージェントツール](./assets/7-agent-tools.png)

1. **Application Intake Child**エージェントのInstructionsに移動し、以下で始まる2つの段落を**削除**します:

    - `2.Post-Upload`
    - `Process for Resume Upload via Email`

1. 残りの指示に以下の指示を**追加**します:

    ```text
    2. Post-Upload Processing
        - After uploading, be sure to also output the [ResumeNumber] in all messages
        - Pass [ResumeNumber] to /Summarize Resume  - Be sure to use the correct value that will start with the letter R.
        - Be sure to also output the [CandidateNumber] in all messages
        - Use the [ResumeSummary] to output a summary of the processed Resume and candidate
    ```

    `/Summarize Resume`を、フォワードスラッシュ(`/`)を入力するか`/Summarize`を選択して**Summarize Resumeエージェントフロー**への参照を挿入することで置き換えます。
    ![指示の更新](./assets/7-summarize-instructions-update.png)

1. **Save**を選択します。

### 7.7 エージェントのテスト

完全なマルチモーダルシステムをテストして、すべてが正しく動作することを確認します。

1. **テストを開始**:

    - **Test**を選択してテストパネルを開く
    - 入力: `Here is a candidate Resume`
    - [Test Resumes](https://download-directory.github.io/?url=https://github.com/microsoft/agent-academy/tree/main/docs/operative/test-data/resumes)からサンプル履歴書の1つをアップロード

1. **結果を確認**:
    - メッセージと履歴書を送信したら、Resume Number(形式: R#####)を受け取ることを確認
    - Candidate Numberと要約を取得することを確認
    - アクティビティマップを使用して、Resume uploadツールとSummarize Resumeツールの両方が動作していること、およびSummaryプロンプトの出力がエージェントによって受信されることを確認:
    ![テスト結果](./assets/7-test-result.png)

1. **データの永続性を確認**:
    - [Power Apps](https://make.powerapps.com)に移動
    - **Apps** → **Hiring Hub** → **Play**を開く
    - **Resumes**に移動して、履歴書がアップロードされ処理されたことを確認します。要約情報と関連する候補者レコードの両方が必要です。
    - **Candidates**をチェックして、抽出された候補者情報を確認
    ![候補者と要約付きの履歴書](./assets/7-resume-in-dataverse.png)
    - プロセスを再度実行すると、新しい候補者を作成する代わりに既存の候補者(履歴書から抽出されたメールで照合)を使用するはずです。

> [!TIP] トラブルシューティング
>
> - **履歴書が処理されない**: ファイルがPDFでサイズ制限内であることを確認
> - **候補者が作成されない**: 履歴書からメールが正しく抽出されたことを確認
> - **JSON形式エラー**: プロンプト指示に正確なJSON構造が含まれていることを確認
> - **フローエラー**: すべてのDataverse接続と式が正しく設定されていることを確認

### 本番準備

このミッションの一部ではありませんが、このエージェントフローを本番準備済みにするために、以下も検討できます:

1. **エラー処理** - Resume Numberが見つからなかった場合、またはプロンプトがドキュメントの解析に失敗した場合、エラー処理を追加して明確なエラーをエージェントに返す必要があります。
1. **既存の候補者の更新** - 候補者はメールを使用して見つけられ、履歴書上の名前と一致するように名前を更新できます。
1. **履歴書要約と候補者作成の分割** - この機能は、より小さなエージェントフローに分割して保守しやすくし、エージェントに順番に使用するよう指示できます。

## 🎉 ミッション完了

すばらしい働きです、オペレーティブ! **Document Resume Recon**が完了しました。マルチモーダルプロンプトをマスターし、精度の高いあらゆるドキュメントから構造化データを抽出できるようになりました。

このミッションで達成したことは次のとおりです:

**✅ マルチモーダルプロンプトの習得**
マルチモーダルプロンプトとは何か、最適な結果を得るために異なるAIモデルをいつ使用するかを理解しました。

**✅ ドキュメント処理の専門知識**
画像やドキュメント入力でプロンプトを設定し、構造化データ抽出のために出力をJSONとしてフォーマットする方法を学びました。

**✅ 履歴書抽出システム**
候補者ドキュメントを処理し、採用ワークフローと統合する完全な履歴書抽出システムを構築しました。

**✅ ベストプラクティスの実装**
ドキュメント分析を使用したプロンプトエンジニアリングのベストプラクティスを適用し、マルチモーダルプロンプトをエージェントフローと統合しました。

**✅ 高度な処理の基盤**
強化されたドキュメント分析機能は、今後のミッションで追加する高度なデータグラウンディング機能の準備が整いました。

🚀 **次:**ミッション08では、Dataverseからのリアルタイムデータでプロンプトを強化し、変化するビジネス要件に適応する動的AIソリューションを作成する方法を発見します。

⏩ [ミッション08](../08-dataverse-grounding/index.md)に進む: Dataverseグラウンディングによる強化されたプロンプト

## 📚 戦術的リソース

📖 [プロンプトの作成](https://learn.microsoft.com/ai-builder/create-a-custom-prompt?WT.mc_id=power-power-182762-scottdurow)

📖 [プロンプトにテキスト、画像、またはドキュメント入力を追加](https://learn.microsoft.com/ai-builder/add-inputs-prompt?WT.mc_id=power-182762-scottdurow)

📖 [JSON出力でレスポンスを処理](https://learn.microsoft.com/ai-builder/process-responses-json-output?WT.mc_id=power-182762-scottdurow)

📖 [モデル選択とtemperature設定](https://learn.microsoft.com/ai-builder/prompt-modelsettings?WT.mc_id=power-182762-scottdurow)

📖 [Power AutomateでプロンプトTを使用](https://learn.microsoft.com/ai-builder/use-a-custom-prompt-in-flow?WT.mc_id=power-182762-scottdurow)

📺 [AI Builder: プロンプトビルダーのJSON出力](https://www.youtube.com/watch?v=F0fGnWrRY_I)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/operative/07-multimodal-prompts" alt="Analytics" />
