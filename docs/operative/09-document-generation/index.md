---
prev:
  text: 'Dataverse Grounding'
  link: '/operative/08-dataverse-grounding'
next:
  text: 'Integrate with MCP Servers'
  link: '/operative/10-mcp'
---

# ミッション 09: 候補者面接質問ドキュメントの生成

## 🕵️‍♂️ コードネーム: `OPERATION DOC ASSEMBLY`

> **⏱️ 作戦時間:** `約45分`

## 🎯 ミッション概要

ようこそ、オペレーター。これまでのミッションで、プロンプトの力を学んできました。マルチモーダルドキュメント分析やDataverseデータでプロンプトをグラウンディングする方法を学びました。今度は、プロンプトの別の機能を解き明かします：**ドキュメント生成**です。

あなたのミッションは、**Operation Doc Assembly**です。このオペレーションでは、プロンプトから面接準備質問のWordドキュメントを作成し、エージェントからそれを呼び出します。

## 🔎 目標

このミッションでは、以下のことを学びます：

1. Wordドキュメントに出力するようプロンプトを構成する方法
1. プロンプトで使用するWordテンプレートのフォーマット方法
1. エージェントからプロンプトを実行する方法

## Lab 9: 面接ドキュメントの生成

求人応募が追加されたら、詳細な面接ドキュメントを準備するプロセスを自動化したいと考えています。これは、応募者の主要情報（氏名、現在の役職、経験など）、役割情報（職種、要件）を要約し、応募者の背景と応募している役割に基づいて、ユニークで具体的な面接質問を作成するWordドキュメントであるべきです。

### このミッションを完了するための前提条件

1. このミッションを開始する前に：

    - **[ミッション 08](../08-dataverse-grounding/index.md)を完了している**こと。エージェントの準備ができていて、Dataverseグラウンディングをよく理解していること

### 9.1 プロンプトの作成

最初の目標：職務記述書と候補者プロフィールを分析して、カスタマイズされた面接質問を作成できるプロンプトを作成します。

