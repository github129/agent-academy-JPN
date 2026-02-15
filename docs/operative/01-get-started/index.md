---
prev:
  text: 'Operative Overview'
  link: '/operative'
next:
  text: 'Authoring Agent Instructions'
  link: '/operative/02-agent-instructions'
---

# 🚨 ミッション 01: Hiring Agent を使い始める

## 🕵️‍♂️ コードネーム: `OPERATION TALENT SCOUT`

> **⏱️ 作戦時間:** `~45分`

## 🎯 ミッション概要

エージェント、ようこそ。最初の任務は **Operation Talent Scout** です。これは、組織が優秀な人材を発見し採用する方法を変革する AI を活用した採用システムの基盤インフラを構築するミッションです。

あなたのミッションは、Microsoft Copilot Studio を使用して包括的な採用管理システムを導入および構成することです。必要なデータ構造をすべて含む事前構築されたソリューションをインポートし、最初の AI エージェントである **Hiring Agent** を作成します。このエージェントは、今後のすべての採用業務の中心的なオーケストレーターとして機能します。

この初期導入により、Agent Academy Operative コース全体を通じて強化していくソリューションが確立されます。これは、後続のミッションで専門エージェントのネットワーク全体を構築するための基盤となる作戦拠点と考えてください。

## 🔎 目標

このミッションでは、次のことを学びます:

1. シナリオについて理解し、採用自動化の課題とソリューションに関する包括的な知識を習得する
1. 採用管理システムの基本要素を正常にインポートして構成する方法
1. Agent Academy Operative として構築するシナリオの出発点となる採用エージェントを構築する方法

## 🔍 前提条件

このミッションを開始する前に、次のものが必要です:

- Copilot Studio ライセンス
- Microsoft Power Platform 環境へのアクセス
- ソリューションとエージェントを作成するための管理者権限

> [!TIP] 前提条件のヘルプ:
> Copilot Studio ライセンスの取得についてサポートが必要な場合は、Power Platform 環境と Copilot Studio トライアルのセットアップ手順を説明している [Recruit Course Setup lab](./../../recruit/00-course-setup/index.md) を参照してください。

## 🏢 採用自動化シナリオの理解

このシナリオでは、企業が Microsoft Copilot Studio を最大限に活用して採用プロセスを改善し自動化する方法を示します。履歴書のレビュー、職務の推奨、面接資料の準備、候補者の評価などのタスクを処理するために連携するエージェントのシステムを紹介します。

### ビジネス価値

このソリューションは、次の方法で HR チームの時間を節約し、より良い意思決定を支援します:

- メールで受信した履歴書を自動的に処理する
- 候補者のプロファイルに基づいて適切な職務を提案する
- 各候補者に合わせた求人応募と面接ガイドを作成する
- 組み込みの安全性とモデレーション機能により、公正でコンプライアンスに準拠した採用慣行を保証する
- フィードバックを収集してソリューションを改善する

### 仕組み

- 中央の **Hiring Agent** がプロセスを調整し、Microsoft Dataverse にデータを保存します
- **Application Intake Agent** が履歴書を読み取り、求人応募を作成します
- **Interview Prep Agent** が候補者の経歴に基づいて面接の質問と資料を生成します
- システムはデモ Web サイトに公開でき、関係者がやり取りできるようになります

このシナリオは、透明性、公平性、効率性を維持しながら、AI を活用した自動化を使用して採用ワークフローを近代化しようとしている組織に最適です。

## 🧪 ラボ 1: Hiring Agent のセットアップ

このハンズオンラボでは、採用自動化システムの基盤を確立します。まず、候補者、求人ポジション、採用ワークフローを管理するために必要なすべての Dataverse テーブルとデータ構造を含む事前構成されたソリューションをインポートします。次に、これらのテーブルにサンプルデータを入力します。これにより、このモジュール全体を通じて学習をサポートし、テストのための現実的なシナリオを提供します。最後に、Copilot Studio で Hiring Agent を作成し、今後のミッションで追加するすべての機能の基盤となる基本的な会話インターフェイスをセットアップします。

