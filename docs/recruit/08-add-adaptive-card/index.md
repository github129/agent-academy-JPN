---
prev:
  text: 'Add new topic with trigger and nodes'
  link: '/recruit/07-add-new-topic-with-trigger'
next:
  text: 'Add an agent flow to your Topic for automation'
  link: '/recruit/09-add-an-agent-flow'
---

# 🚨 ミッション 08: アダプティブカードでトピックのユーザー対話を強化する

## 🕵️‍♂️ コードネーム: `OPERATION INTERFACE UPLIFT`

> **⏱️ 作業時間の目安:** `約45分`

🎥 **ウォークスルー動画を見る**

[![アダプティブカード動画サムネイル](./assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=RhIlzYHPCXo "YouTubeでウォークスルーを見る")

## 🎯  ミッション概要

エージェントの皆さん、あなたのミッションは、静的なユーザーエクスペリエンスに潜入し、それをリッチで動的で実行可能なアダプティブカードに置き換えることです。JSONペイロードとPower Fx式を展開して、Copilot Studioの会話を基本的なQ&Aから完全にインタラクティブなエンゲージメントに変換します。目標は、ユーザー入力を収集し、データを美しく提示し、精密さとスタイルで会話を導くことです。適応できなければ、ユーザーは知性の低いインターフェースに逃げてしまうかもしれません。

## 🔎 目標

このミッションでは、以下を学びます:

1. アダプティブカードとは何か、Copilot Studioでどのようにユーザー対話を強化するかを理解する
1. 動的コンテンツのためにJSONとPower Fx式を使用してインタラクティブなカードを構築することを学ぶ
1. アダプティブカードデザイナーとビジュアルなカード作成のための主要なコンポーネントを探る
1. エージェントトピック内でリッチでインタラクティブなフォームとデータ収集エクスペリエンスを作成する
1. レスポンシブでユーザーフレンドリーなアダプティブカードを設計するためのベストプラクティスを実装する

## 🤔 アダプティブカードとは

**アダプティブカード**は、Microsoft Teams、Microsoft Outlook、またはエージェントなどのアプリに埋め込むことができる、インタラクティブで視覚的にリッチなUI要素を作成する方法です。これは、カードのレイアウトとコンテンツを定義する構造化されたJSONオブジェクトです:

- カードに表示される要素 - テキスト、画像、ボタン
- それらの要素がどのように配置されるか
- ユーザーがフォームの送信やリンクを開くなど、どのようなアクションを実行できるか

    ![アダプティブカード](assets/8.0_01_AdaptiveCard.png)

### Copilot Studioでアダプティブカードが重要な理由

名前、メール、フィードバックをユーザーに尋ねるエージェントを構築していると想像してください。プレーンテキストだけを使用すると、会話が退屈または追いにくく感じられる可能性があります。そこでアダプティブカードの出番です!

1. **会話をインタラクティブにする** - テキストをメッセージとしてユーザーに送信する代わりに、ボタン、フォーム、画像などを表示できます。
    - 例: カードは、ユーザーにクリーンなフォームで名前とメールを入力するよう求めることができます。

1. **どこでも見栄えが良い** - アダプティブカードは、Microsoft 365 CopilotチャットやMicrosoft Teamsなど、使用されているアプリのスタイルに自動的に一致します。ダークモード、フォント、レイアウトを心配する必要はありません - 適応します。

1. **JSONで簡単に構築** - JSONコード(UIの_レシピ_と考えてください)を使用してカードを定義します。Copilot Studioは、トピックに追加する前にカードをプレビューするのに役立ちます。

1. **データを収集して使用** - カードを使用して質問し、回答を収集し、会話フロー内でそのデータを使用できます。
    - 例: ユーザーの電話番号を尋ね、その電話番号を含む確認カードを表示します。

1. **ユーザーエクスペリエンスを向上** - カードは、エージェントをよりインタラクティブに感じさせます。よりクリーンで、クリック可能で、ユーザーフレンドリーなタイプのインターフェースです。

## 🐱 _JSON_は人の名前ですか?

「ジェイソン」と発音しますが、人ではありません 😅

JSON、別名_JavaScript Object Notation_は、データを構造化するために使用される軽量フォーマットです。読み書きが簡単で、中括弧{}内のキーと値のペアのシリーズのように見えます。

これは、トピックにアダプティブカードを追加するときに使用するオプションの1つです。

![アダプティブカードノードプロパティ](assets/8.0_02_AdaptiveCardPropertiesPane.png)

## 👀 _式_を使用してアダプティブカードを構築する別のオプションが表示されます

[ミッション 07 - ノードでPower Fxを使用する](../07-add-new-topic-with-trigger/index.md#what-power-fx-can-do-in-topics)でPower Fxについて学んだことを覚えていますか? 同じことがCopilot Studio内のアダプティブカードにも適用できます。

おさらいとして、

> [!NOTE]
> Power Fxは、エージェントにロジックと動的な動作を追加するために使用されるローコードプログラミング言語です。これはMicrosoft Power Appsで使用されている言語と同じであり、開発者と非開発者の両方にとって簡単なExcelのような設計になっています。

### How Power Fx works in Adaptive Cards

When you design an Adaptive Card in Copilot Studio, you can use Power Fx formulas to:

- Dynamically insert values such as user names, dates or status.
- Format text or numbers such as show currency or round numbers.
- Show or hide elements based on conditions.
- Customize responses based on user input, variables, outputs from conversation nodes.

For example,

"`Hello`" & `System.User.DisplayName`

This formula combines the word "Hello" with the user's name dynamically.

### Why it's useful

1. **Personalization**

    You can tailor message to each user, making interactions feel more natural and relevant.

1. **Dynamic content**

    Cards can display real data from variables and outputs from conversation nodes.

1. **Smart logic**

    You can control what users see or interact with based on conditions, improving usability and reducing errors.

1. **Low-code friendly**

    Power Fx is a low-code programming language. As mentioned earlier, it's readable, intuitive and similar to Excel formulas.

## 👷🏻‍♀️ Building with the Adaptive Card Designer

The **Adaptive Card Designer** is a visual tool that lets you build interactive message cards using drag-and-drop elements like text, images, buttons, and inputs. Its purpose is to help you create rich, dynamic messages without writing complex code, making it easier to design user-friendly interfaces.

The designer tool helps you build the card visually, but behind the scenes, it’s generating the JSON object for you. You can also switch to _formula_ which enables Power Fx expressions to be used in the card to display data from else where.

## 🎨 Understanding the Adaptive Card Designer

![Adaptive Card Designer](assets/8.0_03_AdaptiveCardPropertiesPane.png)

### A) Card Elements

These are the building blocks of your adaptive card. You can drag and drop elements such as the following:

- **TextBlock** to display text.
- **Image** to show pictures.
- **FactSet** for key-value pairs.
- **Input fields** to display text boxes, date pickers, toggles.
- **Actions** to display buttons such as _Submit_, _Open URL_, or _Show Card_.

Each element has its own purpose and can be styled or configured.

### B) Card Viewer

This is the **Preview** area where you see how your card will look like in real time. As you add or edit elements, the viewer updates instantly to reflect changes. This enables you to make iterative updates and see the design output at the same time.

### C) Card Structure

This shows the **hierarchy and layout** of your card. For example:

- A card might start with a **TextBlock** for the title.
- Then a **ColumnSet** with an image on one side and text on the other.
- Followed by a **FactSet** and some **Action buttons**.

It helps you understand how elements are nested and organized.

### D) Element Properties

When you click on any element in the card, this panel lets you **customize its settings**:

- Change text size, weight, or color.
- Set image URLs or alt text.
- Configure input options like placeholder text or default values.

This is where you fine-tune each element.

### E) Card Payload Editor

This is the **raw JSON code** behind your card. Advanced users can edit this directly to:

- Use templating features.
- Copy/paste card definitions.

Even if you're new to the Adaptive Card designer, it's helpful to see how the visual design translates into codes.

> [!TIP] Tip - Check out the Adaptive Card samples
>
> 1. Browse to [https://adaptivecards.microsoft.com/designer](https://adaptivecards.microsoft.com/designer).
> 1. Select **New card** to see a list of samples you can choose and modify.
> 1. Note that this designer is external (web-based). When you build your card in the web-based Adaptive Card Designer, copy the JSON from the Card Payload Editor.
> 1. Paste the JSON into your adaptive card in your agent in Copilot Studio.

![Adaptive Card Designer Samples](assets/8.0_04_AdaptiveCardDesignerSamples.png)

## 🌵 Common use cases

The following are common use cases for Adaptive Cards in Copilot Studio when used in the **Send a message** or **Ask a question** nodes.

1. **Forms and data collection**

    Use adaptive cards to collect structured input from users, such as:

    - Leave requests
    - Feedback forms
    - Contact information
    - Appointment scheduling

1. **Displaying dynamic information**

    Shows users personalized or real-time data in a clean, readable format from enterprise sources such as ServiceNow, SAP, Dynamics 365, SharePoint etc.

    - Order summaries
    - Account balances
    - Ticket or case status
    - Upcoming events or deadlines

1. **Interactive choices**

    Let users make selections directly in the conversation:

    - Choose from a list of options, for example product categories, support topics.
    - Confirm or cancel action.
    - Rate a service or experience.

1. **Triggering actions**

    Include buttons that trigger further steps in the conversation internally or externally.

    - "Submit request"
    - "View details"

## ⭐ Best practices

Here are some best practices for creating Adaptive Cards for agents in Copilot Studio.

1. **Keep it simple and focused**

    - Design cards with a clear purpose, don’t overload them with too many elements.
    - Use concise text and intuitive layouts to guide users through the interaction.

1. **Be intentional with inputs**

    - Include only the necessary input elements such as text, date choices, to avoid overwhelming users.
    - Use labels to make inputs easy to understand.

1. **Structure for readability**

    - Use **TextBlocks** for headings and instructions.
    - Group related elements using **Containers** or **ColumnSets** to improve visual flow.

1. **Make Action elements clear**

    - Use **Action.Submit** and or **Action.OpenUrl** with clear button titles like "Submit Request" or "View Details"
    - Avoid vague labels like "Click here"

1. **Design for adaptability**

    - Assume the card may be viewed on different screen sizes.
    - Avoid fixed widths and use flexible layouts like **ColumnSets** for responsiveness.

1. **Use dynamic content when possible**

    - Bind card elements to variables or outputs from nodes using Power Fx to personalize the user experience.
    - For example, show the user's name or current status dynamically.

## 🧪 Lab 08 - Add adaptive cards and enhance topic capabilities

We're now going to learn how to enhance our topic with adaptive cards and using advanced functionality of topics and nodes.

### ✨ Use case

**As an** employee

**I want to** request a device

**So that I** can request a device from the list of available devices

Let's begin!

### Prerequisites

1. **SharePoint list**

    We'll be using the **Devices** SharePoint list from [Lesson 00 - Course Setup - Step 3: Create new SharePoint site](../00-course-setup/index.md#step-4-create-new-sharepoint-site).

    If you have not set up the **Devices** SharePoint list, please head back to [Lesson 00 - Course Setup - Step 3: Create new SharePoint site](../00-course-setup/index.md#step-4-create-new-sharepoint-site).

1. **Contoso Helpdesk Copilot**

    We're going to use the same agent created previously in [Lesson 06 - Create a custom agent using natural language with Copilot and grounding it with your data](../06-create-agent-from-conversation/index.md).

### 8.1 Create a new topic with an adaptive card for user to submit their request

We'll create a new topic that will handle a user's device request. This new topic will contain an **Ask with adaptive card** node to enable user interaction with the agent.

Let's begin!

1. Select the **Topics** tab, then select **+ Add a topic from blank**.

    ![Select Topics tab](assets/8.1_01_NewTopic.png)

1. Name the topic as the following,

    ```text
    Request device
    ```

    Enter the following as the description for the trigger.

    ```text
    This topic helps users request a device when they answer yes to the question that asks the user if they would like to request one of these devices.
    ```

    ![Topic Name and trigger Description](assets/8.1_02_TopicNameAndTriggerDescription.png)

1. Next, add an **Ask with adaptive card** node. This node will display an interactive card for the user to select which device they would like to request.

    ![Select Ask with adaptive card node](assets/8.1_03_AddAskWithAdaptiveCard.png)

1. Select the node and the **Adaptive Card Node properties** pane will appear. We're now going to edit the JSON. Select **Edit adaptive card**. Select **Edit adaptive card**.

    ![Edit adaptive card](assets/8.1_04_EditAdaptiveCard.png)

1. This is the **Adaptive Card Designer** where you can design your card and see the card design in-real time.

    Try dragging and dropping the **TextBlock** and **FactSet** card elements to the authoring canvas, the card viewer area. Notice how the card structure and card payload editor updates as the two card elements were added. You can directly update the card payload editor and the element properties pane.

    ![Drag and drop card elements](assets/8.1_05_DragAndDropCardElements.png)

1. Select **Preview** to view the card in different widths.

    ![Select preview](assets/8.1_06_PreviewAdaptiveCard.png)

1. The preview will load where you'll see different card outputs by width.

    ![Preview card at different widths](assets/8.1_07_PreviewCardWidths.png)

1. Exit out of **Preview** by selecting the **x icon** and select **Undo** in the designer to remove the two card elements previously added.

    ![Undo](assets/8.1_08_Undo.png)

1. Click into the **Card payload editor** and select all lines using the Windows keyboard shortcut of _Ctrl + A_ or using the Mac keyboard shortcut of _Command + A_, followed by deleting the lines. **Paste** the JSON from the [Request devices .JSON file](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/08-add-adaptive-card/assets/8.1_RequestDevice.json).

    ![Clear card payload editor](assets/8.1_09_SelectAll.png)

1. Notice how the **Card Preview** now includes elements that display some text and a list of available devices.

    This JSON is currently a placeholder and preview to what we'll use as the base for our card but in the form of a formula rather than JSON since we're going to reference the **global variable**, `Global.VarDevices.value`, that stores the response of the **Get items** SharePoint connector action.

    Select **Save** and select **Close** to exit from the Adaptive card designer modal.

    ![Select Save](assets/8.1_10_DeviceRequestCard.png)

1. Close the **Adaptive Card Node properties** panel by selecting the **X** icon.

    ![Close Adaptive Card Node properties panel](assets/8.1_11_ExitAdaptiveCardNodeProperties.png)

1. In the authoring canvas of the topic, you'll see the adaptive card.

    ![Device request adaptive card](assets/8.1_12_DeviceRequestCard.png)

1. Scroll to the bottom of the node and you'll see output variables. The `commentsId` and the `deviceSelectionId` were defined in the element properties. These two variables will store values from the card elements the users interact with. These values will be used downstream in the topic, which we'll learn about in the next lesson's lab.

    ![Node variable outputs](assets/8.1_13_DeviceRequestCardOutputs.png)

1. Let's next update the card from JSON to formula as we'll use Power Fx again to loop through the items returned in the **Get items** SharePoint connector action, stored in the **global variable**, `Global.VarDevices.value`, via the `value` property of the JSON response.

    > [!NOTE]
    > We created this global variable in Lab 07

    Select the card in the **Ask with Adaptive Card** node, followed by selecting the **chevron** icon and select **Formula**.

    ![Change to formula](assets/8.1_14_ChangeToFormula.png)

1. Click on the **expand** icon to enlarge the Formula field.

    ![Click on expand icon](assets/8.1_15_SelectExpand.png)

1. Click into the **Card payload editor** and select all lines using the Windows keyboard shortcut of _Ctrl + A_ or using the Mac keyboard shortcut of _Command + A_, followed by deleting the lines.

    ![Click into payload card editor](assets/8.1_16_SelectAll.png)

    Paste the Formula from the [Request Devices formula file](https://raw.githubusercontent.com/microsoft/agent-academy/main/docs/recruit/08-add-adaptive-card/assets/8.1_RequestDeviceFormula.txt).

1. In the formula, we'll loop through each SharePoint list item using the `For All` function to display the values of `Model` in the title of the choice option, and the SharePoint item `ID` is referenced as the value. We're also wrapping the values with the `If(IsBlank()` functions as the formula expects a value in order to render the adaptive card in the authoring canvas of the topic. Otherwise you'll see a message appear, "Property cannot be null"

    **Close** the card modal.

    ![Power Fx Formula](assets/8.1_17_PowerFxFormula.png)

1. **Close** the **Adaptive Card Node properties** pane.

1. **Save** the topic.

    ![Save topic](assets/8.1_18_SaveTopic.png)

### 8.2 Update agent instructions to invoke Request device topic

Now that we created the new topic that handles the device requests, we need to update the **agent instructions** to invoke the topic.

1. Select the **Overview** tab and in the **agent instructions** select **Edit**.

    ![Edit instructions](assets/8.2_01_EditInstructions.png)

1. Add a new line below the previous instruction from [Lab 07 - Add a new topic with conversation nodes, 7.3 Add a tool using a connector](../07-add-new-topic-with-trigger/index.md#73-add-a-tool-using-a-connector).

    ```text
    - If the user answers yes to the question of requesting a device, trigger [Request device]. Otherwise if they answer no to the question of requesting a device, trigger [Goodbye].
    ```

    Select the entire topic placeholder in square brackets and delete the placeholder.

    ![Request device placeholder](assets/8.2_02_ReplaceRequestDevicePlaceholder.png)

1. Type in `/Req` and select the **Request devices** topic.

    ![Request devices topic](assets/8.2_03_ReferenceRequestDeviceTopic.png)

1. Repeat the same steps for the next topic placeholder, **[Goodbye]**. Select the entire topic placeholder in square brackets and delete the placeholder. Type in `/Goodbye` and select the **Goodbye** topic.

    - When the user answers **Yes** to the agent asking if they would like request a device, the agent will redirect from the **Available devices** topic to the **Request devices** topic.

    - Otherwise if the user answers **No**, the agent redirect from the **Available devices** topic to the **Goodbye** topic.

    **Save** the updated instructions.

    ![Redirect to Request device topic](assets/8.2_04_ReferenceGoodbyeTopic.png)

1. Let's now test our the redirection from the _Available devices_ topic to the _Request devices_ topic. Select the **Test** to load the testing pane select **Refresh**.

    Then select the **Activity map** icon in the test pane, followed by enabling **Track between topics**. This will allow us to see the _Available devices_ topic has redirected to the _Request devices_ topic.

    OK, we're good to test! Enter the following in the test pane.

    ```text
    I need a laptop
    ```

    ![Test agent](assets/8.2_05_TestAgent.png)

1. The agent will respond with the list of available devices followed by the question of asking the user if they would like to request a device. Copy and paste the following,

    ```text
    yes please
    ```

    ![Test Request device](assets/8.2_06_TestRequestDeviceTopic.png)

1. We'll next see that the agent has redirected to the **Request device** topic. The agent invoked this topic as per the instructions we added.

    The adaptive card with the interactive elements will now be displayed as message to the user.

    ![Question node](assets/8.2_07_AdaptiveCardQuestion.png)

1. We've now successfully tested 😄 our _Available devices_ topic redirecting to the _Request devices_ topic. We'll be adding more enhancements to this topic in the next lesson's lab.

    Refresh the test pane.

    ![Refresh test pane](assets/8.2_08_RefreshTestPane.png)

## ✅ ミッション完了

おめでとうございます! 👏🏻 Power Fx式を使用して変数からデータを表示するアダプティブカードを追加する方法を学び、あるトピックから別のトピックにリダイレクトする方法も学びました。小さなサイズのトピックを作成すると、エージェントがより整理されるだけでなく、エージェントとの会話フローのさまざまな部分をユーザーに案内するのにも役立ちます。

これで**ラボ 08 - アダプティブカードでユーザー対話を強化する**は終了です。下のリンクを選択して次のレッスンに進んでください。次のレッスンのラボでは、このラボのユースケースを拡張します。

⏭️ [**自動化のためにトピックにエージェントフローを追加する**レッスンに進む](../09-add-an-agent-flow/index.md)

## 📚 戦術的リソース

🔗 [Copilot Studioでアダプティブカードを使用する](https://learn.microsoft.com/microsoft-copilot-studio/guidance/adaptive-cards-overview?WT.mc_id=power-172619-ebenitez)

🔗 [メッセージを送信ノードでアダプティブカードを追加する](https://learn.microsoft.com/microsoft-copilot-studio/authoring-send-message#add-an-adaptive-card?WT.mc_id=power-172619-ebenitez)

🔗 [Power Fxを使用して式を作成する](https://learn.microsoft.com/microsoft-copilot-studio/advanced-power-fx?WT.mc_id=power-172619-ebenitez)

📺 [Power FXでアダプティブカードを構築する](https://aka.ms/ai-in-action/copilot-studio/ep8)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/recruit/08-add-adaptive-card" alt="Analytics" />