1. [Copilot Studio](https://copilotstudio.microsoft.com)にサインインし、左側のナビゲーションから**Tools**を選択します。
    ![Tools Select](./assets/ToolsSelect.png)

1. **+ New tool**ボタンを選択します
    ![New Tool](./assets/NewToolBtn.png)

1. **Prompt**を選択します
    ![New Prompt](./assets/NewPromptBtn.png)

1. プロンプトをデフォルトのタイムスタンプ名（例：*Custom prompt 09/04/2025, 04:59:11 PM*）から`Interview Question Document Prep`に**名前を変更**します。

    ![Rename](./assets/PromptName.png)

1. Instructionsフィールドに、このプロンプトを追加します：

    ```text
    You are tasked with evaluating a candidate's resume against a specific job listing description and generating a targeted set of interview questions to support structured candidate screening.
    ### Instructions

    1. **Extract Candidate Details:**
        - Identify and extract the candidate's full name.
        - Extract contact information, specifically the email address.
        - Identify the candidate's current or most recent job title.
        - Extract location if present.
        - Estimate total years of experience only if supported by resume dates.

    2. **Analyze the Job Listing Description:**
        - Review the job description to identify:
        - Must-have requirements
        - Nice-to-have requirements
        - Key responsibilities
        - Required tools and technologies
        - Treat must-have requirements as the highest priority for evaluation.

    3. **Evaluate Resume Against Job Requirements:**
        - Compare the resume content against each must-have requirement.
        - For each requirement, determine:
            - Evidence level: Strong, Moderate, Weak, or Missing
            - A confidence score from 0–100
            - Supporting evidence using short phrases grounded in the resume text only
        - Do not infer or invent experience.

    4. **Assess Overall Candidate Fit:**
        - Identify:
            - Top strengths (up to 5)
            - Key gaps (up to 5)
            - Risks or concerns only when supported by missing or unclear evidence
            - Provide a concise one-paragraph summary suitable for recruiter review.

    5. **Generate Interview Questions (Exactly 10):**
        - Generate exactly 10 interview questions based on the job requirements and resume evaluation.
        - Distribute the questions as follows:
            - 5 Core Requirement Questions focused on the most critical must-have requirements.
            - 3 Gap or Clarification Questions targeting weak, missing, or ambiguous areas.
            - 2 Scenario-Based Questions derived directly from key job responsibilities.
        - Avoid generic or culture-only questions unless explicitly required by the job description.

    **Interview Question Requirements:**
        - Each question must include:
            - The interview question
            - The job requirement it maps to
         - Questions must be specific, non-duplicative, and grounded in the provided inputs.
         - Produce questions in numbered format (1, 2, 3)

    ### Input Data

    Application Number:  /ApplicationNumber
    Candidate Details (Name, Email): /CandidateDetails
    Resume Details: /Resume Details
    Job Details (Job Number, Title, Description and Requirements): /JobDetails
    Evaluation Criteria (Weighting, Evaluation Criteria): /Criteria
    ```

1. 新しいタブでmake.powerapps.comに移動し、**Job Application**テーブルを見つけます。テストに使用したい求人応募番号の1つをメモしておきます。

    ![Job App Table](./assets/JobAppTable.png)

1. プロンプトに戻り、プロンプトの**input data**セクションまでスクロールダウンします。**/ApplicationNumber**テキストを見つけます。それを削除し、**スラッシュ（/）**を入力して入力パネルを開き、次のように入力を構成します：

    | Parameter Name | Type | Sample Data |
    |-----------|------|-------------|
    | ApplicationNumber | Text  | 前のステップでコピーした求人応募番号を入力 |

1. 求人応募番号を渡す入力ができたので、Dataverseグラウンディングを使用して、このプロンプトに関連する他の情報をDataverseから取得したいと思います。

    > [!TIP]
    > Dataverseグラウンディングの詳細な理解を得たい場合は、[モジュール8](../08-dataverse-grounding/index.md)を必ず確認してください。

    プロンプトのDataverseグラウンディングを構成するには、プロンプトの**Input Data**セクションの残りのスラッシュを見つけて、下の表に従って置き換えます：

    | Parameter Name | Table | Columns | Filter attribute | Filter value |
    | -------------- | ----- | ------- | ---------------- | ------------ |
    | CandidateDetails | Dataverse -> Job Application -> Candidate (Candidate)| Candidate Name, Email | Application Number |Add Value -> Application Number |
    | ResumeDetails | Dataverse -> Job Application -> Resume (Resume)| Cover Letter, Resume Number, Resume Title, Summary | Application Number |Add Value -> Application Number |
    | JobDetails | Dataverse -> Job Application -> Job Role (Job Role)| Description, Job Role Number, Job Title | Application Number |Add Value -> Application Number |
    | Evaluation Criteria | Dataverse -> Job Application -> Job Role (Job Role) -> Job Role (Evaluation Criteria)| Criteria Name, Description, Weighting | Application Number |Add Value -> Application Number |

    完成した入力セクションは下のスクリーンショットのようになります

    ![Filled Prompt](./assets/PromptFIlled.png)

1. 進行中にテストすることは常に良い考えです。**Test**を選択してプロンプトの初期テキスト出力を確認し、Dataverseから正しい情報を取得していることを確認します。

    ![First Test](./assets/FirstTest.png)

1. このプロンプトにドキュメントを生成させたいので、プロンプトが使用しているモデルをマルチモーダル入出力をサポートするものに変更する必要があります。これを行うには、**モデルドロップダウン**を選択して**GPT-4.1**に変更します

    ![Model Select](./assets/ModelSelect.png)

1. プロンプトが出力としてWordドキュメントを生成するためには、それを埋めるためのWordテンプレートが必要です。使用できるテンプレートを用意しました。[テンプレートファイルをここからダウンロード](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/operative/09-document-generation/assets/Interview_Questions_Template.docx)して開きます。

    ::: v-pre
    > [!NOTE]
    > テンプレート自体は基本的なWordドキュメントです。知っておく必要がある重要なことは、プロンプトがテキストを挿入する場所のプレースホルダーを追加する方法です。プロンプトにテキストを挿入させたい場所には、埋めたい内容の必要なプレースホルダーテキストを入れて、下の図のように**二重の中括弧{{ JobTitle }}**で囲む必要があります。
    :::

    ![Template](./assets/Template.png)

1. これまでのところ、テキスト出力を生成するプロンプトがあります。Wordドキュメント出力を生成するには、結果パネルの右上にある**Output**ドロップダウンを選択し、**Document (preview)**オプションを選択します。

    ![Output Select](./assets/OutputSelect.png)

1. テンプレートファイルをプロンプトに関連付けるには、**Document settings**ボタンを選択し、ダウンロードしたファイルをドラッグアンドドロップするか、選択して参照します。
    ![Document Settings](./assets/DocumentSettings.png)

1. ファイルをアップロードすると、19個の識別されたフィールド（すべての中括弧プレースホルダーを探して識別）が認識されるはずです。**test**ボタンを再度選択して、プロンプトがWordドキュメントに出力されるかどうかを確認します。

    ![Document Test](./assets/DocTest.png)

1. 次のような応答が表示されるはずです。上部にドキュメントをダウンロードするリンクが表示されます。それを選択して、正しく入力されていることを確認します。

    ![Document Output Test](./assets/DocOutputBtn.png)
    ![Document Filled](./assets/DocFilled.png)

1. **Save**をクリックして新しいプロンプトを保存します

    ![Save](./assets/SavePrompt.png)

### 9.2 プロンプトを呼び出すエージェントフローの作成

次に、プロンプトをエージェントに接続する必要があります。これを行うには、プロンプトを呼び出してファイルをエージェントに返すエージェントフローを追加する必要があります。

エージェントで直接プロンプトを呼び出すのではなく、このステップを行う必要がある理由が気になるかもしれません。その理由は、現在、ファイルのcontentbytes（実際のファイルコンテンツ）を取得して、それをエージェント単独で確実にファイルアイテムとして返すことができないためです。エージェントフローは、ファイルを予測可能に抽出してエージェントに返すことができることを保証します。

それでは、エージェントフローを作成しましょう。

1. Copilot Studioで、**Tools**タブを選択します
    ![Tools Tab](./assets/ToolsTab.png)

1. **New tool**ボタンを選択します
    ![New tool](./assets/NewTool.png)

1. **Agent Flow**オプションを選択します
    ![Agent Flow Button](./assets/AgentFlowBtn.png)

1. **When an agent calls the flow**トリガーをクリックして展開し、**Add an input**ボタンを選択します

    ![Add Input](./assets/AddInputBtn.png)

1. **Text**ユーザー入力タイプを選択します

    ![Select Input Type](./assets/SelectInputType.png)

1. 入力に**ApplicationNumber**という名前を付け、説明として**What's the job application number**を入力します

    ![Input Property](./assets/TriggerInputFilled.png)

1. when an agent calls the flowトリガーの下の**+ plusボタン**を選択し、**Run a prompt**アクションを選択します

    ![Add Action](./assets/AddAction.png)

1. ドロップダウンリストから**Interview Question Document Prep**プロンプトを選択します

    ![Select the prompt](./assets/SelectPromptName.png)

1. **ApplicationNumber**入力をクリックして、**lightning bolt icon**を選択します

    ![Lightning bolt icon](./assets/inputlightningbolt.png)

1. 先ほど作成した**ApplicationNumber**入力を選択します

    ![Map Input](./assets/MapInput.png)

1. **Respond to the agent**アクションを展開してクリックし、**Add an output**を選択します

    ![Add Output](./assets/AddOutput.png)

1. 出力タイプのリストから**File**を選択します

    ![File Type](./assets/FileType.png)

1. プロパティに**InterviewFile**という名前を付けます。値には、**fx icon**をクリックして次の数式を入力し、**Add**をクリックします

    ```text
    binary(outputs('Run_a_prompt')?['body/responsev2/predictionOutput/documentOutput/contentBytes'])
    ```

    ![Formula](./assets/Formula.png)

    > [!NOTE]
    > この数式は、エージェントに返すことができるように出力からファイルを適切に抽出するために必要です。

1. **Save Draft**を選択してフローを保存します

    ![Save draft](./assets/SaveDraft.png)

1. **Overview**タブを選択します

    ![Overview tab](./assets/OverviewTab.png)

1. Detailsの横にある**Edit**ボタンを選択します

    ![Edit Name](./assets/EditName.png)

1. フロー名に**Doc Prep**、説明に**Creates an interview prep document and returns to the agent**を入力します。次に**Save**をクリックします

    ![Flow Name](./assets/FlowName.png)

1. **Designer**タブを選択します

    ![Designer tab](./assets/Designer.png)

1. **Publish**ボタンを選択してフローを公開します

    ![Publish](./assets/PublishFlowBtn.png)

### 9.3 トピックの作成

次に、トピックを追加してエージェントとこれらすべてを結び付けます。

現在、ファイルオブジェクトが毎回確実に返されることを保証する唯一の方法であるため、エージェント指示に追加するのではなく、トピックが必要です。

トピックを作成しましょう：

1. Copilot Studioで**Agents**タブをクリックし、**Interview Agent**を選択します。**Topics**タブを選択します

    ![Topics Tab](./assets/SelectTopicsTab.png)

1. **Add a Topic**ボタンと**From blank**オプションを選択します

    ![Add topic](./assets/AddTopic.png)

1. "Untitled"名を**Generate Interview Doc**に置き換えてトピックの名前を変更します

    ![Topic Name](./assets/RenameTopic.png)

1. Topic Triggerで、**description**に次のように入力します

    ```text
    This topic generates an interview prep document with applicant details, role details and interview questions.
    ```

    ![Topic Description](./assets/TopicDescription.png)

1. 面接準備ファイルを作成したい求人応募番号をトピックに渡せるようにする必要があります。これを行うには、Copilot Studioのスロットフィリングと呼ばれるAI機能を使用します。これにより、言語モデルの生成オーケストレーションが、トピックに持ち込む値を識別できます。

    これを行うには、トピックの**Details**ボタンを選択します

    ![Details](./assets/DetailsBTN.png)

1. 詳細パネルの**Input**タブを選択し、**Create a new variable**ボタンを選択します
    ![Select Input](./assets/InputNewVariable.png)

1. **Variable name**を**VarApplicationNumber**に変更します。**Description**に以下を入力します

    ```text
    Fill with the Job Application Number referenced in the chat. The number always starts with a J followed by at least 4 digits.
    ```

    他のプロパティはすべてそのままにしておきます。
 ![Input Filled](./assets/InputFilled.png)

1. トリガーの後の**+ plusアイコン**を選択し、**Add a Tool**を選択して、先ほど作成した**Doc Prep**フローをリストから見つけて選択します

    ![Select the flow](./assets/SelectFlow.png)

1. アクションの**ApplicationNumber**入力をクリックし、**... three dots**をクリックして、入力にマップする**VarApplicationNumber**変数を選択します

    ![Map Input](./assets/MapVariable.png)

1. 次に、ファイルをユーザーに返すためのメッセージノードを追加する必要があります。これを行うには、追加したアクションの下の**+ plusアイコン**をクリックし、**Send a message**アクションを選択します

    ![Add Message Node](./assets/AddMessageNode.png)

1. テキストボックスに**Here is your interview prep file:**と入力します。次に**Add**ボタンをクリックして、**File**オプションを選択します。

    ![Fill out message](./assets/MessageFill.png)

1. **Content**入力をクリックし、**... three dots**を選択して、**InterviewFile**プロパティを選択します

    ![Select File](./assets/MapFile.png)

1. **Name**入力をクリックし、**... three dots**を選択して、**Formula**タブを選択します

    ![Formula tab](./assets/SelectNameInput.png)

1. 数式ウィンドウで次の数式を入力し、**Insert**ボタンを選択します

    ```text
    Topic.VarApplicationNumber&"InterviewPrep.docx"
    ```

    ![Formula](./assets/InsertNameFormula.png)

1. **Save**ボタンを選択してトピックを保存します

    ![Save Topic](./assets/SaveTopic.png)

1. それでは、新しいトピックが機能しているかテストしましょう。テストパネルを開いて次のように入力します（J1000番号を、Job Applicationテーブルの関連する求人応募番号に置き換えてください）：

    ```text
    Create an interview prep file for job application J1000
    ```

    **Enter**を押します

    ![Test](./assets/TestPanel.png)

1. トピックが呼び出され、応募番号が渡され、フローが呼び出され、ファイルが返されることに注意してください。ドキュメントリンクをクリックして、面接準備ドキュメントがハードドライブにダウンロードされることを確認します。

    ![Test Result](./assets/TestResult.png)

1. ドキュメントを開いて、正しく入力されていることを確認します

    ![Document](./assets/OutputTest.png)

おめでとうございます！エージェントにドキュメント生成機能を正常に追加しました！

## 🎉 ミッション完了

お疲れ様でした、オペレーター！**Operation Doc Assembly**は完了しました。エージェントにドキュメント生成機能を正常に追加しました！

🚀 **次は：** 次のミッションでは、MCPサーバーの力を使って面接ミーティングのスケジュール設定と計画機能を追加する方法を学びます。

⏩ [ミッション 10](../10-mcp/index.md)に移動: MCPとの統合

## 📚 戦術リソース

📖 [プロンプトのドキュメント出力](https://learn.microsoft.com/microsoft-copilot-studio/generate-document-output-prompt?WT.mc_id=power-182762-apdunnam)

📖 [プロンプトで独自のデータを使用する](https://learn.microsoft.com/ai-builder/use-your-own-prompt-data?WT.mc_id=power-182762-apdunnam)

📖 [カスタムプロンプトの作成](https://learn.microsoft.com/ai-builder/create-a-custom-prompt?WT.mc_id=power-182762-apdunnam)

📖 [Copilot StudioでDataverseを操作する](https://learn.microsoft.com/microsoft-copilot-studio/knowledge-add-dataverse?WT.mc_id=power-182762-apdunnam)

📖 [AI Builderカスタムプロンプトの概要](https://learn.microsoft.com/ai-builder/prompts-overview?WT.mc_id=power-182762-apdunnam)

📖 [トレーニング: Dataverseデータを使用してAI Builderプロンプトを作成する](https://learn.microsoft.com/training/modules/ai-builder-grounded-prompts/?WT.mc_id=power-182762-apdunnam)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/operative/09-document-generation" alt="Analytics" />
