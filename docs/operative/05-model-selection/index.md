---
prev:
  text: 'Add Event Triggers'
  link: '/operative/04-automate-triggers'
next:
  text: 'AI Safety and Content Moderation'
  link: '/operative/06-ai-safety'
---

# エージェントモデルとレスポンスフォーマットの理解

## 🕵️‍♂️ コードネーム: `OPERATION ARCHETYPE`

> **⏱️ 作戦時間枠:** `~45分`

## 🎯 ミッションブリーフ

エージェント、お帰りなさい。[ミッション02](../02-agent-instructions/index.md)では、強力な指示がエージェントの動作をどのように形成するかを学びました。

今度は頭脳を選ぶ番です。

**Operation Archetype**では、エージェントに適切なAIモデルを選択する方法と、モデル変更をテストしてレスポンスの品質、構造、深さへの影響を確認する方法を学びます。異なるモデルは、応答速度が速いか遅いか、簡潔か詳細か、複雑な推論の処理方法が異なります。また、ユーザーに人間らしいレベルで響くレスポンスフォーマットを作成する方法も学びます。

このミッションの終わりまでに、シナリオに基づいてモデルを自信を持って選択し、結果を比較してその選択を検証できるようになります。

## 🔎 目標

このミッションでは、以下を学びます:

1. エージェントのユースケースに最適なAIモデルを理解して選択する方法
1. 異なるモデルの機能とパフォーマンス特性を比較する方法
1. エージェントのモデルを切り替える方法
1. 可読性とユーザーエクスペリエンスを向上させるためのレスポンスフォーマットを設定する方法
1. モデルを変更したときの出力の違いをテストして評価する方法

## 🤔 エージェントモデルとは？

_エージェントモデル_とは、Copilotエージェントのレスポンスを動かす基盤となる生成AI エンジンです。Copilot Studioでは、エージェントが使用するモデルを選択でき、シナリオに応じて異なる強み(速度、出力品質、コストなど)を活用できます。選択したモデルによって、エージェントの思考方法と応答方法が決まります。たとえば、あるモデルは応答が速く、別のモデルはより詳細な回答を生成し、またあるモデルは複雑な推論に優れています。

### 🎭 なぜ重要か

適切なモデルを選択することで、エージェントがユースケースに最適に機能することを保証します。利用可能な各モデルには独自の機能と専門分野があるため、モデルを要件(迅速な返答と深い分析など)に合わせることで、ユーザー満足度を向上させ、コストを管理できます。

### 🪁 利用可能なモデル

Copilot StudioはOpenAIモデルとAnthropicモデルをサポートしています。各モデルにはカテゴリタグと可用性タグが付けられています。

#### モデル使用カテゴリ

異なるモデルは特定のタスク用に設計されています。適切なモデルを選択すると、エージェントのパフォーマンスが向上します。たとえば、複雑な意思決定にはDeepモデルを使用し、広範な会話トピックにはGeneralモデルを使用します。