### 🧪 ラボ 1.1: ソリューションのインポート

1. **[Copilot Studio](https://copilotstudio.microsoft.com)** に移動します
1. 左側のナビゲーションで **...** を選択し、**Solutions** を選択します

    ![Solutions tab](./assets/01-solutionstab.png)

1. 上部の **Import Solution** ボタンを選択します

    ![Import Solution](./assets/01-importsolution.png)

1. 準備されたソリューションを **[ダウンロード](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/operative/01-get-started/assets/Operative_1_0_0_0.zip)** します
1. **Browse** を選択し、前の手順でダウンロードしたソリューションを選択します
1. **Next** を選択します

    ![Browse Solution](./assets/01-nextsolution.png)

1. **Import** を選択します

    ![Import Solution](./assets/01-import.png)

    > [!NOTE]
    > 成功すると、完了時に次のメッセージが表示された緑色の通知バーが表示されます: "Solution "Operative" imported successfully."

1. "imported successfully" メッセージが表示されたら、ソリューションリストでソリューションの表示名 (`Operative`) を選択して、インポートした内容を確認します。

![Open Solution](./assets/01-selectsolution.png)

ソリューションを確認し、次のコンポーネントがインポートされていることを確認します:

![Imported tables](./assets/components.png)

| Display Name | Type | Description |
| ----------- | ---- | ----------- |
| Candidate | Table | 候補者情報 |
| Evaluation Criteria | Table | 職務の評価基準 |
| Hiring Hub | Model-Driven App | 採用プロセスを管理するためのアプリケーション |
| Hiring Hub | Site Map | Hiring Hub アプリのナビゲーション構造 |
| Job Application | Table | 求人応募 |
| Job Role | Table | 職務 |
| Resume | Table | 候補者の履歴書 |

このラボの最後のタスクとして、ページ上部の **Publish all customizations** ボタンを選択します。

![Publish Customizations](./assets/01-pubcustomizations.png)

### 🧪 ラボ 1.2: サンプルデータのインポート

このラボでは、ラボ 1.1 でインポートしたテーブルの一部にサンプルデータを追加します。

#### インポートするファイルのダウンロード

1. 評価基準の CSV ファイルを **[ダウンロード](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/operative/01-get-started/assets/evaluation-criteria.csv)** します
1. 職務の CSV ファイルを **[ダウンロード](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/operative/01-get-started/assets/job-roles.csv)** します

#### Job Role サンプルデータのインポート

1. 前のラボでインポートしたソリューションに戻ります
1. 行の前のチェックマークを選択して **Hiring Hub** Model-Driven App を選択します
1. 上部の **Play** ボタンを選択します

    ![Play App](./assets/01-playhiringhubapp.png)

    > [!WARNING]
    > 再度ログインするよう求められる場合があります。必ずログインしてください。その後、Hiring Hub アプリが表示されます。

1. 左側のナビゲーションで **Job Roles** を選択します
1. コマンドバーの **More** アイコン(縦に並んだ3つのドット)を選択します
1. *Import from Excel* の横にある **右矢印** を選択します

    ![Import from Excel](./assets/import-from-excel.png)

1. **Import from CSV** を選択します

    ![Import from CSV](./assets/import-from-csv.png)

1. **Choose File** ボタンを選択し、ダウンロードした **job-roles.csv** ファイルを選択して、**Open** を選択します
1. **Next** を選択します
1. 次のステップはそのままにして、**Review Mapping** を選択します

    ![Review mapping](./assets/import-from-csv-job-roles.png)

1. マッピングが正しいことを確認し、**Finish Import** を選択します

    > [!NOTE]
    > これによりインポートが開始され、進行状況を追跡するか、**Done** を選択してプロセスをすぐに終了できます

1. **Done** を選択します

これには少し時間がかかる場合がありますが、**Refresh** ボタンを押して、インポートが成功したかどうかを確認できます。

![Job roles import successful](./assets/job-roles-import-successful.png)

#### Evaluation Criteria サンプルデータのインポート

1. 左側のナビゲーションで **Evaluation Criteria** を選択します
1. コマンドバーの **More** アイコン(縦に並んだ3つのドット)を選択します
1. *Import from Excel* の横にある **右矢印** を選択します

    ![Import from Excel](./assets/import-from-excel.png)

1. **Import from CSV** を選択します

    ![Import from CSV](./assets/import-from-csv.png)

1. **Choose File** ボタンを選択し、ダウンロードした **evaluation-criteria.csv** ファイルを選択して、**Open** を選択します
1. **Next** を選択します
1. 次のステップはそのままにして、**Review Mapping** を選択します

    ![Review mapping](./assets/import-from-csv-evaluation-criteria.png)

1. ここでマッピングのためにもう少し作業が必要です。Job Role フィールドの横にある虫眼鏡(🔎アイコン)を選択します

    ![Job Role](./assets/01-jobrolemag.png)

1. ここで **Job Title** が選択されていることを確認し、選択されていない場合は追加します
1. **OK** を選択します

    ![Job Title](./assets/01-jobtitle.png)

1. 残りのマッピングも正しいことを確認し、**Finish Import** を選択します

    > [!NOTE]
    > これにより再度インポートが開始され、進行状況を追跡するか、**Done** を選択してプロセスをすぐに終了できます

1. **Done** を選択します

これには少し時間がかかる場合がありますが、**Refresh** ボタンを押して、インポートが成功したかどうかを確認できます。

![Evaluation Criteria import successful](./assets/evaluation-criteria-import-successful.png)

### 🧪 ラボ 1.3: Hiring Agent の作成

前提条件のセットアップが完了したので、実際の作業の時間です! まず Hiring Agent を追加しましょう!

1. **[Copilot Studio](https://copilotstudio.microsoft.com)** に移動し、ソリューションとデータをインポートしたのと同じ環境にいることを確認します
1. 左側のナビゲーションで **Agents** を選択します

    ![Agent Tab](./assets/01-agenttab.png)

1. *Create blank agent* の横にあるシェブロンダウンアイコン(下矢印)を選択し、**Advanced create** を選択します

    ![New Agent](./assets/01-newagent.png)

1. *solution* には、**Operative**(インポートしたソリューション)を選択します
1. *schema name* には、*ppa_* プレフィックスの後ろに **hiringagent** を入力します

    ![Agent settings](./assets/01-agentsettings.png)

1. **Confirm and create** を選択します

    これにより、*Operative* ソリューションにエージェントが作成されます。*Agent 1* という名前のエージェントが作成されます。これはあまり有用な名前ではないので、変更しましょう!

1. 上部の *Details* カードで **Edit** を選択します
1. **Name** には、次のように入力します:

    ```text
    Hiring Agent
    ```

1. **Description** には、次のように入力します:

    ```text
    Central orchestrator for all hiring activities
    ```

    ![Configuration](./assets/01-editdetails.png)

1. **Save** を選択してエージェントを保存します(変更が表示されるまでに時間がかかる場合があります)

このエージェントは、Operative コースの他のミッションで使用します!

## 🎉 ミッション完了

ミッション 01 が完了しました! これで次のスキルを習得しました:

✅ **シナリオの理解**: 採用自動化の課題と構築するソリューションに関する包括的な知識
✅ **ソリューションのデプロイ**: 採用管理システムの構成要素の正常なインポートと構成
✅ **エージェントの作成**: Agent Academy Operative として構築するシナリオの出発点となる採用エージェントの構築

次は [ミッション 02](../02-agent-instructions/index.md): エージェント指示です

## 📚 戦術リソース

📖 [Microsoft Copilot Studio - エージェントの作成](https://learn.microsoft.com/microsoft-copilot-studio/authoring-first-bot)
📖 [Microsoft Dataverse ドキュメント](https://learn.microsoft.com/power-apps/maker/data-platform)

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/operative/01-get-started" alt="Analytics" />
