---
prev:
  text: 'Integrate with MCP Servers'
  link: '/operative/10-mcp'
next:
  text: 'Securing Your Operative Badge'
  link: '/operative/course-completion-badges-operative'
---

# ユーザーからのフィードバックの収集

## 🕵️‍♂️ コードネーム: `OPERATION ECHO`

> **⏱️ 作戦時間:** `約45分`

## 🎯 ミッション概要

お帰りなさい、エージェント。[ミッション 10](../10-mcp/index.md)では、MCPサーバーとの統合によってエージェントを拡張する方法を学びました。

あなたのミッションは、受け入れるならば、**Operation Echo**です。これは、デプロイされたAIエージェントから実用的なフィードバックを抽出することに焦点を当てた重要なインテリジェンス収集ミッションです。会話型インテリジェンスの世界では、ユーザー満足度データは貴重です。このミッションでは、2つの主要なインテリジェンス収集方法を学びます：

**フェーズ 1: サーベイランス** - 組み込みのリアクションメカニズム（👍🏻/👎🏻）を展開してユーザーの感情を監視します。

**フェーズ 2: アクティブエンゲージメント** - より深い洞察が必要な場合に、ターゲットを絞ったインテリジェンス収集のためのカスタムAdaptive Cardフィードバックシステムを実装します。

*聞き、分析し、適応する* - これがユーザーインテリジェンスを処理する際のオペレーターの信条です。

## 🔎 目標

このミッションでは、以下のことを学びます：

1. 組み込みのサムズアップ/ダウンリアクションを使用してユーザーからフィードバックを収集する方法
1. Copilot StudioのAnalyticsダッシュボードを使用してフィードバックデータを分析する方法
1. Adaptive Cardを使用してカスタムフィードバック収集を作成する方法
1. CSAT評価に基づいて条件付きフィードバックフローを実装する方法
1. 高度なフィードバック追跡のためにAzure Application Insightsにカスタムテレメトリイベントをログに記録する方法

## 🐿️ ユーザーフィードバックの重要性

ユーザーフィードバックの収集は、会話型エージェントのパフォーマンスとユーザー満足度を向上させるために不可欠です。Microsoft Copilot Studioでは、ユーザーがAI生成された応答を受け取った後にフィードバックを収集する2つの主要なメカニズムがあります：

- **組み込みのサムズアップ/ダウンリアクション** - ユーザーが各応答に👍🏻または👎🏻をクリックできるデフォルトのすぐに使える機能。
- **Adaptive Cardによるカスタムフィードバック** - 開発者が会話にAdaptive Cardを挿入してフィードバック（評価やコメントなど）を収集するカスタマイズ可能なアプローチ。

### なぜフィードバックを収集するのか？

エージェント応答後のユーザーフィードバックの収集は、継続的な改善にとって重要です。満足度を定量化し、知識のギャップを特定し、Copilotエージェントの回答を改善する方法を直接通知するのに役立ちます。フィードバックの傾向とコメントを分析することで、より良いユーザーエクスペリエンスにつながる機能強化の優先順位を付けることができます。

## 💬 組み込みのサムズアップ/ダウンリアクション

Copilot Studioは、エンドユーザーが各エージェント応答にサムズアップまたはサムズダウンで反応できる組み込みのリアクション機能を提供します。この機能は、すべての新規および既存のCopilot Studioカスタムエージェントでデフォルトで有効になっており、エージェントが使用される一般的なチャネルに表示されます：

- Test Chat（Copilot Studioのオーサリングキャンバス内）
- Web（デモまたは埋め込みWebサイト）
- Microsoft Teams（エージェントがTeamsアプリとしてデプロイされている場合）
- カスタムWebチャットSDK統合
- Power Apps/Dynamics 365チャネル（ライブチャットウィジェットなど）

各AI応答の後、ユーザーは👍🏻/👎🏻アイコンを含む小さなUIを見ることができます。これらのアイコンのいずれかをクリックするだけでフィードバックを提供できます。オプションで、リアクションの後、ユーザーは評価の理由（たとえば、なぜサムズダウンをしたか）を説明するコメントを追加するよう求められます。これらのコメントは定性的な洞察を提供し、レビュー用に会話トランスクリプト（Dataverse）に保存されます。

- Copilot Studio Analyticsページは、合計リアクションと肯定的なフィードバックと否定的なフィードバックの内訳を集約します。
- ユーザーが評価とともにコメントを提供した場合、それは会話トランスクリプトに保存されます。これらのコメントは、Analytics UIまたはDataverseレコード（`conversationtranscript`テーブル経由）から直接コンテキスト（たとえば、何が「役に立たなかった」のか）を表示できます。

## 🪣 サムズリアクションの目的と価値

サムズアップ/ダウンシステムの主な目的は、応答レベルでユーザー満足度を測定することです。各回答がユーザーのニーズを満たしたかどうかについて、即座に詳細なフィードバックを提供します。主な利点は次のとおりです：

- **迅速な感情シグナル**: サムズアップはユーザーが満足したことを意味し、サムズダウンは不満を示します。この二値信号は、ユーザーが提供しやすく、開発者が大規模に解釈しやすいものです。
- **集約された「満足度」メトリック**: *Copilot Studio Analytics*では、「Reactions」セクション（より広範な満足度分析の下）が受信したすべてのフィードバックを集計します。時間の経過とともに、肯定的または否定的とマークされた応答の数をすばやく確認できます。これは、エージェントの応答の満足度スコアカードとして機能します。
- **改善領域の特定**: サムズダウンのインスタンスとそのコメントをフィルタリングまたはレビューすることで、開発者はパターンを発見できます。たとえば、否定的なフィードバックを頻繁に受ける特定のトピックや質問。これらは、ナレッジベースを改善したり、プロンプトを洗練したりするための主要な候補です。
- **コーディング不要**: 組み込みであるため、メーカーはこのフィードバックの収集を開始するために何も構成する必要がありません（設定はデフォルトでオンになっています）。データは自動的にCopilot Studio Analyticsダッシュボードで利用可能になります。

### なぜそれが重要なのか