以下の表は、モデルタグ、その強み、主要な考慮事項を概説しています - [ソース](https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-agent-model#model-use-categories)。

| タグ | 説明 | 強み | レイテンシ | コスト | 推論の深さ |
| ------- | ---------- | ---------- | ------------- | ----------- | ----------- |
| **Deep** | 慎重な複数ステップの推論とツールサポートのワークフロー用に最適化 | 複雑な分析、マルチホップ推論、ポリシーと契約の分析、複数システムステップのトラブルシューティング、引用付き長文書の統合 | 最高 | 最高 | 複数ステップ、ツール豊富 |
| **Auto** | 混合ワークロード全体のカバレッジ用に最適化; クエリを動的にルーティング | 知識とアクションを組み合わせた混合インテントのヘルプデスクおよび従業員エージェント、予測不可能な複雑性を持つティア0カスタマーサポート | 可変 | 可変 | 複数ステップ、ツール豊富 |
| **General** | 日常のチャットと軽量グラウンディングの速度とコストを最適化 | 下書き、書き直し、要約、翻訳、FAQ スタイルのグラウンデッド回答、シンプルなアクションの自動化 | 最低 | 最低 | 浅いから中程度 |

#### モデルの可用性

モデルは段階的にリリースされます。ExperimentalやPreviewモデルのような最先端のオプションを探索することも、安定した完全にテスト済みのGenerally Availableモデルを使用することもできます。

以下の表は、可用性タグを説明しています - [ソース](https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-agent-model#model-use-categories)。

| タグ | 説明 |
| ----- | ------------- |
| **Experimental** | 実験用に使用され、本番環境での使用は推奨されません。プレビュー条件の対象であり、可用性と品質に制限がある可能性があります。[実験的およびプレビューモデルの制限](https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-agent-model#limitations-of-experimental-and-preview-models)を参照してください。 |
| **Preview** | 最終的には一般提供モデルになりますが、現在は本番環境での使用は推奨されません。プレビュー条件の対象であり、可用性と品質に制限がある可能性があります。[実験的およびプレビューモデルの制限](https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-agent-model#limitations-of-experimental-and-preview-models)を参照してください。 |
| **No tag** | 一般提供。このモデルはスケールおよび本番環境での使用が可能です。ほとんどの場合、一般提供モデルには可用性と品質に制限はありませんが、地域の可用性などの制限がある場合があります。 |
| **Default** | すべてのエージェントのデフォルトモデルで、通常は最高のパフォーマンスを持つ一般提供モデルです。デフォルトモデルは、新しいより高機能なモデルが一般提供されると定期的にアップグレードされます。選択したモデルがオフになっているか利用できない場合、エージェントはフォールバックとしてデフォルトモデルも使用します。 |
| **Retired** | 新しいモデルがデフォルトモデルになると、古いデフォルトモデルは廃止されます。廃止されたモデルは、廃止後最大1か月間使用できます。詳細については、[廃止されたAIモデルの使用を続ける](https://learn.microsoft.com/microsoft-copilot-studio/authoring-retired-model)を参照してください。 |

Copilot Studioでサポートされている[モデルの公開可用性リスト](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-select-agent-model#public-availability)を定期的に確認することをお勧めします。

#### OpenAIモデル

AI機能は急速に進化しており、Copilot Studioは様々なAzure OpenAIモデルを提供することで追いついています。2025年現在、選択できる主なモデルにはOpenAIのGPT-4.1と最新のGPT-5モデルが含まれます。以下の表は、主な選択肢とそれぞれに最適な用途をまとめています:

| モデルバージョン | カテゴリ | 可用性(米国) | 主な強み | 理想的なユースケース |
| ------- | ---------- | ---------- | ------------- | ----------- |
| **GPT-4.1** | General | Default | GPT-4oよりも高い精度と推論; 複雑なテキスト分析に優れる(テキストのみのモデル)。 | 詳細なドキュメントの分析(ポリシー、レポート); 複雑なナレッジベースQ&A; 精度が重要なシナリオ。 |
| **GPT‑5 Chat** | General | GA | 強力なコンテキスト保持を備えた高度な会話能力; 人間のような対話を生成。 | 従業員セルフサービスチャットボット; IT/HRヘルプデスクアシスタント; 自然で人間らしい応答を必要とするインタラクティブエージェント。 |
| **GPT‑5 Auto** | Auto | Preview | 複数ステップのワークフローのオーケストレーション用に最適化; システム間でアクションを自動化可能(単なるおしゃべりではない)。 | エンドツーエンドのプロセス自動化(チケット作成から解決まで); アプリ間の複数ステップのタスクシーケンス; 「デジタルプロジェクトマネージャー」シナリオ。 |
| **GPT‑5 Reasoning** | Deep | Preview | - 複雑な推論用に最適化された最新モデル(2024年10月までトレーニング) - ドキュメント理解とレスポンス精度で高スコア | 最上位の分析能力が必要な高度な推論タスク(広範な計画、複雑なデータの解釈など)。プレビューモデルであるため、テストでは慎重に使用してください。 |
| **GPT‑5.2 Chat** | General | Experimental | さらに改善されたコンテキスト認識を備えた最新の実験的会話モデル; 広範なタスクに熟達。 | 最新モデルの機能を活用した汎用Q&Aと対話タスク; パフォーマンス向上が有益な複雑なチャットボットインタラクション。 |
| **GPT‑5.2 Reasoning** | Deep | Experimental | 複雑なタスクに対して最大の深さと精度を提供する実験的な最上位推論モデル。 | 最高精度を必要とする超複雑な分析クエリまたは意思決定支援(複雑な戦略計画、ハイステークスなデータ分析など)。 |

> [!WARNING]
>
> - Experimental/previewモデル(GPT-5 Autoなど)は、本番準備が整う前に新機能をテストするためにアクセス可能です。テストが限定的で、パフォーマンスの変動性が高い場合があります。
> - 不安定性の可能性(品質、レイテンシの変動、またはタイムアウト)のため、本番環境での使用は推奨されません。常に_Preview_モデルの制限を確認し、非クリティカルな環境でのみ使用することを検討してください。_Sandbox_または_Developer_環境で使用してください。実験的モデルを使用してエージェントを公開する場合でも、使用量はそのモデルの確立された料金で請求されます。

#### Anthropicモデル(外部)

2つのAnthropicモデルが利用可能です。

- **Claude Sonnet 4.5**は、Anthropicの最新のコーディングおよびエージェント重視モデルです。
- **Claude Opus 4.1**は、推論重視モデルです。

OpenAIは、Copilot Studioの新しいエージェントのデフォルトモデルとして残り、これらのモデルのいずれかを柔軟に選択できます。

両方とも、Microsoft Copilot Studioでは一般提供(GA)ではなく、オプトインプレビュー(Frontier Program)モデルとして利用可能であり、初期の実験的使用のみを目的としています。以下の表は、Copilot Studioコンテキストでのステータス、強み、理想的なユースケースを比較しています:

| モデルバージョン | カテゴリ | 可用性(米国) | 主な強み | 理想的なユースケース |
| ------- | ---------- | ---------- | ------------- | ----------- |
| **Claude Sonnet 4.5** | General | Preview | コード関連タスクと複雑な「エージェント」ワークフローに優れる; ツール使用とステップバイステップ推論に強い。 | 高度なソフトウェア開発支援(コード生成とデバッグ); 複数ステップの自律エージェント構築; 外部ツールやシステムとの統合を必要とするタスク。 |
| **Claude Opus 4.1** | Deep | Experimental | 集中的な分析と構造化された問題解決に特化。 | 詳細なデータ分析と研究プロジェクト; 複雑な推論シナリオ(コンプライアンス監査、詳細な計画など)で徹底性が最優先される場合。 |

> [!WARNING]
>
> - これらは外部モデルであることに注意することが重要です。Anthropicモデルはマイクロソフト外でホストされており、メーカーが使用する前に確認して受け入れる必要があるAnthropicの条件とデータ処理の対象となります。これらのモデルは、早期アクセスと[フィードバックの提供](https://community.powerplatform.com/forums/thread/?groupid=db8f53c2-767d-47d6-a1ae-fe4c828a6553)ができるように正式リリース前に利用可能です。したがって、これらのモデルを本番目的で使用することは推奨されません。
> - 容量と可用性が限られているため、速度低下やタイムアウトが発生する可能性があり、これらのモデルは将来サポートされない可能性があることにも注意してください。管理者はこの機能へのアクセスを制御できます(これについては、ここから進むにつれて詳しく説明します!)。

#### 🔢 コンテキスト長とデータトレーニング

上記のすべてのモデルは、大きなコンテキストウィンドウに対応しています。たとえば、GPT-4.1は最大128Kトークンのコンテキストをサポートしています。すべて2024年半ばまでのデータでトレーニングされています(GPT-5はわずかに後のデータでトレーニング)。これは、それらのカットオフ日までの情報を_知っている_ことを意味し、回答を生成するときの知識の制限を理解するのに役立ちます。

### 🔧 エージェントのモデルの変更と更新

デフォルトでは、新しいCopilotエージェントはGPT-4.1モデルで起動し、ほとんどのシナリオでバランスの取れた選択肢として最適化されています。

エージェントの**Overview**タブで、**Select your agent's model**セクションの簡単なドロップダウンを使用して、利用可能なモデルから選択することで、エージェントのプライマリモデルをいつでも切り替えることができます。

![Agent models available](./assets/5.0_01_AgentModels.png)

この柔軟性により、エージェントが構築された後でも異なるモデルを試すことができます。たとえば、ユースケースの回答品質が向上するかどうかを評価するために実験的モデルに切り替えることができます。

## 📶 モデルの更新と廃止されたモデル

マイクロソフトは定期的に利用可能なモデルを新しいバージョンにアップグレードします。特に、2025年12月には、アーリーリリースサイクル環境でいくつかのモデルが利用可能になりました:

- GPT-5.2 Chat
- GPT-5.2 Reasoning

GPT-5.1で実行されていたエージェントは、自動的にGPT-5.2に移動されました。詳細については、[発表ブログ投稿](https://www.microsoft.com/en-us/microsoft-365/blog/2025/12/11/available-today-gpt-5-2-in-microsoft-365-copilot/)を参照してください。

> [!NOTE]
>
> マイクロソフトによるモデル更新を理解するために、[モデルの更新](https://learn.microsoft.com/ai-builder/prompt-modelsettings#model-updates)を定期的に参照してください。

エージェントが廃止されたGPT-4oモデルを使用していた場合、デフォルトのOpenAIモデルである**GPT-4.1**に透過的に移動されていました。

### 🧶 なぜ「Retired」モデルを使い続けるのか?

AIモデルのアップグレードが自動的に行われる中、Copilot Studioは継続性のための安全弁を提供します。アップグレード後でも、短期間は以前のモデルを使い続ける必要があるケースがあります。

たとえば、互換性を維持するため、コンプライアンス要件を満たすため、または新しいモデルでのソリューションの動作を完全に切り替える前に評価する必要があるためです。マイクロソフトはこれを認識しており、メーカーが自動アップグレード後最大**30日間**廃止されたモデルを使用し続けることを許可しています。

- **互換性**: おそらく新しいモデルの出力は形式や内容が異なります。ダウンストリームシステムやプロンプトが古いモデルのスタイルを期待している場合、ロジックを調整する時間が必要になる場合があります。猶予期間により、制御された方法で新しいモデルでエージェントを更新してテストしながら、既知のモデルで実行できます。ユーザーを混乱させずに調整できます。

- **コンプライアンスとデータポリシー**: 一部の組織には、AIモデルの厳格な審査があります。実験的な新しいモデルはまだ使用が承認されていない場合や、異なる方法でデータを処理する場合があります(たとえば、新しいモデルは異なる地域のデータセンターを使用する場合があります)。これが懸念される場合、管理者はコンプライアンスチェックが完了するまで切り替えを遅らせることを決定する場合があります。

- **特定のビジネスニーズ**: 安定性が新機能を迅速に取得することよりも重要なミッションクリティカルなイベント(製品発売、デモ)がある場合があります。古いモデルに固執することで、その期間中に驚きがないことを保証します。

### 🌳 廃止されたモデルの使用方法

エージェントの**Settings**ページの**Generative AI**タブの**Model**セクションには、**「Continue using retired models」**というラベルの付いたトグルオプションがあります。これは、モデルの更新がロールアウトされると利用可能になります。

![Setting for Continue using retired models](./assets/5.0_02_ContinueUsingRetiredModels.png)

これをオンにすると、エージェントはその30日間のウィンドウで以前のモデルバージョンにとどまります。このウィンドウ中に、古いモデルと新しいモデルを切り替えて応答を比較し、徐々に移行できます。30日後、古いモデルはサービスから完全に削除されるため、それまでに新しいモデルに移行する計画を立てる必要があります。実際には、この機能はスムーズな移行をサポートするバッファーを提供します。

#### 例

エージェントがGPT-4oを使用していて、GPT-4.1にアップグレードされたとします。AIのトーンが変わったり、確立された会話スタイルに合わない少し異なるフレージングを使用していることに気付いた場合、「廃止されたモデルを使用」をオンに切り替えて、一時的にGPT-4oに戻すことができます。

その後、数週間かけてプロンプト/指示をGPT-4.1のスタイルに合わせて更新し(「応答を簡潔に保つ」などの指示を追加する可能性があります)、徹底的にテストします。安全な環境でGPT-4.1でエージェントをテストし、確信が持てたら廃止されたモデルトグルを無効にします。こうすることで、エンドユーザーは移行期間中も一貫したエクスペリエンスを得られます。

## 🔐 AIモデル選択の管理者コントロール

すべてのCopilot環境がデフォルトですべてのモデル選択を許可しているわけではないことに注意する価値があります。テナント管理者が制御する組織レベルの設定があります。これは特に実験的モデルに関連しています。組織は、プレビューAIモデルを使用できる人を制限したい場合があります(非標準的な方法でデータを処理したり、特定の地域外で処理したりする可能性があるため)。

エージェントのメーカー/開発者が選択できるモデルに影響を与える主な管理者コントロールは次のとおりです:

- **Enable Anthropic as a Microsoft subprocessor subject to the above terms**: **Global administrator**ロールを持つ管理者は、Microsoft 365管理センターで[Enable Anthropic as a Microsoft subprocessor subject to the above terms](https://learn.microsoft.com/en-us/copilot/microsoft-365/connect-to-ai-subprocessor)設定を有効にする必要があります。この設定が無効になっている場合、OpenAIモデルのみが選択可能になります。

![AI providers operating as Microsoft subprocessors](./assets/5.0_05_AIProvidersOperatingAsMicrosoftSubProcessors.png)

   管理者は、Power Platform管理センターで特定の環境で外部モデルが利用可能かどうかも切り替えることができます。

![Enable external model setting](./assets/5.0_03_EnableExternalModelsSetting.png)

- **Allow Preview (Experimental) models to be used in Copilot Studio environments**: 管理者は、特定の環境でプレビューおよび実験的AIモデルが利用可能かどうかを切り替えることができます。これが**オフ**の場合、メーカー/開発者はドロップダウンで一般提供モデル(GPT-4.1など)のみを表示します。

    GPT-5または将来のプレビューを使用するには、管理者がその特定の環境でこの設定を**オン**にする必要があります。

![Enable external model setting](./assets/5.0_06_EnablePreviewAndExperimentalAIModelsSetting.png)

- **Move data across regions**: 実験的モデルは標準モデルと同じ地域データセンターで実行されない可能性があるため、それらを有効にするには、多くの場合、地域間のデータ移動を許可する必要があります。Power Platform管理センター(環境設定)には、**Move data across regions**という設定があります。実験的モデルの使用を許可する場合、これを管理者がオンにする必要があります。これは、これらのモデルによって処理されるデータが組織の地理的境界を離れる可能性があることを認識します。

    たとえば、環境が_ヨーロッパ_にあり、実験的モデルが_米国_のデータセンターでのみホストされている場合、このデータフローを発生させるにはこの設定を有効にする必要があります。無効になっている場合、Copilotはそれらのモデルを使用しません。

![Move data across regions settings](./assets/5.0_04_MoveDataAcrossRegions.png)

これらの管理者設定により、**組織はデータレジデンシーや機能の安定性などの機密性の高い側面を制御できます**。エージェントを構築する開発者として、GPT-5プレビューモデルのオプションが見つからない場合や、生成AIが利用できないという警告が表示される場合、管理者が実験的モデルを無効にしているか、地域間のデータ移動を有効にしていない可能性があります。そのような場合、実験的機能が必要な場合は、テナント管理者に連絡して環境設定を調整してもらう必要があります。

簡単なリファレンスとして、モデル選択に関連する管理者コントロールの概要を以下に示します:

| 管理者設定 | モデル選択への影響 | 設定場所 |
| ---------- | ------------ | ------------ |
| **Enable Anthropic as a Microsoft subprocessor** | **有効**の場合、ユーザーはCopilot Studioで構築されたエージェント用にAnthropicの外部モデルに接続できます。**無効**の場合、OpenAIモデルのみが利用可能です。 | Microsoft 365管理センター |
| **Allow Preview & Experimental Models** | **オン**の場合、メーカーはエージェント用にプレビュー/実験的AIモデル(GPT-5 Chatなど)を選択できます。**オフ**の場合、本番準備済みモデルのみが利用可能です。 | Power Platform管理センター |
| **Move Data Across Regions** | 実験的モデルが有効になっている場合、**オン**である必要があります。エージェントからのデータをホーム地域外で処理および保存することを許可します。これが**オフ**の場合、地域間のデータフローを必要とするモデルはブロックされ、エージェントの生成AI機能が利用できなくなります。Power Platform管理センターでテナント管理者によって管理されます。 | Power Platform管理センター |

> [!TIP]
>
> - データコンプライアンスに関心のある**管理者**の場合、Anthropicモデルの使用を無効にし、プレビューモデルをオフにして、地域間のデータ移動をオフにしてください。
> - 高度に規制された業界環境の**開発者**の場合、プレビューモデル(OpenAI)または外部プレビューモデル(Anthropic)を使用する許可を得ない限り、一般提供(GA)モデルに固執する必要がある場合があります。

## 🔠 レスポンスフォーマット

適切なモデルを選択し、良い指示を提供することでエージェントが_何を_言うかを整理したら、次の焦点はユーザーに配信されたときに回答が_どのように_見えるべきかです。

Copilot Studioの**レスポンスフォーマット**とは、AIの応答のスタイルと構造を定義することを指します - テキストを太字または斜体にするか、リンクを含めるか、動的なコンテンツ/式を挿入するかなど。

### 🖼️ レスポンスフォーマットが重要な理由

これはすべて可読性とユーザーエクスペリエンスに関するものです。最も正しい答えでも、構造化されていないテキストの塊であれば、ユーザーを混乱させたりイライラさせたりする可能性があります。一貫したフォーマットを適用することで、重要な情報が目立ち、回答がスキャンしやすくなります。

たとえば、

- **太字**のテキストは重要な数値や用語を強調できます
- **リスト**は複雑な指示をステップに分解できます
- **ハイパーリンク**は回答を混雑させることなく、追加のリソースにユーザーを誘導できます

さらに、ブランドのスタイルやトーンはフォーマットの選択に反映されるべきです。たとえば、フォーマルなエージェントは絵文字を避けて強調に太字のテキストを使用する一方、遊び心のあるエージェントは軽快またはユーモラスなコメントを強調するために斜体を使用する場合があります。

Copilot Studioの生成回答ノードでは、応答で特定のフォーマットを許可または禁止できます。どのようなオプションが存在し、それらを効果的に使用する方法を見ていきましょう。

## 🖌️ 利用可能なフォーマットオプション

Copilot Studioの生成回答は、リッチテキスト用のMarkdownのサブセットをサポートしています。AIの応答で活用できる主なフォーマット要素とその機能は次のとおりです:

| フォーマットオプション | 目的と効果 | 使用例 |
| ---------- | ------------ | --------- |
| **Bold** | 重要な単語やフレーズを目立たせます。重要な情報や重要な値を強調するために太字を使用します。 | **「あなたのアカウント残高は$1,250です。」** - 金額が太字なので、すぐに目立ちます。 |
| _Italics_ | 微妙な強調または特別な用語を示します。ドキュメントのタイトルや、太字よりも柔らかい方法で_フレーズ_を強調するために一般的に使用されます。 | _「確認のために追加の詳細を提供してください。」_ - 「追加の詳細」という単語が斜体になっており、プロンプトやプレースホルダーを示しています。 |
| Hyperlinks | 応答テキストにクリック可能なリンクを挿入します。外部記事、内部ナレッジベース、または詳細なリファレンスにユーザーを誘導するのに役立ちます。 | 「詳細については、[Microsoft Surface Warranty and Protection Plans](https://www.microsoft.com/surface/business/warranty-protection-plans-and-support)を参照してください。」 - テキスト「Microsoft Surface Warranty and Protection Plans」はWebページへのハイパーリンクです。 |
| Power Fx expressions | 応答に動的なコンテンツまたはロジック駆動型のテキストを埋め込みます。Power Fxは変数を取り込んだり、計算を行ったり、フォーマットを強制したりできます(検証用の正規表現も含む)。これにより、回答の一部がリアルタイムデータや条件によって決定されます。 | 「今日は`Text(Now(), "dddd, mmmm d, yyyy")`です。」 - これはPower Fx式を使用して、現在の日付を長い形式、`Friday, October 3, 2025`で挿入します。式を使用して数値をフォーマットしたり、出力がパターンに一致することを保証したり(正規表現を使用)できます。 |

> [!TIP]
> Copilot Studioのテストペインを使用して、レスポンスフォーマットを常にテストしてください。サンプルのユーザーの質問を試してください。エージェントの回答が期待するフォーマットで表示されているかどうかを確認してください。マークダウン構文がテキストでフォーマットされる代わりに表示されるなど、何かが正しくない場合は、指示を調整する必要がある場合があります。モデルがフォーマットを使用することが許可されているかどうか確信が持てず、生のアスタリスクなどのマークダウン構文を表示して「安全にプレイ」する場合があります。フォーマット指示で明確にし、満足するまでテストを繰り返してください。

## ⭐ レスポンスフォーマットのベストプラクティス

何ができる_か_がわかったので、AIの回答を明確で効果的にするために何を_すべき_かについて話しましょう。エージェントの動作を作成する開発者を対象としたベストプラクティスを以下に示します:

- **スタイルに一貫性を持たせる**: 類似タイプの応答に一貫したフォーマットを確立します。

    たとえば、次の指示を提供する場合があります: `用語を太字、コロンに続いて、通常のテキストで定義。`

    定義のたびにそれを行います。

    または、エージェントが複数のオプションをリストしている場合、箇条書き、段落を交互に使用するのではなく、常に箇条書きリストを使用します。

    一貫性により、ユーザーが回答の構造を迅速に理解できるようになります。指示で指定することでこれを強制できます: `「オプションをリストするときは常に箇条書きで回答してください。」`

- **強調は控えめに、しかし意味を持って使用する**: **太字**を最も重要な情報にのみ適用します - 通常、ユーザーが見逃してはならない1つか2つの単語または短いフレーズ。段落全体や大きなチャンクを太字にするのは避けてください。それは目的を損ないます。

    _斜体_を二次的な強調または例の入力やメモのようなものを示すために使用します。たとえば、エラーメッセージやユーザー提供のテキストを斜体にすると、エージェントの出力の残りと区別できます。

- **構造のためにリストを活用する**: 回答に複数の情報や段階的なプロセスが含まれている場合、それを文に埋め込まないでください。それが自然にシーケンスである場合は、番号付きリスト(1, 2, 3, …)を使用します。製品の機能のような順序付けされていないコレクションの場合は、箇条書きを使用します。

- **フォーマットとともにトーンに注意する**: フォーマットはエージェントのトーンを補完する必要があります。エージェントのペルソナが非常にフォーマルである場合、感嘆符やカジュアルな強調を避ける場合があります。それがフレンドリーな場合、時々太字の「素晴らしい選択!」は問題ありません。トーンは主に言語によって設定されますが、フォーマットはそれを増幅できます。フレンドリーなおしゃべりエージェントは、顔文字や絵文字を使用する場合もあります(適切な場合) - ただし、それらは控えめに使用し、ユースケースに適している場合にのみ使用してください。

- **ハイパーリンクテキストを確認する**: 回答にハイパーリンクを含める場合、リンクテキストが何につながるかを記述的にしてください。これはよりプロフェッショナルに見えるだけでなく、アクセシビリティも向上します。

    たとえば、`「こちらでレポートをダウンロード」`は、_「Quarterly Report」_がハイパーリンクである`「Quarterly Reportをダウンロード」`ほど良くありません。URLが正しいこと、およびユーザーが内部サイトの場合はアクセス権限を持っていることを確認してください。

- **動的フォーマットにPower Fxを利用する**: 開発者にとって強力な側面は、生成回答をPower Fx式と組み合わせて出力を洗練できることです。

    たとえば、最初の応答が`「注文合計は1250 usdです。」`だとします。Power Fx式を使用してその数値を米国通貨としてフォーマットし、`「usd」`をドル記号に置き換えて、`「$1,250.00」`にすることができます。

    次のような式でこれを行う場合があります: `"$" & Text(ThisItem.OrderTotal, "[$-en-US]#,##0.00")`

    この式により、数値がカンマと小数点以下2桁でフォーマットされ、米国の慣習に従います。

    同様に、生成AIが望ましくない形式で日付を提供する場合、Power Fx式で再フォーマットできます。基本的に、AIのテキストを後処理して、厳格なパターンを強制できます。

- **可読性を目指す**: 上記のすべてを適用した後、常にユーザーの視点に立って出力を読んでください。要点を見つけやすいですか?応答が不必要に長いですか?多くの場合、少ないほど多いです。AIが非常に冗長である傾向がある場合は、簡潔にするように指示するか、回答の範囲を制限することを検討してください。

    一方、回答が短すぎるか詳細が不足している場合は、より多くの説明や例を求める指示を追加することをお勧めします。

    フォーマットはできることだけです - コンテンツの品質が必要です。良いバランスは、クエリに対処する短い回答と、その後にハイパーリンクまたは詳細情報を取得するオプションです。たとえば、`「パスワードが正常にリセットされました。まもなく確認メールが届きます。これを要求しなかった場合は、[https://support.example.com](https://support.microsoft.com)にアクセスしてください。」` - これは明確で、追加情報(サポートに連絡)は、何をすべきかについての大きな段落ではなく、ハイパーリンクを介して提供されます。

要約すると、フォーマットを使用して明瞭さを向上させ、気を散らさないようにします。ユーザーはエージェントの回答をざっと見て、必要な情報をすばやく把握できる必要があります。開発者として、エージェントの**Settings**の**Generative AI**タブの**レスポンスフォーマット**を利用して、出力が洗練されていることを確認してください。フォーマットがどのように保持されるかを確認するために、さまざまな質問を常にテストし、必要に応じて指示を調整してください。

## 🧪 ラボ05 - Interview Agentのモデル選択

このラボでは、同じ質問をして以下の違いを観察することで、3つの異なるモデルからのフォーマットを含む応答を比較します:

     - 深さ
     - 構造
     - トーン
     - 具体性

### ラボ5.1 - Interview Agentのレスポンスフォーマット

1. **Interview AgentのSettings**で、**Response formatting**セクションまでスクロールして指示を更新します。次のフォーマット指示を使用します。

    ```text
    For all agent responses to questions, follow these rules exactly:

    # Dates

    - All dates MUST always be formatted as 'MMM dd, yyyy'. Example:

    # Resume information

    - For resume information, start with the Resume Number as the header in bold, followed by bullet points.
    - All dates MUST always be formatted as 'MMM dd, yyyy'. Example:
    ```

    ![Response formatting instructions of agent](assets/5.1_01_SettingsResponses.png)

1. 指示の2つの日付形式の例について、Power Fx式を追加します。最初の`Example:`の後にクリックし、**Power Fx**アイコンを選択します。次の式をコピーして貼り付け、**Insert**を選択します。

    ```text
    Text(DateTimeValue("2026-01-06T13:45:54Z"), "MMM dd, yyyy")
    ```

    ![Inserting a Power Fx formula](assets/5.1_02_PowerFxFormula.png)

1. 最初の例の指示に式が追加されたことがわかります。2番目の`Example:`についても同じ手順を繰り返し、Power Fx式をコピーして貼り付け、**Insert**を選択し、**Save**を選択してレスポンスフォーマット設定を保存します。

    ![Power Fx formula added to response formatting instructions](assets/5.1_03_PowerFxFormulasAdded.png)

1. **Settings**から退出します。

### ラボ5.2 - モデルの応答とフォーマットの比較

GPT-4.1デフォルトモデルの応答とGPT-5 Chatプレビューモデル、Claude Sonnet 4.5実験的モデルの応答を比較しましょう。

> [!WARNING] テストセッション間で応答が異なる場合があります
>
> テストセッションの各会話は、選択された生成AIモデルが固定された応答を返すのではなく動的に回答を作成するため、わずかに異なる応答を生成する可能性があります。

1. **Interview Agent**で新しいテストセッションを開始し、以下の質問を入力します。**Hiring Hub**モデル駆動型アプリの既存のアクティブな履歴書から**Resume Number**値を使用します。

    ```text
    Summarize the key qualifications, experience, and skills of the candidate whose resume is identified as R#####. Focus on education, work history, relevant skills, and any notable achievements or certifications.
    ```

    ![Enter first question for GPT-4.1 model](assets/5.2_01_GPT4.1Model.png)

    モデルが[ミッション03: マルチエージェントシステム](../03-multi-agent/index.md/#_3-2-1-create-the-connected-interview-agent)で設定した構成済みのDataverseナレッジソースを検索していることがわかります。

1. 次に履歴書の要約が表示されます。レスポンスフォーマットとどのように一致しましたか?出力がResume Numberから太字で始まり、その後に箇条書きが続いていることがわかります。

    ![Question 1 response for GPT-4.1  model](assets/5.2_02_GPT4.1_FormatCheck.png)

    エージェントの応答がDataverseの履歴書行とPDFファイルの内容と一致しているか確認することもお勧めします。

    ![Certifications returned by the model](assets/5.2_02_GPT4.1_Question1Response.png)

    モデルによって返されたスキルは、関連するResumeファイルを確認すると正しいです。また、関連するResumeファイルを確認すると、認定資格も正しいことがわかります。素晴らしい!

    ![Verify certifications in Resume file](assets/5.2_02_GPT4.1_Question1ResponseCheck.png)

1. 次に、エージェントが日付フォーマットに従っているかどうかを確認します。以下の質問を入力します。

    ```text
    When was the upload date?
    ```

    ![Question 2 response for GPT-4.1 model](assets/5.2_04_GPT4.1_Question2Response.png)

    モデルが日付形式を正しく従わなかったことがわかります。

1. 職務の評価基準に基づいて面接で尋ねる質問の提案と、潜在的な回答が何であるかを尋ねる別の質問をします。以下の質問を入力します。

    ```text
    Can you provide suggestions of questions to ask in an interview for the Power Platform developer role (Job role number J1004) based on its associated evaluation criteria? Can you also please provide what the answers may be for each question?
    ```

    返された応答は、最初にPower Platform Developer役割(Dataverse Job Role行で定義)の評価基準をリストします。各基準にはパーセンテージの重みが含まれます。評価基準の後、各基準の質問がリストされ、その後に`Model Answer`が続きます。回答が_一人称_であることに注意してください。ここでは、質問に対する候補者からの期待される回答を概説しています。

    - 応答は**criteria**、**question**、**answer**の下に整理されています
        - **Criteria**:
            - これは評価される基準を示します
        - **Question**:
            - 評価される面接の質問
        - **Model Answer**:
            - このサブセクションは、候補者の応答で受け入れ可能な強い回答とエージェントが考えるポイントをリストします。

    ![Question 3 response for GPT-4.1 model](assets/5.2_05_GPT4.1_01_Question3Response.png)

    ![Question 3 response for GPT-4.1 model](assets/5.2_05_GPT4.1_02_Question3Response.png)

1. 次にエージェントのモデルを変更しましょう。**Overview**タブで**chevron**アイコンを選択し、**OpenAI**モデルのリストから**GPT-5 Chat**を選択します。

    エージェントモデルが更新されたことを通知する確認メッセージがまもなく表示されます。次に、新しいテストセッションを開始してこのモデルの応答をテストしましょう。

    以下の質問を入力します。**Hiring Hub**モデル駆動型アプリの既存のアクティブな履歴書から**Resume Number**値を使用します。

    ```text
    Summarize the key qualifications, experience, and skills of the candidate whose resume is identified as R#####. Focus on education, work history, relevant skills, and any notable achievements or certifications.
    ```

    ![Question 1 for GPT-5 Chat model](assets/5.2_06_GPT5Model.png)

1. 要約された履歴書を含む応答が返されます。返された情報が以前のモデルの応答とわずかに異なり、次にどのように役立つかの提案も提供していることに注意してください。

    ![Question 1 response for GPT-5 Chat model](assets/5.2_07_GPT5_01_Question1Response.png)

    ![Question 1 response for GPT-5 Chat model](assets/5.2_07_GPT5_02_Question1Response.png)

1. 次に、このモデルが以前のモデルよりも日付形式の指示に従うかどうかを確認します。以下の質問を入力します。

    ```text
    When was the upload date?
    ```

    ![Question 2 response for GPT-5 Chat model](assets/5.2_08_GPT5_Question2Response.png)

    今回はモデルが日付形式を正しく従ったことがわかります。

1. 職務の評価基準に基づいた面接質問のリストと、潜在的な回答が何であるかについて、同じ3番目の質問をします。以下の質問を入力します。

    ```text
    Can you provide suggestions of questions to ask in an interview for the Power Platform developer role (Job role number J1004) based on its associated evaluation criteria? Can you also please provide what the answers may be for each question?
    ```

    前のモデルと同様に、返された応答は最初にPower Platform Developer役割の評価基準をパーセンテージの重みを含めてリストしますが、今回は基準に対する何らかの説明を提供します。再び、各基準の質問がリストされ、その後に`Model Answer`が続きます。回答が_一人称_であることに注意してください。ここでは、質問に対する候補者からの期待される回答を概説しています。

    モデルは同様に、各基準によって面接の質問を提案し、面接中に候補者が提供できる潜在的な回答を提供します。

    ![Question 3 response for GPT-5 Chat model](assets/5.2_09_GPT5_01_Question3Response.png)

1. モデルはまた、履歴書に質問をどのように調整できるかについての提案を提供し、履歴書への参照も含めます。

    ![Suggestions on how the model can next be helpful](assets/5.2_09_GPT5_02_Question3Response.png)

1. 次にエージェントのモデルを外部モデルの1つに変更しましょう。

    > [!IMPORTANT]
    >
    > [このミッションの前半で概説した](index.md/#%F0%9F%94%90-admin-controls-for-ai-model-selection)ように、`Allow Preview & Experimental Models`と`Allow External Models`の設定が有効になっていることを確認する必要があります。
    >
    > 管理者権限がなく設定を有効にできない場合、この演習の残りのハンズオン手順をスキップできます。

    **Overview**タブで**chevron**アイコンを選択し、**Anthropic**モデルのリストから**Claude Sonnet 4.5 (Experimental)**を選択します。

    エージェントモデルが更新されたことを通知する確認メッセージがまもなく表示されます。次に、新しいテストセッションを開始してこのモデルの応答をテストしましょう。

1. 以下の質問を入力します。**Hiring Hub**モデル駆動型アプリの既存のアクティブな履歴書から**Resume Number**値を使用します。

    ```text
    Summarize the key qualifications, experience, and skills of the candidate whose resume is identified as R#####. Focus on education, work history, relevant skills, and any notable achievements or certifications.
    ```

    ![Question 1 for Claude Sonnet 4.5 model](assets/5.2_10_ClaudeSonnet4.5Model.png)

    また、モデルが応答を生成している間の思考プロセスも確認できます。

    ![Thought process of the model](assets/5.2_11_ThoughtProcess.png)

1. 今回の応答はより簡潔で、要約に日付が含まれていることがわかりますが、日付形式が正しく従われていることに注意してください。

    ![Question 1 response for Claude Sonnet 4.5 model](assets/5.2_12_Question1Response.png)

1. 前の2つのモデルでこれをテストしたので、日付形式が正しく従われていることを確認するために、同じ2番目の質問をします。

    ```text
    When was the upload date?
    ```

    ![Question 2 response for Claude Sonnet 4.5 model](assets/5.2_13_Question2Response.png)

    日付形式が正しく従われたことがわかります。

1. 最後に、職務の評価基準に基づいた面接質問のリストと、潜在的な回答が何であるかについて、同じ3番目の質問をします。以下の質問を入力します。

    ```text
    Can you provide suggestions of questions to ask in an interview for the Power Platform developer role (Job role number J1004) based on its associated evaluation criteria? Can you also please provide what the answers may be for each question?
    ```

    提案された面接質問のリストを含む応答が返され、Job Role Dataverse行で概説された基準によってグループ化され、面接中に候補者が提供できる潜在的な回答が提供されます。

    ![Question 3 response for Claude Sonnet 4.5 model](assets/5.2_14_01_Question3Response.png)

    ![Question 3 response for Claude Sonnet 4.5 model](assets/5.2_14_02_Question3Response.png)

    これでこのラボは終了です!

    > [!NOTE] モデルを探索する
    > さまざまなモデルを試してください。一部は推論でより良いパフォーマンスを発揮し、他は創造性で優れ、Anthropicのようなモデルは詳細な応答指示に従うことに優れています。そのため、特定のシナリオに最適なものを見つけるために複数のモデルをテストする価値があります。

## ✅ ミッション完了

おめでとうございます! 👏🏻 優秀な働きです、オペレーティブ。

レスポンスフォーマット、利用可能な異なるモデルの強み、およびそれらの選択がエージェントの出力にどのように影響するかについて学びました。これにより、**Interview Agent**は選択されたモデルのパワーを使用して質問や問い合わせに答える準備が整いました。

これで**ラボ05 - エージェントモデルの理解**は終了です。以下のリンクを選択して次のミッションに進んでください。

⏭️ ミッション[**AI Safety and Content Moderation**](../06-ai-safety/index.md)に進む

## 📚 戦術的リソース

📖 [マルチエージェントオーケストレーションなど: Copilot Studioのお知らせ](https://www.microsoft.com/microsoft-copilot/blog/copilot-studio/multi-agent-orchestration-maker-controls-and-more-microsoft-copilot-studio-announcements-at-microsoft-build-2025/#copilot-studio-enhancements)

📖 [プライマリAIモデルとして外部モデルを選択](https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-external-response-model?WT.mc_id=power-188561-ebenitez)

📖 [AnthropicのAIモデルに接続](https://learn.microsoft.com/copilot/microsoft-365/connect-to-ai-models?WT.mc_id=power-188561-ebenitez)

📖 [生成応答用の外部大規模言語モデル(LLM)を許可](https://learn.microsoft.com/power-platform/admin/allow-llm-generative-responses?WT.mc_id=power-188561-ebenitez)

📖 [CopilotおよびAI機能のために地域間でデータを移動](https://learn.microsoft.com/power-platform/admin/geographical-availability-copilot?tabs=new#copilots-and-generative-ai-features-that-depend-on-data-movement-across-regions?WT.mc_id=power-188561-ebenitez)

📖 [Anthropicモデルに関するフィードバックを提供](https://community.powerplatform.com/forums/thread/?groupid=db8f53c2-767d-47d6-a1ae-fe4c828a6553)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/operative/05-model-selection" alt="Analytics" />
