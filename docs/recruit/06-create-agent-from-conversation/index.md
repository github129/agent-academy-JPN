---
prev:
  text: 'Using a Pre-Built Agent'
  link: '/recruit/05-using-prebuilt-agents'
next:
  text: 'Add new topic with trigger and nodes'
  link: '/recruit/07-add-new-topic-with-trigger'
---

# 🚨 ミッション 06: Copilotで自然言語を使用してカスタムエージェントを作成し、データでグラウンディングする

## 🕵️‍♂️ コードネーム: `OPERATION AGENT FORGE`

> **⏱️ 作業時間の目安:** `約75分`

🎥 **ウォークスルー動画を見る**

[![カスタムエージェント作成動画サムネイル](./assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=qZTtQVncGFg "YouTubeでウォークスルーを見る")

## 🎯 ミッション概要

エージェントメーカー、お帰りなさい。このミッションでは、Copilot Studioの最も強力な機能の指揮席に座ります。自然言語のみを使用してカスタムエージェントをゼロから作成し、独自のデータでスーパーチャージします。

これは単なるチャットボットではありません。あなたは、推論し、応答し、実際のエンタープライズ情報を参照できる、ナレッジを強化されたデジタル同僚を構築しています。

選択する武器は? 自然言語です。ミッションは? SharePoint、アップロードされたファイル、または会社のURLを使用してIT関連の質問に答える、完全にカスタマイズされたヘルプデスクエージェントを設計、トレーニング、テストすることです。

エージェントをゼロから構築しましょう。

## 🔎 目標

このミッションでは、以下を学びます:

1. カスタムエージェントとは何か、事前構築済みテンプレートとどう違うかを理解する
1. Copilotを使用した自然言語プロンプトと会話型デザインでエージェントを作成する
1. SharePoint、ドキュメント、Webサイトを含むエンタープライズナレッジソースでエージェントをグラウンディングする
1. 生成オーケストレーションと、エージェントが複数のデータソースを使用して動的に検索および応答する方法について学ぶ
1. 独自のデータから質問に答えることができる、完全に機能するITヘルプデスクエージェントを構築してテストする

## 🤔 _カスタム_エージェントとは

カスタムエージェントは、特定のタスクや質問でユーザーを支援するために、Copilot Studioで作成および設計するチャットボットまたは仮想アシスタントです。カスタムと呼ばれる理由は以下の通りです:

- **目的を決定する** - ユーザーが休暇申請、注文ステータスの確認、IT関連の質問の支援を行えるようにします。
- **会話を定義する** - エージェントが何を言い、どのように応答するかを定義します。
- **独自のデータでグラウンディングする** - 組み込みでサポートされているナレッジリソースを通じてエンタープライズデータに接続します。
- **独自のシステムまたはアプリケーションに接続する** - コネクタ、フロー、REST API、モデルコンテキストプロトコルサーバーから選択します。

> [!NOTE]
> このように考えてください: ユーザーと会話し、質問への回答、プロセスに必要な情報の収集、エンタープライズデータへの接続など、ユーザーのためにタスクを完了できる独自のデジタルヘルパーを構築しています。

### 🤖 カスタムエージェントは何ができるか

カスタムエージェントは以下を実行できます:

- 名前、日付、設定などの情報をユーザーに尋ねる。
- その情報をデータベースまたはテーブルに保存する。
- 尋ねられた質問に基づいてデータを検索し、回答する。
- ユーザーが直接エージェントと対話することなく自律的に動作する。
- 直接的なユーザー操作を通じてオンデマンドで、またはメールの送信やレコードの作成などを自律的にアクションをトリガーする。

### 👩🏻‍💻  なぜカスタムエージェントを使用するのか

- 反復的なタスクを自動化して時間を節約する。
- ユーザーにフレンドリーでガイド付きの体験を提供する。
- ビジネスやプロジェクトのニーズに合わせてカスタマイズする。

### ✨ 例

従業員が休暇申請を行うのを支援するカスタムエージェントを構築します。

名前、休暇日、マネージャーの名前を尋ね、SharePointリストなどの休暇申請を管理する指定されたシステムに情報を保存します。

これで、従業員はSharePointリストに移動して新しいアイテムを作成する代わりに、エージェントとチャットするだけで済みます。

## 🗣️ 自然言語を使用してエージェントを作成する

以前、[レッスン 05 - 事前構築済みエージェントですぐに開始する](../05-using-prebuilt-agents/index.md)で、事前構築済みエージェントテンプレートを使用してCopilot Studioでエージェントを迅速に構築する方法を学びました。このレッスンでは、Copilotを使用した会話型作成エクスペリエンスに深く入り込みます。Copilot Studioでは、会話をするように、Copilotとチャットすることでエージェントを簡単に構築できます。

Copilot Studioでは、エージェントを作成するためにコードを書く必要はありません。代わりに、エージェントに何をさせたいかを平易な言語で説明すると、Copilotがチャットのようなエクスペリエンスを通じて段階的に構築を支援します。

## 🌱 でも「何が欲しいかを説明する」のは初めて - どうすればいいの?

カスタムエージェントを作成するために自然言語で説明することは、新しい概念かもしれません。Microsoftの製品やサービス全体でCopilotを使用するときは常に、_プロンプト_の形式で自然言語を使用しています。

プロンプトは、AIエージェントに何をさせたいかを伝えるために与えるメッセージまたは指示です。アシスタントに道順を教えるようなものと考えてください。指示が明確であればあるほど、アシスタントが理解して行動しやすくなります。

### 🪄 プロンプトが重要な理由

- エージェントの動作をガイドする。
- エージェントがどのような会話をすべきかを理解するのに役立つ。
- 優れたプロンプトは、エージェントをより役立つ、正確なものにする。

### 📝 優れたプロンプトを書くためのヒント

- 明確かつ具体的に - エージェントに何をさせたいかを正確に言う。
- ユーザーのように考える - ユーザーは何と言うか? エージェントは何と答えるべきか?
- 例を含める - 可能であれば、サンプルのやり取りを提供する。

> [!TIP] ✨ 例
>
> HRチームが休暇申請を支援するエージェントを必要としているとしましょう。
>
> プロンプトは次のようになります、
>
> `ユーザーが休暇申請を送信するのを支援するエージェントを構築したい。ユーザーが休暇を申請したいと言った場合、エージェントは名前、休暇の開始日、休暇の終了日、マネージャーの名前を尋ねる必要があります。ユーザーがこの情報を提供したら、エージェントはそれを「Vacation Requests」というSharePointリストに保存し、専用のMicrosoft Teamsチャネルに通知を投稿する必要があります。`
>
> このプロンプトがうまくいく理由:
>
> - **目標を明確に述べている** - 休暇申請の送信
> - **ユーザーの対話を説明している** - ユーザーが何を言い、エージェントが何を尋ねるべきか
> - **必要なデータをリストしている** - 名前、開始日、終了日、マネージャー
> - **データの保存先を述べている** - Vacation RequestsというSharePointリスト

## 🔮 エージェントを作成しました... 次にナレッジでグラウンディングするにはどうすればいいですか?

Copilot Studioでは、ナレッジソースは、エージェントがより良い回答を提供するために情報を見つけることができる場所です。これらのソースを追加すると、エージェントは、Power Platform、Dynamics 365、Webサイト、および会社が使用するその他のシステムまたはサービスなどの場所からエンタープライズデータを取得できます。

これらのソースはAIと連携して、ユーザーの質問により正確に応答するのを支援します。これは、**生成オーケストレーション**として知られるものによって実現されます。

### 🌿 エージェントのコンテキストでの生成オーケストレーションとは

生成オーケストレーションとは、エージェントがAIを使用して、組み込みの言語スキルと追加されたナレッジソースからの情報を組み合わせて、質問への回答方法を動的に決定することを意味します。

ユーザーが質問すると、エージェントは:

- AIを使用して質問を理解する。
- 不足している情報について、その場で質問を生成してユーザーに尋ねることができる。
- 最も関連性の高いナレッジソースを選択する。
- それらのソースから回答を検索する。
- 見つけた情報を使用して、自然で役立つ応答を生成する。

### 🏦 ナレッジソースが重要な理由

1. **よりスマートな回答** - ナレッジソースを追加すると、エージェントは組織の実際のデータを使用して、より良く、より正確な回答を提供できます。

1. **手作業の削減** - 考えられるすべての応答を書く必要はありません。エージェントは追加されたソースを検索して自動的に応答できます。

1. **信頼できる情報を使用** - エージェントは、Dataverse、SharePoint、会社のWebサイトなど、すでに使用しているシステムから回答を取得できるため、ユーザーは信頼できる情報源から信頼性の高い情報を得ることができます。

1. **生成AIと連携** - ナレッジソースとAIは、エージェントが質問を理解し、質問が事前にプログラムされていなかったり、スタータープロンプトとして追加されていなくても、自然に応答するのを支援します。

1. **柔軟で拡張可能** - セットアップ中または後の時点でいつでもナレッジソースを追加でき、ニーズの変化に応じてエージェントはよりスマートに成長します。

> [!TIP] ✨ 例
>
> 従業員のHR関連の質問を支援するエージェントを構築するとします。会社のHRポリシードキュメントとSharePointサイトをナレッジソースとして追加します。
>
> 従業員が_「私は何日の休暇を取得できますか?」_と尋ねると、エージェントは生成オーケストレーションを使用してそれらのソースを検索し、手動でその回答を書く必要なく、正しいポリシーで返信します。これにより、従業員が権利について尋ねる可能性のあるすべての質問を考慮する必要がなくなり、時間を節約できます。

## 追加できるナレッジソースの種類

1. **パブリックWebサイト**
    - **できること:** Bingを使用して特定のWebサイト(会社のサイトなど)を検索します。
    - **便利な理由:** FAQや製品の詳細などの公開情報を取り込むのに最適です。

1. **ドキュメント**
    - **できること:** PDFやWordファイルなど、エージェントに直接アップロードするドキュメントを使用します。これらのアップロードされたファイルは、Dataverseに安全に保存されます。
    - **便利な理由:** 内部ガイド、マニュアル、またはポリシーに基づいて質問に答えることができます。

1. **SharePoint**
    - **できること:** Microsoft Graph Searchを使用してSharePointフォルダーまたはファイルに接続します。
    - **便利な理由:** SharePointに保存されているチームドキュメント、HRポリシー、またはプロジェクトファイルにアクセスするのに最適です。

1. **Dataverse**
    - **できること:** Dataverse環境のテーブルと行からの構造化データを使用し、エージェントの応答を改善するためにテーブルと列の同義語と用語集の定義を適用できます。
    - **便利な理由:** 顧客情報など、Dataverseに保存されているエンタープライズデータを検索する必要がある場合。

1. **コネクタを使用したリアルタイムナレッジ**
    - **できること:** ユーザー自身の権限を使用して、会話中にSalesforce、ServiceNow、Dynamics 365、AzureSQL、Databricksなどの他のエンタープライズシステムからライブデータにエージェントがアクセスできるようにします。
    - **便利な理由:** データを保存または複製することなく、最新で安全かつ正確な応答を提供し、エージェントをよりスマートで安全にします。

1. **Azure AI Search**
    - **できること:** セマンティック検索とベクトル検索を使用して、Azureに保存されている大量のドキュメントセットをエージェントが検索し、ユーザーの質問を理解できるようにします。
    - **便利な理由:** 複雑なデータソースから正確で信頼できる回答を提供し、引用をサポートし、安全なアクセス制御を備えた大規模なドキュメントコレクションに適切にスケーリングします。

## 🔒 Note on security

### Knowledge source authentication

Some sources such as SharePoint and Dataverse require user authentication. This means the agent will only reference data in its response that the user is allowed to see. Whereas other sources may have additional configuration required for the agent to connect to it such as Azure AI Search which requires an Azure account and specifying an authentication type.

## Improving your agent's responses in Copilot Studio

After your agent is provisioned from the conversational creation experience, you'll want to test your agent against the instructions Copilot generated from your prompt. Improving your agent’s responses in Copilot Studio is all about making sure it understands your goals clearly and has the right information to work with.

1. **Refine the agent instructions** - this is where you tell your agent how it should behave. Use clear, specific language.

    For example:

    ✅ “Act like a friendly customer support agent who explains things simply.”

    ❌ “Be helpful.” (Too vague)

1. **Check the tone and language** - make sure the agent’s tone matches your audience.

    You can set it to be:

    - Friendly and casual.
    - Professional and concise.
    - Supportive and patient.

1. **Add or update knowledge sources** - if your agent needs to answer questions about a topic, make sure it has access to the right information.

    - Add links to websites, documents, or FAQs.
    - Keep the content up to date.
    - Use clear, well-structured information.

1. **Use Topics and Triggers** - If your agent needs to handle specific tasks or conversations, you can create topics with trigger phrases. This helps guide the conversation more precisely. We'll learn more about this in the following lesson.

1. **Test with real questions** - try asking your agent the kinds of questions users might ask.

    If the answers aren’t great:

    - Adjust the system instructions.
    - Add more examples or knowledge.
    - Rephrase your questions to see how it responds.

1. **Review and iterate** - improving an agent is an ongoing process!

    After publishing:

    - Collect feedback from users.
    - Watch for common questions or confusion.
    - Keep refining the agent’s setup.

## 🧪 Lab 06: Create a custom agent in Copilot Studio

We're now going to learn how to create a custom agent that can chat over your data

### ✨ Use case

We'll use the same use case from [Lesson 03 - Create a declarative agent for Microsoft 365 Copilot](../03-create-a-declarative-agent-for-M365Copilot/index.md#use-case-scenario)

**As an** employee

**I want to** get quick and accurate help from the IT helpdesk agent for issues like device problems, network troubleshooting, printer setup

**So that I can** stay productive and resolve technical issues without delays

Let's begin!

### ✨ Prerequisites

- **SharePoint site**

We'll be using the **Contoso IT** SharePoint site from [Lesson 00 - Course Setup - Step 3: Create new SharePoint site](../00-course-setup/index.md#step-4-create-new-sharepoint-site).

If you have not set up the **Contoso IT** SharePoint site, please head back to [Lesson 00 - Course Setup - Step 3: Create new SharePoint site](../00-course-setup/index.md#step-4-create-new-sharepoint-site).

- **Solution**

We'll be using the **Contoso Helpdesk Agent** solution from [Lesson 04 - Creating a Solution for your agent](../04-creating-a-solution/index.md#41-create-a-solution-publisher).

If you have not set up the **Contoso Agent** solution, please head back to [Lesson 04 - Creating a Solution for your agent](../04-creating-a-solution/index.md#41-create-a-solution-publisher).

### 6.1 Use natural language to create an agent with Copilot

> [!WARNING] Copilot questions may differ across sessions
>
> The Copilot conversational creation experience can vary each time where the provided questions for guidance may be slightly different than previously.

1. Navigate to the Home page of Copilot Studio and in the field, enter the following prompt which describes the IT help desk agent. The prompt includes the goal of the agent, the context, the expected tasks and format of the agent's response.

    ```text
    You are an IT help desk agent. Your goal is to assist users with their IT issues. You can access information from our company's knowledge base at https://support.microsoft.com/en-us. Your responses should be polite and helpful. If a user reports a slow computer, ask about the age of the device, current software versions, and if they've recently installed any new programs. If a user is experiencing trouble logging into their email, guide them through password reset procedures. You should be concise and informative, using step-by-step instructions with bullet points when appropriate.
    ```

    ![Enter prompt](./assets/6.1_01_Prompt.png)

1. The conversational creation experience with Copilot will next load. You'll see Copilot is in progress of responding to you.

    ![Copilot conversational creation experience](./assets/6.1_02_ConversationalCreationExperienceLoads.png)

1. Copilot confirms the agent has been set up with the instructions provided, and is asking for confirmation on the name of the agent. We'll ask Copilot to name our agent as,

    ```text
    Contoso Helpdesk Agent
    ```

    ![Rename the agent](./assets/6.1_03_AgentName.png)

1. Copilot performs the request and we'll see that the name of the agent has been updated in the agent pane. Copilot next asks us to refine the instructions. It's asking how we should respond to particular issues and we'll request that it acknowledges the issue, provide examples of topics to answer, and format the response as bullet points.

    Copy and paste the following, and submit the request to Copilot.

    ```text
    Prioritize urgent requests. Examples of IT issues or scenarios to help with: device problems, network connectivity, log in issues. When troubleshooting, first acknowledge their issue and respond with empathy, then provide step by step guidance using bullet points and ask if they require further assistance.
    ```

    ![Refine agent instructions](./assets/6.1_04_RefineInstructions.png)

1. The instructions of the agent will be updated after Copilot has received the request. Notice how on the right hand side pane, that starter prompts have now appeared. These were formed based on our instructions.

    Next, Copilot is asking for public websites to ground the agent's knowledge.

    Copy and paste the following, and submit the request to Copilot.

    ```text
    https://support.microsoft.com
    ```

    ![Add publicly accessible website](./assets/6.1_05_KnowledgeSource.png)

1. The public website will be added as a knowledge source. Copilot is asking if additional knowledge sources are to be added. We don't need to add additional public websites.

    Copy and paste the following, and submit the request to Copilot.

    ```text
    Proceed with setup
    ```

    ![Proceed with setup](./assets/6.1_06_ProceedWithSetup.png)

1. Copilot confirms the setup of our Contoso Helpdesk Agent is complete but we'll add one more modification, we're going to request that our agent does not answer HR related questions. This lets our agent know that it should not answer HR related questions asked by users.

    Copy and paste the following, and submit the request to Copilot.

    ```text
    Do not provide assistance to questions related to HR, examples are: What is my vacation leave balance? How many sick days do I have? What's the URL to our payroll portal? 
    ```

    ![Do not answer HR related questions](./assets/6.1_07_DoNotTalkAbout.png)

1. The instructions will be updated to not provide assistance with questions related to HR. We don't need to make further updates, our agent is ready to be created.

    ![Agent instructions updated](./assets/6.1_08_AgentInstructionsUpdated.png)

1. Before we create our agent, let's do a couple of things.

    First, select the **Configure** tab to view the agent details defined from our conversation with Copilot. This is where you'll see the Name, Description, Instructions, Knowledge and Suggested/Starter prompts.

    ![View agent details](./assets/6.1_09_ViewAgentDetails.png)

1. Secondly, let's test our agent. Copy and paste the following, and submit the question to our agent.

    ```text
    How can I check the warranty status of my Surface?
    ```

    ![Test agent](./assets/6.1_10_TestAgent.png)

1. The response to the question will then display where the answers are in the format of a step-by-step guide using bullet points. Great, our agent works! 🙌🏻

    ![Agent Response](./assets/6.1_11_AgentResponse.png)

1. Lastly, we'll double check the solution that our agent will be created in, is the solution we created and selected as the preferred solution in [Lesson 04 - Create a new solution](../04-creating-a-solution/index.md#42-create-a-new-solution).

    Select the **ellipsis icon (...)** and select **Update Advanced Settings**.

    ![Update Advanced Settings](./assets/6.1_12_UpdateAdvancedSettings.png)

1. The **Advanced Settings** modal will appear and we can see our solution created from earlier is selected by default. This is due to selecting our solution as the preferred solution in [Lesson 04 - Create a new solution](../04-creating-a-solution/index.md#42-create-a-new-solution).

    Select **Cancel.**

    ![View of Advanced Settings](./assets/6.1_13_AdvancedSettings.png)

1. Let's now create our custom agent! Select **Create**.

    ![Select Create](./assets/6.1_14_CreateAgent.png)

1. Copilot Studio will begin provisioning our agent.

    ![Setting up agent](./assets/6.1_15_SettingUpAgent.png)

1. Once our agent has been provisioned, we can see the details of the agent reflect what we requested during our Copilot conversational creation experience. Scroll down to review the agent where you'll see the name, description, instructions, the knowledge sources and the suggested prompts. The orchestration mode is enabled by default and the default model is used for the response model of the agent.

    ![Agent created](./assets/6.1_16_AgentCreated.png)

    ![Knowledge sources](./assets/6.1_17_KnowledgeSources.png)

    ![Suggested prompts](./assets/6.1_18_SuggestedPrompts.png)

1. Let's now test our newly created agent. In the **Test** pane on the right hand side, select the **Activity Map** icon.

    ![Select Activity Map](./assets/6.1_19_ActivityMap.png)

1. Enter the following question in the **Test** pane.

    ```text
    How do I find my Windows 11 product key?
    ```

    ![Test newly created agent](./assets/6.1_20_TestAgent.png)

1. The Activity map will then load which shows us in real-time what path the agent is processing. In this scenario, our agent has understood the question and searches the knowledge sources. Currently we have one source which is the public website we added earlier using Copilot, which is what the agent is reviewing.

    ![Reviewing knowledge sources](./assets/6.1_21_ReviewingSources.png)

1. Our agent then responds with answers that are outlined as bullet points, as defined in the instructions. The response has references to the web pages that the agent formed its response from. This enables users to verify the source of the answer.

    ![References in response](./assets/6.1_22_Response.png)

1. You can also review the response and its sources by scrolling down the **Knowledge modal** in the Activity map.

    ![Referenced sources](./assets/6.1_23_ReferencedSources.png)

Congratulations! You've built your first custom agent with Copilot in Copilot Studio 🙌🏻

### 6.2 Add an internal knowledge source using a SharePoint site

Previously with Copilot, we added a public website as an external knowledge source for our agent during the conversational creation experience. We're now going to add an internal knowledge source using a SharePoint site. This will be the SharePoint site you created during [Lesson 00 - Course Setup](../00-course-setup/index.md#step-4-create-new-sharepoint-site).

1. Select **+ Add knowledge**.

    ![Select Add knowledge](./assets/6.2_01_AddKnowledge.png)

1. Select **SharePoint**.

    ![Select SharePoint](./assets/6.2_02_SelectSharePoint.png)

1. Paste in the **address of the SharePoint site** created in [Lesson 00 - Course Setup](../00-course-setup/index.md#step-4-create-new-sharepoint-site) in the SharePoint URL field and select **Add**.

    ![Enter SharePoint site URL](./assets/6.2_03_AddSharePointURL.png)

1. Update the **name** of the SharePoint site to `Contoso IT` and select **Add**.

    ![Update SharePoint site name](./assets/6.2_04_UpdateNameAddToAgent.png)

1. The SharePoint site has now been added as a knowledge source with a status of _Ready_. The Status column will show whether the knowledge source has been loaded/connected to successfully, or if there is an issue.

    ![SharePoint site status](./assets/6.2_05_SharePointStatus.png)

### 6.3 Add an internal knowledge source by uploading a document

We'll now add another internal knowledge source by uploading a document directly to our agent.

1. Select **Add knowledge**.

    ![Select Add knowledge](./assets/6.3_01_AddKnowledge.png)

1. Select **Upload file** or **Select to browse**.

    ![Select upload files](./assets/6.3_02_UploadFile.png)

1. Download this [sample file](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/06-create-agent-from-conversation/assets/Contoso_Guest_WiFi_Connection_Guide.docx) and select it in your File Explorer. Select **Open**.

    ![Select document](./assets/6.3_03_SelectFile.png)

1. The file has been selected for upload. Select **Add to agent** next.

    ![Select Add to Agent](./assets/6.3_04_AddToAgent.png)

1. The document will be in the process of being added to the agent. Wait until the upload has completed, do not close the browser window. The status of the document will initially show as _In progress_, wait until the status has been updated to **Ready** before testing your agent.

    ![File status](./assets/6.3_05_FileStatus.png)

Let's now test our agent!

### 6.4 Test agent

We'll test our three knowledge sources by asking questions to our Contoso Helpdesk Agent.

1. Select the **refresh** icon in the test pane, followed by selecting the **activity map** icon.

      ![Refresh icon](./assets/6.4_01_RefreshAndActivityMap.png)

1. Enter the following question to test our public website (external) knowledge source.

      ```text
      How can I find the serial number on my Surface device?
      ```

      ![Enter prompt to test website knowledge source](./assets/6.4_02_TestQuestion1.png)

1. You'll next see the agent reviewing the knowledge sources and providing a response using the website knowledge source.

      ![Web page referenced in response](./assets/6.4_03_ReviewingSources.png)

1. A response will be returned an notice how there are references to the web page it formed its answer from. If you scroll down the knowledge modal in the activity map, you'll see the other knowledge sources the agent searched, which is the SharePoint site and the uploaded file.

    However these were not used as in the **Referenced sources** section, the website knowledge source was only referenced. The answer was grounded using the website knowledge source. If you select the references, you'll be directed to the web page.

    ![Knowledge sources referenced and searched](./assets/6.4_04_ReferencedSources.png)

1. Let's now test both our SharePoint site knowledge source and document knowledge source in a single message. Enter the following question.

    ```text
    How can I access our company Contoso VPN? How do guests connect to the Contoso Guest wifi?
    ```

    ![Test SharePoint and document knowledge sources](./assets/6.4_05_TestQuestion2.png)

1. Once again you'll see the agent reviewing the three knowledge sources to generate a response to the questions our single message. The agent responds to both questions in a single message, and separately references the SharePoint page and document of where it generated its response from.

    In the knowledge modal in the activity map, you'll see the SharePoint site and document used as the reference sources. You have full visibility of what knowledge sources were used to answer both questions.

    ![Knowledge sources referenced](./assets/6.4_06_ReferencedSources.png)

1. It's always good to verify the generated response is correct. Select the SharePoint site reference and the FAQs SharePoint page will load where you can scroll down to review the VPN instructions.

    ![Review SharePoint page](./assets/6.4_07_VerifySharePoint.png)

1. Next, select the document reference and a modal will appear with the text from the document that reflects the answer.

    ![Review document](./assets/6.4_08_VerifyDocument.png)

The agent can answer multiple questions in a single message, and search the knowledge sources + reference the knowledge sources in its response. Make sure to always verify the response is correct by reviewing the references.

## ✅ ミッション完了

おめでとうございます! 👏🏻 3つの異なるナレッジソースからのデータをチャットできる独自のカスタムエージェントを作成するために自然言語を使用する方法を学びました 🙌🏻

これで**ラボ 06 - Copilotでエージェントを作成する**は終了です。下のリンクを選択して次のレッスンに進んでください。このラボで作成したカスタムエージェントは、次のレッスンのラボで使用されます。

⏭️ [**トリガーで新しいトピックを追加する**レッスンに進む](../07-add-new-topic-with-trigger/index.md)

エリートへようこそ。あなたは今、あなたの言語を話し、あなたのデータを参照し、チームをサポートするデジタルエージェントを作成する方法を知っています。続けてください—あなたのミッションはまだ始まったばかりです。

## 📚 戦術的リソース

🔗 [クイックスタート: エージェントを作成してデプロイする](https://learn.microsoft.com/microsoft-copilot-studio/fundamentals-get-started?context=%2Fmicrosoft-365-copilot%2Fextensibility%2Fcontext/?WT.mc_id=power-172617-ebenitez)

🔗 [エージェントを作成および削除する](https://learn.microsoft.com/microsoft-copilot-studio/authoring-first-bot?WT.mc_id=power-172617-ebenitez)

🔗 [主要な概念 - エージェントの作成](https://learn.microsoft.com/microsoft-copilot-studio/authoring-fundamentals/?WT.mc_id=power-172617-ebenitez)

📺 [自然言語を使用してカスタムエージェントを作成する](https://aka.ms/ai-in-action/copilot-studio/ep1)

📺 [エージェントにナレッジを追加する](https://aka.ms/ai-in-action/copilot-studio/ep2)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/recruit/06-create-agent-from-conversation" alt="Analytics" />