このリアクションメカニズムは、ユーザーの観点からエージェントがどの程度うまく機能しているかについて、即座に客観的な洞察を提供します。ユーザーフィードバックをレビューすることで、新しいユーザーシナリオや問題を特定し、ユーザーが求めていることに基づいて改善を行うのに役立ちます。要するに、サムズアップ/ダウンのフィードバックは、各回答の有用性に関する迅速なパルスチェックです。

## 📊 フィードバック分析の表示と解釈

Copilot Studioは、収集されたリアクションを理解するための専用の分析ビューを提供します：

- **リアクションチャート**: エージェントの**Analytics**タブの**Satisfaction**セクションには、選択した期間にユーザーが👍🏻と👎🏻をクリックした回数をカウントする**Reactions**チャートが含まれています。これにより、肯定的なフィードバックと否定的なフィードバックの比率が一目でわかります。たとえば、合計100のリアクションのうち、78がサムズアップで22がサムズダウンだった場合、応答ごとの満足度が78%であることを示します。
- **フィルターと詳細**: リアクションチャートで「詳細を表示」を選択することで、詳細を掘り下げることができます。これにより、通常、タイプ（すべて/サムズアップ/サムズダウン）でフィードバックをフィルタリングし、各フィードバックに関連付けられたユーザーコメントのリストを表示できます。コメントは非常に有用です - サムズダウンそれ自体が問題を示しますが、ユーザーのコメントは`「回答が間違っていた」`や`「私の質問に対処していない」`などの理由を説明する可能性があります。
- **経時的な傾向**: 分析は、さまざまな日付範囲（過去7日間、30日間など、最大90日間）で表示できます。傾向を監視することで、エージェントへの最近の変更が満足度を向上させたかどうかを確認できます - たとえば、新しいナレッジソースを追加した後のサムズアップの割合の増加など。
- **セッションCSAT vs 応答ごとのリアクション**: **Satisfaction**分析には、セッション終了時の顧客満足度（CSAT）調査用の**Survey results**セクションも含まれています。これを応答ごとのサムズリアクションと混同しないでください：
      - *Reactions*: 個々の回答に対するフィードバック（ここでの焦点）
      - *Survey Results*: 会話の最後のオプションの全体的な評価（1〜5つ星の調査）。どちらも**Satisfaction**分析の下に表示されますが、サムズリアクションは特に**Reactions**チャートに入力されます。

データの解釈: 👍🏻対👎🏻の高い比率は、ほとんどの回答が的を射ていることを意味します。特定の質問に対する👎🏻の急増は、知識のギャップまたはAIによる誤解を明らかにする可能性があります。たとえば、多くのユーザーが「価格」について尋ねた後にサムズダウンを与える場合、エージェントの価格に関する回答が不十分であることを示します - おそらく古くなっているか不完全です。開発者は、これらのチャットトランスクリプトを調査し、そのトピックのコンテンツを改善する必要があります。

> [!TIP] ベストプラクティス
> サムズダウンのフィードバックコメントを定期的にレビューしてください。それらには、ナレッジベースを更新したりプロンプトを洗練したりすることで対処できる直接的な手がかり`「エージェントが間違った定義を与えた」`や`「ソースを引用しなかった」`が含まれていることがよくあります。

## 📒 Managing the reactions feature

Because this feature is on by default, makers should be aware of how to manage it:

- You can disable user feedback reactions in case you don't want to gather this data (or during testing phases). In the agent's **Generative AI Settings**, under **User feedback**, there is a toggle `Collect user reactions to agent messages` which can be turned `Off` or `On`. By default it's `On`.
- You can also provide a **disclaimer** to users about feedback usage. For example, you might add a note like `"Your feedback will be used to improve the service. Please do not include sensitive information in comments."` This is especially important in a public-facing agent for transparency and compliance.

    ![User Feedback Settings](assets/11.0_01_UserFeedbackSettings.png)

- **Data Storage**: All feedback records including any user comments are stored in the agent's Dataverse environment, tied to conversation sessions. If needed, advanced users can query the Dataverse table, `conversationtranscript`, directly - for instance, to export all feedback data for offline analysis. For most purposes, however, the built-in analytics UI is sufficient.

> [!TIP] Best Practice
> If your agent is public or customer-facing, definitely keep the feedback feature `On` - it provides invaluable insight. If your agent is in a limited trial or internal-only, you might temporarily turn it off to avoid confusing testers, then re-enable for real users. Always abide by user feedback privacy guidelines (hence the optional disclaimer).

## 📇 Collecting feedback via Adaptive Cards - custom approach

An alternative to the built-in feature is building a custom feedback prompt using an Adaptive Card. We covered adaptive cards previously in [Recruit](../../recruit/10-add-event-triggers/index.md). As a reminder: Adaptive Cards are essentially UI panels defined in JSON that you can embed in an agent's conversation to collect input or display information. In this context, you design a card that asks the user for feedback - for example, `"Please rate this answer"` with an **Input.ChoiceSet element** that displays a dropdown or radio buttons of feedback values for the user to select from, and the user's response is sent back to the agent as structured data.

Unlike the built-in reactions, this method requires the developer or maker to configure the agent's topics to insert the card and handle the responses. Copilot Studio allows adding an Adaptive Card in the following nodes within a topic:

- **Ask a question**
- **Ask with adaptive card**
- **Send a message**

This means after the agent generates an answer, you can immediately follow up with a custom adaptive card asking for feedback before the conversation continues.

### How it works

1. **Generate the answer and store it**: First, ensure you have the agent's answer available to include in the card. For example, the Copilot Studio guidance suggests using a **Generative Answers** node to produce the answer and save it to a variable (example: `Global.VarStoreAnswer`). This variable can hold the AI's response text.

1. **Show Adaptive Card with feedback options**: Immediately after the answer, add a node that supports Adaptive Cards to display the answer text and ask for feedback. The adaptive card's JSON defines what the user sees - the answer text, a prompt like `"Was this answer helpful?"`, and two action buttons (perhaps one for 👍🏻 "Useful" and one for 👎🏻 "Not useful"). You could also design other input types, like a 5-star rating, a text box for comments, or multiple-choice options. Adaptive Cards are very flexible, so you can tailor the feedback question format to your needs.

1. **User selects an Option**: When the user clicks a button or submits the card, that action returns a payload to the agent. Typically, the card's buttons use `Action.Submit` with some custom data. For instance, one button might return a value `{ "Feedback": "Useful" }` and the other returns `{ "Feedback": "NotUseful" }`. In the [example](https://learn.microsoft.com/microsoft-copilot-studio/guidance/adaptive-card-add-feedback-for-every-response) provided by Microsoft, the card's JSON has `selectAction` data set to a string like `"This generated answer was useful"` or `"wasn't useful"` for the two icons. This data comes back as the user's response.

1. **Agent handles the feedback data**: Now it's up to your agent's logic to do something with that feedback. This can be achieved using a topic or trigger to catch the submitted response. For example, you might configure the conversation such that if the user's input (from the adaptive card) equals "This generated answer wasn't useful", it triggers a particular topic - perhaps asking an additional question like `"Sorry to hear that. Could you tell me what was wrong?"`. Or more simply, you might just log it in a datasource and acknowledge `"Thanks for your feedback!"` without further interaction.

1. **(Optional) Store or forward the feedback**: The feedback collected via Adaptive Card is not automatically saved to the Analytics like the built-in reactions. If you want to persist this data for analysis, you should explicitly store it. For example, you could call a Power Automate flow or an API to record the feedback in a database or SharePoint list, including context like which question it was for. Alternatively, since the feedback appears as part of the conversation transcript (the user's selection is essentially a message from the user), it will be saved in Dataverse conversations. But it will be in a raw text/JSON form, you'd have to extract it for reporting.

> [!TIP] Best Practice
> Adaptive Cards in Copilot Studio are supported in all channels that the agent supports, but be mindful of Adaptive Card schema version differences. Copilot Studio uses Adaptive Cards v1.6 in the web test chat, but Microsoft Teams and some other channels support up to **v1.5**. In practice, this means if you design your card with features only in 1.6, it *might not* render in Microsoft Teams. Best practice is to stick to v1.5 features for broad compatibility, or test your card in each channel. The good news is the typical feedback card (text, buttons) is basic and works fine in all channels.

## 🦜 Why use Adaptive Cards for feedback

Using an Adaptive Card for feedback requires additional effort to set up, but it offers greater flexibility and control. Some reasons you might choose this approach:

- **Custom questions and UI**: You're not limited to a simple thumbs up/down. You could ask the user to rate on a scale of 1 - 5, choose a category for why they liked/disliked the answer, give them a range of answers to select (multiple-choice) or even ask an open-ended question for detailed comments. You design the card's content to suit your scenario.
- **Contextual or conditional feedback**: You might not want to request feedback after every single response (to avoid annoying the user). With your own logic, you could decide to ask only after certain types of answers - for example, only after a long explanation, or only if the session is about to end. You could also tailor the wording: if the answer was an error message, the card could specifically ask, `"Sorry I couldn't help - was this error explanation useful?"` This level of nuance is not possible with the generic thumbs UI.
- **Integrated workflows**: With custom feedback data, you can integrate directly into other processes. For example, if a user indicates an answer was not useful, you could automatically create a ticket for a human expert to review that query later. Or log the feedback to an **Azure Application Insights telemetry** for advanced analytics. Essentially, adaptive card feedback can plug into your own analytics or DevOps cycle more readily. The built-in thumbs data is somewhat siloed in the Copilot analytics dashboard, whereas custom-collected data is yours to route anywhere.
- **Branding and tone**: You can format the feedback card to match your agent's personality or your organization's branding (within the Adaptive Card design limits). Even the text can be changed - for example, `"Rate this response"` or using emoji on buttons  giving a consistent user experience.
- **Additional feedback gathering**: The card could ask for more than just a sentiment. For instance, a single card could both ask `"Was this helpful? (Yes/No)"` and if `"No"`, also include a quick text box saying `"What was missing?"`. All that could be submitted together. This is more advanced but illustrates the flexibility.

In summary, Adaptive Cards for feedback are ideal when you need more than a binary signal or want to handle the feedback in custom ways. It's often used by developers who want to experiment with feedback collection beyond the basics.

## ⭐ Best practices for Adaptive Card feedback

1. **Keep it brief and unobtrusive**: Users may get annoyed if after every message they have to fill out a survey. Make the card simple - usually a quick question with two buttons or a small rating scale. The [example](https://learn.microsoft.com/microsoft-copilot-studio/guidance/adaptive-card-add-feedback-for-every-response) in Microsoft's guidance shows the agent's answer in the card followed by a subtle prompt `"Generated answer, please rate it."`. The prompt is small and polite, which is good. Avoid very large or complex cards for routine feedback.

1. **Handle the response gracefully**: When the user clicks feedback, you might simply thank them silently (no need to always say `"Thanks for your feedback"` every time). In a support scenario, if someone says the answer wasn't useful, you might follow up to help: `"Sorry about that. Let me clarify or escalate your question."` This turns a negative feedback into an opportunity to recover the user's satisfaction.

1. **Data Handling and Privacy**: The feedback data from the adaptive card is just part of the conversation in terms of storage. It will *not* show up in the Copilot Studio Analytics dashboard (since that only tracks the built-in feedback reaction mechanism). It also won't automatically appear in any compliance audits (those typically log that a user message was sent, but not the content of an Adaptive Card submission specifically). So, if analyzing this feedback is important, plan to capture it. You can create an agent flow triggered by the conversation to write each feedback entry to a separate Dataverse table or external storage along with relevant info (user ID, question asked, etc.). This way you can do your own reporting on it.

1. **Disable built-in reactions to avoid duplication**: If you are fully relying on a custom feedback card for every answer, it might be wise to turn off the default thumbs feedback in the agent settings. Otherwise, users will see two feedback requests (the thumbs UI and your adaptive card) for the same response, which is confusing and overkill. Most implementations choose either one method or the other in production. However, you could still use both in different contexts - for example, maybe you keep thumbs enabled for Teams users, but on a custom website you use a tailored card. In any case, ensure the user isn't bombarded with redundant feedback prompts.

1. **Test on all channels**: Because Adaptive Cards can render a bit differently in Teams vs. web chat, test your feedback cycle in each deployed channel. Make sure the card looks as intended and the submission is received by the agent. For instance, if using Teams, ensure the card's schema is *less than or equal to 1.5* as noted earlier. Also verify that on mobile versions of Teams or web chat, the adaptive card is still easily usable.

> [!NOTE]
> In the Copilot Studio documentation [example](https://learn.microsoft.com/microsoft-copilot-studio/guidance/adaptive-card-add-feedback-for-every-response), once the adaptive card feedback was set up, they provided a YAML snippet indicating how the agent can route the "useful/not useful" responses to a specific handling topic. This is a hint at the implementation: essentially treat the feedback like an intent that triggers either a follow-up or just completes. Implementing this means editing your agent's topics (or code) to catch those JSON responses.

## 🧇 Comparison summary: thumbs reactions vs Adaptive Card feedback

Both feedback collection methods aim to improve your Copilot agent via user input, but they serve different needs. Here's a side-by-side comparison to help understand when to use each:

| Feature/aspect | Built-in thumbs up/down reactions | Custom feedback via Adaptive Card |
| ---------- | ------------ | --------- |
| **Setup and effort** | Zero setup required - enabled by default for all agents. Simply deploy your agent, and users will see 👍🏻/👎🏻 on each response. | Requires configuration: you must add an Adaptive Card node to your topics and define its JSON, then handle the submitted data. Moderate effort for developers. |
| **Feedback format** | Binary sentiment (Positive or Negative). Users can optionally add a text comment with their rating | Fully customizable. Could be binary as well, or multi-choice, rating scale, text input, or any combination. The card's JSON defines the format |
| **User experience** | Simple and unobtrusive: one click for thumbs up/down. The option is presented uniformly on all channels (icon buttons). | Potential for richer interaction, but if overused can be intrusive. You control the wording and look. Make sure the card is concise so it doesn't overwhelm the chat UI |
| **Data captured** | Reaction (+ optional comment). Example: `"thumbs down (with comment: 'irrelevant answer')"`. No structured category beyond up/down. | Whatever data you design. Example: you might capture `"Rating: 3 stars"` or `"FeedbackChoice: NotUseful + Reason: Outdated info"`. The card submission is received as a JSON payload (key-value pairs) which you can parse |
| **Analytics and visibility** | Automatically aggregated in Copilot Studio **Analytics** in **Satisfaction** section. Shows total count of 👍🏻 vs 👎🏻, and allows filtering/viewing comments | Not shown in Copilot Studio Analytics by default. These responses are essentially part of the conversation flow (stored in transcripts) and do not feed the out-of-box dashboards. You need to create your own reporting mechanism if you want to summarize this feedback. |
| **Extensibility** | Limited (thumbs UI is fixed). Can't change the question or add more options to built-in mechanism. You can turn it off or on, that's it. | Extensible. You craft the adaptive card and can evolve it. Example: adding a third option `"Partially helpful"`, or asking a follow-up question if they respond negatively. Also, you decide when to invoke it (doesn't have to be every turn). |
| **Ideal use cases** | General satisfaction monitoring for your agent's answers. Best when you want a quick gauge of every response's quality and a simple success metric to track over time. Great for initial deployments to gather broad feedback with minimal effort. | Deep feedback or custom workflows. Useful when specific insights are needed, Example: which of several answers is better, or when integrating feedback into other systems (like creating bug reports, triggering human review). Also valuable if you want to collect feedback in a specific format such as *category tags* that the built-in reactions mechanism doesn't support. |

As a rule of thumb (no pun intended 😆), **start with the built-in thumbs feedback** for any new agent - it's easy and provides immediate value in understanding user satisfaction. As your solution matures, if you find the need for more nuanced feedback, you can experiment with an Adaptive Card approach.

Some advanced implementations even use both: for example, keeping thumbs up/down *enabled*, but also asking a targeted question via an adaptive card at the end of a session (like a mini survey). In that case, you'd get per-response sentiment (via reactions) and an overall session rating or comment (via your card). However keep in mind that the built-in CSAT is also covered by the Copilot Studio Analytics as highlighted earlier. Therefore as we learnt in this mission, record responses from adaptive cards to build your own custom reporting.

Ultimately, for most scenarios using one method at a time is clearer. If you opt for custom adaptive cards, it often makes sense to disable the default reactions to provide a single, cohesive feedback channel to the user.

## 🎀 Wrapping it up (summary)

| ⚡ **Built-in reactions: quick wins** | 🛠️ **Adaptive cards: custom fit** |
| ------------ | ------------ |
| Enable built-in 👍🏻/👎🏻 reactions to rapidly gauge user satisfaction on each answer. This yields instant analytics (no coding) and helps identify trouble spots early. | Use adaptive cards for feedback when you need more than a `yes/no`. You can ask tailored questions and route feedback into your own data stores or workflows for deeper analysis and action. |

## 🧪 Lab 11 - 組み込みインタラクション vs Adaptive Card（カスタム）を使用したフィードバックの提供

ここでは、次の方法を使用してユーザーとしてフィードバックを提供します：

1. 組み込みのユーザーインタラクションを使用し、エージェントのAnalyticsページを使用してそれらをレビューします。
1. ユーザーがCSAT調査で1つ星または2つ星として不満を表明した場合にフィードバックを収集するカスタムAdaptive Cardを構築します。これをAzure Application Insightsのテレメトリイベントとしてログに記録するボーナス演習も含まれます。

### ✨ このミッションを完了するための前提条件

組み込みのインタラクションをエージェントのAnalyticsページでキャプチャするには、エージェントを公開する必要があります。**Interview Agent**が公開されていることを確認してください。

### 11.1 組み込みインタラクションによるユーザーフィードバック

1. Microsoft Teamsで、Interview Agentを読み込み、質問を開始します。

1. 応答で、メッセージの横にある**サムズアップ**アイコンを選択してコメント付きの肯定的なフィードバックを提供するか、**サムズダウン**を選択してコメント付きの否定的なフィードバックを提供します。

    1. 肯定的なフィードバックコメントの例

        ```text
        Clear and Concise: The response was easy to understand and well-structured.
        ```

        ```text
        Accurate and Relevant: The information provided was correct and directly addressed the question.
        ```

        ```text
        Helpful and Actionable: The response included practical steps or examples that I could apply.
        ```

        ```text
        Comprehensive: The answer covered all aspects of the question without leaving gaps.
        ```

        ```text
        Engaging and Professional Tone: The response was friendly, respectful, and appropriate for the context.
        ```

        ```text
        Adapted to Context: The response considered the specific scenario and provided tailored guidance.
        ```

    1. 否定的なフィードバックコメントの例

        ```text
        Incomplete or Vague: The response lacked detail or didn't fully answer the question.
        ```

        ```text
        Inaccurate or Misleading: The information provided was incorrect or not relevant to the query.
        ```

        ```text
        Overly Complex or Hard to Follow: The explanation was confusing or used unnecessary jargon.
        ```

    ![コメント付きの肯定的なフィードバックを送信](assets/11.1_01_SubmitPositiveFeedback.png)

1. 書面によるフィードバック付きのリアクションを複数送信するまで繰り返します。

### 11.2 組み込み分析のレビュー

ここで、エージェントの**Analytics**ページで送信されたフィードバックをレビューします。

> [!NOTE]
> 送信されたリアクションと書面によるフィードバックがAnalyticsページに表示されるまでには時間がかかる場合があるため、すぐに表示されない場合は、時折確認してください。

1. エージェントの**Analytics**タブに移動し、**Satisfaction**セクションまでスクロールダウンします。**Reactions**セクションで、**See details**を選択します。これにより、**Reactions**ペインが読み込まれ、期間のすべてのサムズアップとサムズダウン、および書面によるフィードバックを表示できます。

    ![送信されたリアクションと書面によるフィードバック](assets/11.2_01_Reactions.png)

### 11.3 カスタムフィードバックを収集するAdaptive Cardの構築

この演習では、**Hiring Agent**で組み込みのCSAT調査に応答してカスタムフィードバックを収集するプロセスを実装します。ユーザーがCSAT調査で1つ星または2つ星で応答した場合、なぜ不満だったのかを理解するために追加のフィードバックを収集したいと考えています。これにより、既存のシステムトピックを変更する方法についての実践的な学習も得られます。

以下のことを学びます：

1. フィードバックをキャプチャするカスタムAdaptive Cardを含む新しいカスタムトピックを作成します。
1. 既存のシステムトピック**End of conversation**を変更し、条件によってカスタムフィードバックを処理する新しいカスタムトピックにルーティングします。

始めましょう！

#### 11.3.1 新しいカスタムトピックの作成

1. **Hiring Agent**で、**Topics**タブに移動します。**+Add a topic**を選択し、**From blank**を選択します。

    ![空白から新しいトピックを追加](assets/11.3.1_01_AddTopicFromBlank.png)

1. トピックに次のように名前を付けます：

    ```text
    Capture CSAT dissatisfied feedback
    ```

    Triggerノードで、**Change trigger**矢印アイコンを選択し、**It's redirected to**を選択します。この新しいトピックは、**Go to another topic**ノードを介して既存のトピックから明示的に呼び出されるとトリガーされます。

    ![トピックの名前変更とトリガーの構成](assets/11.3.1_02_RenameTopicAndConfigureTrigger.png)

1. Next, we'll add a new node that will display the custom adaptive card to the user. This custom adaptive card will collect their dissatisfaction feedback based on their CSAT survey response. Select the **+ icon** and select the **Ask with adaptive card** node.

    ![Add Ask with Adaptive Card node](assets/11.3.1_03_AskWithAdaptiveCardNode.png)

1. Now it's time to configure the adaptive card 😊 Select the node and the **Adaptive Card Node properties** pane will appear. We're now going to edit the JSON. Select **Edit adaptive card**.

    ![Add new topic from blank](assets/11.3.1_04_EditAdaptiveCard.png)

1. This is the **Adaptive Card Designer** where you can design your card and see the card design in-real time. Click into the **Card payload editor** and select all lines using the Windows keyboard shortcut of *Ctrl + A* or using the Mac keyboard shortcut of *Command + A*, followed by deleting the lines. **Paste** the JSON from the [CSAT Feedback JSON file](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/operative/11-obtain-user-feedback/assets/11.3.1_CSATFeedback.json).

    ![Clear default JSON value and paste from CSATFeedback.json file](assets/11.3.1_05_UpdateJSON.png)

1. Notice how the **Card Preview** now includes elements that display some text and a list of available devices. Select **Save**.

    ![Card updated](assets/11.3.1_06_CardUpdated.png)

1. Select **Preview** to view the card in different widths. The preview will load where you'll see different card outputs by width. The JSON accounts for responsive design so narrow widths will show different layout compared to the standard width.

    ![Preview card widths](assets/11.3.1_08_PreviewCardWidths.png)

1. Exit out of **Preview** by selecting the **x icon** or **Close**. Then close the **Adaptive Card Node properties** panel by selecting **X Close**.

1. In the authoring canvas of the topic, you'll see the adaptive card. Scroll to the bottom of the node and you'll see output variables. The `notesId` and the `ratingId` were defined in the element properties. These two variables will store values from the card elements the users interact with. These values will be used in the bonus exercise of this lab.

    ![Add new topic from blank](assets/11.3.1_09_CardOutputs.png)

#### 11.3.2 Modify End of Conversation system topic

We're now going to update the **End of Conversation** system topic to redirect to the **Capture CSAT dissatisfied feedback** custom topic created previously.

1. Navigate to the **Topics** tab. Select **System** and select the **End of Conversation** system topic.

    ![Select End of Conversation system topic](assets/11.3.2_01_SelectEndOfConversationTopic.png)

1. Scroll down to the **Condition** node that checks the `SurveyResponse` variable. Select the **+ icon** below the node and select **Add node**.

    ![Add node](assets/11.3.2_02_AddNode.png)

1. Select **Variable management** and select **Set a variable value**.

    ![Select Set a variable value node](assets/11.3.2_03_SelectSetAVariableValue.png)

1. Select **Create a new variable**. This is to declare a variable that will store the user's response to the CSAT question node.

    ![Select create a new variable node](assets/11.3.2_04_SelectCreateANewVariable.png)

1. Select the variable and update the variable name to the following in the **Variable properties** pane.

    ```text
    VarCSATRating
    ```

    In the **To value** field, enter `0`.

    > [!NOTE] Purpose of the To value field
    > This is a numeric variable that will store the CSAT rating.

    ![Configure Variable properties](assets/11.3.2_05_ConfigureVariableProperties.png)

1. In the **CSAT Question** node select the **... ellipsis** icon and select **Properties**.

    ![Select properties of CSAT Question node](assets/11.3.2_06_CSATQuestionProperties.png)

1. In the **CSAT Question properties** panel, there will be a field displayed where you can reference the variable to save the response rating selected by the end user. Enter the following which references the variable created earlier.

    ```text
    Topic.VarCSATRating
    ```

    ![Reference variable in CSAT Question properties](assets/11.3.2_07_CSATQuestionProperties.png)

1. Next, we'll add logic to the topic to redirect to the **Capture CSAT dissatisfied feedback** custom topic when the user responds with a 1 star or 2 stars. Select the **+ icon** below the **CSAT Question** node and select **Add a condition**.

    ![Add a Condition node](assets/11.3.2_08_AddAConditionNode.png)

1. The **Condition** node is now added to the system topic.

    > [!NOTE] The logic to be applied to the Condition node
    > - If the user's CSAT rating is `3`, `4`, or `5`, the conversation flow will follow the branch connected to this condition. This will act as a positive (satisfied) feedback path for ratings `3` and above.
    > - If the rating is `1` or `2`, the conversation flow will go to the **All other conditions** branch. This will act as a negative (dissatisfied) feedback path for ratings below `3`.

    In the **Condition** node select the **greater than** icon to define the variable.

    ![Select a variable](assets/11.3.2_09_SelectAVariable.png)

1. Select the **VarCSATRating** variable.

    ![Select VarCSATRating variable](assets/11.3.2_10_SelectVarCSATRating.png)

1. For the condition **operator**, select `is greater or equal to`.

    > [!NOTE] The significance of the operator in a condition
    > This checks if the value of VarCSATRating meets or exceeds a specified threshold.

    For **Value**, enter the following integer,

    ```text
    3
    ```

    > [!NOTE] The significance of the Value
    > This is the threshold number. The condition will be `true` if VarCSATRating is greater or equal to `3`.

    ![Add integer value](assets/11.3.2_11_AddIntegerValue.png)

1. Now let's complete the logic for when the rating is below `3` (when the user responds with a 1 star or 2 stars). In the **All other conditions** branch, select the **+ icon** to add a new node. Select **Topic management** and then select **Go to another topic >**.

    ![Add new node in Other Conditions path](assets/11.3.2_12_AddNodeInOtherConditionsPath.png)

1. Select the **Capture CSAT dissatisfied** custom topic created earlier.

    ![Select Capture CSAT dissatisfied custom topic](assets/11.3.2_13_SelectCaptureCSATDissatisfiedFeedbackTopic.png)

1. The topic will now be added to the branch. The **End of Conversation** topic will now explicitly call the **Capture CSAT dissatisfied** custom topic when the user responds to the CSAT question with a 1 star or 2 stars rating.

    ![Redirect to Capture CSAT dissatisfied custom topic](assets/11.3.2_14_RedirectNodeAdded.png)

1. **Save** the topic.

1. Let's now test the agent by selecting the **new test session** icon and enter a question. Any question will do, the purpose of this test is to submit a CSAT response to collect feedback for the rating below 3 stars.

    ![New test session and ask question](assets/11.3.2_15_NewTestAndAskQuestion.png)

1. The agent will return a response.

    ![Agent response](assets/11.3.2_16_AgentResponse.png)

1. To trigger the system topic of **End of Conversation**, enter the following

    ```text
    end conversation
    ```

    ![Trigger end of conversation system topic](assets/11.3.2_17_EndConversation.png)

1. The **End of Conversation** topic will now be triggered as we see the text (question) from the **Ask a question node** of the topic. Select **Yes** to the question asked about ending the conversation.

    ![Yes end conversation](assets/11.3.2_18_YesEndConversation.png)

1. Next, we'll see the next question from the system topic about whether our question has been answered. Select **Yes**.

    ![Yes the question has been answered](assets/11.3.2_19_YesToAnsweringQuestion.png)

1. We will now see the CSAT question. Select 1 star or 2 stars as the rating.

    ![CSAT rating](assets/11.3.2_20_CSATSurvey.png)

1. Since the CSAT rating submitted is below 3, we'll now see that the **End of Conversation** topic has redirected to the **Capture CSAT dissatisfied feedback** custom topic. Select either of the options.

    ![Redirect to Capture CSAT dissatisfied custom topic](assets/11.3.2_21_RedirectToTopicForCustomFeedback.png)

1. Select **Add comment** or the **^ caret** icon to add written feedback. The following are sample feedback comments for each of the selected reasons.

    - The agent didn't understand my responses or questions accurately

        ```text
        I tried to explain my situation clearly, but the agent kept giving irrelevant answers. It felt like it wasn’t interpreting my input correctly.
        ```

    - The process was confusing or difficult to navigate

        ```text
        I wasn’t sure what to do next during the interaction. The conversation flow wasn’t intuitive, and I had to guess how to proceed.
        ```

    - I had technical issues during the interaction (e.g., errors, delays)

        ```text
        The agent froze midway and didn’t respond for a while. I also experienced delays and had to refresh the page to continue.
        ```

    - All of the above

        ```text
        The experience was frustrating overall. The agent misunderstood my questions, the interface was hard to follow, and I ran into multiple technical glitches.
        ```

    Next, select **Submit**.

    ![Written feedback and submit](assets/11.3.2_22_WrittenFeedbackAndSubmit.png)

1. The agent will resume the **End of Conversation** topic since the activity of the **Capture CSAT dissatisfied** topic has been completed. It proceeds with the question of asking the user if it can be of further assistance. Select **No**.

    ![Resumes End of Conversation system topic](assets/11.3.2_23_ResumesEndOfConversationTopic.png)

1. The last node sends a final message and the **End of Conversation** topic has been completed.

    ![End of Conversation system topic completed](assets/11.3.2_24_EndOfConversationTopicCompleted.png)

Great work! 🙌🏻 You've added a custom topic with an adaptive card that handles written feedback to CSAT ratings below `3`. Let's take this further by logging this as an event in **Azure Application Insights** next.

### 11.4 BONUS: Logging telemetry to Azure Application Insights

In this exercise you'll learn how to utilize the **Log custom telemetry event** node to log an event in **Azure Application Insights**.

#### Prerequisite

- You need to have an [Application Insights resource](https://learn.microsoft.com/azure/azure-monitor/app/create-workspace-resource?tabs=portal#create-an-application-insights-resource) set up in **Azure**.
- You also need to be able to access the Application Insights resource to obtain the **Connection string** value.

Let's begin!

1. Navigate to the **Capture CSAT dissatisfied** custom topic and select the **+ icon** below the **Ask with adaptive card** node.

    Select **Advanced** and select **Log a custom telemetry event**.

    ![Add Log a Custom Telemetry Event node](assets/11.4_01_AddLogACustomTelemetryEvent.png)

1. Select the **... ellipsis** and select **Properties**.

    ![Select properties](assets/11.4_02_SelecProperties.png)

1. We'll now define the Event name as the following,

    ```text
    CSAT Dissatisfied
    ```

    For the Properties, we'll next use a Power Fx formula that references the rating and the written feedback. Select the **... ellipsis** icon.

      To learn more about this, expand the following additional learning block.

    ::: details Additional Learning: Event name and Properties

    🏷️ **Event name**

    - This is the **identifier** for the telemetry event you want to log.
    - Think of it as the "label" for the event, so you can easily recognize and filter it later in your analytics or monitoring tools.

    🦋 **Example**

    - If you want to track when a user submits negative feedback, you might name the event `CSAT Dissatisfied`.

    🌿 **Properties**

    - The properties to track - specific data related to the event, such as variables, user input, or error details.

    🦋 **Example**

    - This could be a combination of values submitted through the adaptive card.

    ![Log custom telemetry event properties](assets/11.4_03_EnterEventName.png)

    :::

1. Select the **Formula** tab and enter the following Power Fx formula.

    ```text
    "Feedback: " & Text(Topic.ratingId) & ", " & "Comment: " & If(IsBlank(Topic.notesId), "NA", Topic.notesId)
    ```

    > [!NOTE] Understanding the formula
    > 1. `"Feedback: "`
    >     - Adds the label `"Feedback: "` at the start.
    > 1. `Text(Topic.ratingId):`
    >     - Converts the value of `Topic.ratingId` (the user's rating, e.g., a number from 1 to 5) to text and appends it.
    > 1. `", "`
    >     - Adds a comma and space for separation.
    > 1. `"Comment: "`
    >     - Adds the label "Comment: ".
    > 1. `If(IsBlank(Topic.notesId), "NA", Topic.notesId)`
    >     - Checks if `Topic.notesId` (the user's written comment) is blank. If it is, it adds `"NA"` (not available); otherwise, it adds the actual comment.
    >
    > **Example**
    >
    > - If the user gave a rating of 2 and wrote "Too slow", the result would be `Feedback: 2, Comment: Too slow`

    **Summary**

    - This formula is used to log or display both the numeric feedback and any written comment in a clear, combined format, handling cases where the comment might be missing.

    ![Enter formula](assets/11.4_04_EnterFormula.png)

1. **Save** the topic.

1. Next, we'll link the agent to the Application Insights resource. Select **Settings**.

    ![Agent settings](assets/11.4_05_AgentSettings.png)

1. Select **Advanced** and select **Application Insights**.

    ![Application Insights settings](assets/11.4_06_ApplicationInsightSettings.png)

1. Open your Application Insights resource in a new browser and under **Overview**, in the **Connection string** field select the copy icon. This will copy the value of the connection string.

    ![Copy Connection string value](assets/11.4_07_CopyConnectionStringValue.png)

1. Navigate back to Copilot Studio and paste the copied connection string value into the **Connection string** field.

    **Save** the updated settings.

    ![Paste connection string and save.](assets/11.4_08_PasteConnectionStringAndSave.png)

1. We can now test the telemetry event is logged into Application Insights when the CSAT rating is 1 star or 2 stars. We'll repeat the same steps earlier by asking the agent a question and after the agent has responded, enter the following to trigger the **End of conversation** topic.

    ```text
    end conversation
    ```

    ![Trigger end of conversation system topic](assets/11.3.2_17_EndConversation.png)

1. Select **Yes** to the question asked about ending the conversation.

    ![Yes end conversation](assets/11.3.2_18_YesEndConversation.png)

1. Next, we'll see the next question from the system topic about whether our question has been answered. Select **Yes**.

    ![Yes the question has been answered](assets/11.3.2_19_YesToAnsweringQuestion.png)

1. We will now see the CSAT question. Select 1 star or 2 stars as the rating.

    ![CSAT rating](assets/11.3.2_20_CSATSurvey.png)

1. The **End of Conversation** topic has redirected to the **Capture CSAT dissatisfied feedback** custom topic.

    Select either of the options and add written feedback by selecting **Add comment** or the **^ caret** icon.

    Next, select **Submit**.

    ![Written feedback and submit](assets/11.4_14_SubmitFeedback.png)

1. The agent will resume the **End of Conversation** topic since the activity of the **Capture CSAT dissatisfied** topic has been completed. It proceeds with the question of asking the user if it can be of further assistance. Select **No**.

    ![Resumes End of Conversation system topic](assets/11.3.2_23_ResumesEndOfConversationTopic.png)

1. The last node sends a final message and the **End of Conversation** topic has been completed.

    ![End of Conversation system topic completed](assets/11.3.2_24_EndOfConversationTopicCompleted.png)

1. Let's now check out the custom event logged in Application Insights!

    Navigate back to your browser that has your Application Insights resource and select **Events** on the left hand-side menu. Select `Any Custom Event` in the **Who used** dropdown field and in the **Events** dropdown field select our event, **CSAT Dissatisfied**, which we created in Copilot Studio earlier. This will only show custom events with the event name of **CSAT Dissatisfied**.

    ![Application Insights Events](assets/11.4_17_Events.png)

1. Scroll down and select **View More Insights**.

    ![View more insights](assets/11.4_18_ViewMoreInsights.png)

1. This is where you can see more information about the custom event logged by the agent.

    > [!NOTE] How this custom event links back to the agent
    > Our **CSAT Dissatisfied** custom event corresponds to a telemetry signal indicating the user reported dissatisfaction in the CSAT survey after they submitted their feedback through the adaptive card. By logging a custom telemetry event in Application Insights, it helps track specific user actions or feedback signals from agents built in Copilot Studio.

    Scroll down to the **Event Statistics** section and select **CSAT Dissatisfied**.

    ![View Event Insights](assets/11.4_19_ViewEventInsights.png)

1. We're now viewing **end-to-end transaction details** which provides a deep dive into telemetry for the event. It shows that 1 Event is logged in the Traces & events tab.

    - the left **Event Summary** panel displays the local time, type and event details. The Details column typically references the `event name` and its associated `customDimensions` (metadata).
    - the right **Event Properties** panel displays a breakdown of the event. The **Custom properties** are custom dimensions sent with the event.
        - the `SerializedData` property stores the actual feedback message, which includes technical issues and user comments.
        - other properties like `DesignMode`, `channelId`, and `conversationId` provide context about where and how the event occurred.

    ![Custom event information](assets/11.4_20_CustomEventInformation.png)

1. Now let's learn about another way to query events logged in Application Insights. Over time, you could have a large data set of events logged in Application Insights from different services. To query events, we can perform a Kusto query (a query language) on app insights data.

    On the left hand-side menu, select **Logs** and the **Queries hub** dialog automatically loads. Exit by selecting the **X icon**.

    ![Exit from the Queries hub dialog](assets/11.4_21_QueryLogs.png)

1. By default, you'll see a list of Queries executed previously. To query data, select **Select a table**.

    ![Select a table to query](assets/11.4_22_SelectATable.png)

1. Select the `customEvents` table and select **Run**. This will now run a query on the `customEvents` table.

    ![Run customEvents query](assets/11.4_23_RunCustomEvents.png)

1. The results of the query will be displayed. By default it will display events from the last *24 hours* and show only *1000 results*.

    ![customEvents results](assets/11.4_24_customEventsResults.png)

1. The view that is currently displayed is **Simple mode**. Let's change it to **KQL mode** so that we can apply a Kusto query.

    ![Select KQL mode](assets/11.4_25_SelectKQLmode.png)

1. For our Kusto query, enter the following

    ```text
    customEvents
    | extend FeedbackData = customDimensions['SerializedData']
    | where name == "CSAT Dissatisfied"
    ```

    **Run** the query.

    > [!NOTE] Explanation
    > - `customEvents`
    >   - Refers to the table in Application Insights that stores all custom telemetry events.
    >
    > - `| extend FeedbackData = customDimensions['SerializedData']`
    >   - Adds a new column called `FeedbackData` to each row, extracting the value from the `SerializedData` field inside the `customDimensions` property (which is a dictionary of custom data attached to the event).
    >
    > - `| where name == "CSAT Dissatisfied"`
    >   - Filters the results to only include events where the event name is exactly "CSAT Dissatisfied" (i.e., only feedback events for dissatisfied CSAT ratings).
    >
    > **Summary**
    >
    > This query retrieves all custom telemetry events named "CSAT Dissatisfied" and extracts the serialized feedback data for further analysis. It's useful for reviewing negative feedback submitted by users.

    ![Kusto query](assets/11.4_26_KustoQuery.png)

1. The results of the query will be displayed. Expand one of the results.

    ![Query results](assets/11.4_27_Results.png)

1. Scroll down and you'll see the new FeedbackData column defined in the Kusto query.

    ![FeedbackData column](assets/11.4_28_ExtendSerializedData.png)

## ✅ ミッション完了

おめでとうございます！👏🏻 素晴らしい仕事です、オペレーター。

この最終ミッションでは、エージェントのフィードバックループを閉じる方法を学びました：

**✅ 組み込みフィードバック**
ユーザーフィードバックを提供する方法と、フィードバック分析をレビューする場所を学びました。

**✅ Adaptive Card（カスタム）**
Adaptive Cardを使用してフィードバックを収集し、Azure Application Insightsにテレメトリをログに記録する方法を学びました。

フィードバックは、エージェントの反復的な改善にとって最も重要です！オプションではありません。これが、優れたエージェントを素晴らしいエージェントにする方法です。

## 🎯 次のステップ

これで、エージェントを**プロトタイプから本番環境**に移行するために必要なすべてが揃いました。

**Recruit**コースですでにそのスキルを習得しているため、ここで再度公開の手順を説明することはありません。同じ手順が適用されます：

- エージェントを**Microsoft Teams**に公開する
- 実際のユーザーと共有する
- フィードバックの収集を開始する
- 反復する

復習が必要な場合は、[Recruit公開モジュール](../../recruit/11-publish-your-agent/index.md)を再訪してから、ここに戻って強く仕上げてください。

> [!IMPORTANT]
> コースを完了するためにトライアルライセンスを使用している場合、公開することはできません。このラボのバッジを取得するために公開は必要ありません。

## 🏁 最終ステップ: デプロイとバッジの獲得

🚀 **エージェントを公開する**
📊 **フィードバックが流れていることを確認する**
🏅 **Operativeバッジを取得する**

Agent Academy: Operativeを完了し、実世界のマルチエージェントシステムを構築する方法を習得しました。

フィールドはあなたのものです。

👉 **[取得](./../course-completion-badges-operative/index.md)してOperativeバッジを獲得してください**  

## 📚 Tactical Resources

📖 [Collect thumbs up or down feedback and comments for your agents](https://learn.microsoft.com/power-platform/release-plan/2025wave1/microsoft-copilot-studio/collect-thumbs-up-or-down-feedback-comments-agents?source=recommendations?WT.mc_id=power-188561-ebenitez)

📖 [Enable enhanced user feedback for Copilot and related experiences](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/enable-copilot-feedback?WT.mc_id=power-188561-ebenitez)

📖 [Analyze conversational agent effectiveness](https://learn.microsoft.com/microsoft-copilot-studio/analytics-improve-agent-effectiveness?WT.mc_id=power-188561-ebenitez)

📖 [Application Insights telemetry with Microsoft Copilot Studio](https://learn.microsoft.com/dynamics365/guidance/resources/copilot-studio-appinsights?WT.mc_id=power-188561-ebenitez)

📖 [Obtain feedback for every response](https://learn.microsoft.com/microsoft-copilot-studio/guidance/adaptive-card-add-feedback-for-every-response?WT.mc_id=power-188561-ebenitez)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/operative/11-obtain-user-feedback" alt="Analytics" />
