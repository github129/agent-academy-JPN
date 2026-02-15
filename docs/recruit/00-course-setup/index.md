---
prev:
  text: 'Recruit overview'
  link: '/recruit'
next:
  text: 'Introduction to Agents'
  link: '/recruit/01-introduction-to-agents'
---

# 🚨 ミッション 00: コースのセットアップ

## 🕵️‍♂️ コードネーム: `オペレーション デプロイメント レディ`

> **⏱️ 作戦時間:** `約30分`

## 🎯 ミッションブリーフィング

Copilot Studio エージェントのトレーニングの最初のミッションへようこそ。
最初の AI エージェントの構築を開始する前に、**本番対応の開発環境**を確立する必要があります。

このブリーフィングでは、Microsoft 365 エコシステムで正常に動作するために必要なシステム、アクセス資格情報、およびセットアップ手順について説明します。

## 🔎 目標

このミッションには以下が含まれます:

1. Microsoft 365 アカウントの取得
1. Microsoft Copilot Studio へのアクセス
1. (オプション) 本番環境への公開のための Microsoft 365 Copilot ライセンスの取得
1. 開発用の Copilot Studio 環境として開発者環境の作成
1. 後のミッションでデータソースとして使用する SharePoint サイトの作成

> [!IMPORTANT]
> **Microsoft 365、Power Platform、Copilot Studio へのアクセスをすでにお持ちですか？**
> 以下のステップ 1〜4 では、**新しいトライアル環境をゼロから作成**する方法を説明します。すでに Power Platform と Copilot Studio にアクセスできる Microsoft 365 ビジネステナントをお持ちの場合は、**[ステップ 5: 新しい SharePoint サイトの作成](#step-5-create-new-sharepoint-site)に直接スキップ**できます。ステップ 1〜4 は、これらの機能をテストするための専用トライアル環境をセットアップする場合にのみ必要です。

## 🔍 前提条件

開始する前に、以下を確認してください:

1. **職場または学校のメールアドレス**（個人の @outlook.com、@gmail.com などはサポートされていません）。
1. インターネットへのアクセスと最新のブラウザ（Edge、Chrome、または Firefox を推奨）。
1. Microsoft 365 の基本的な知識（例: Office アプリや Teams へのサインイン）。
1. (オプション) 有料ライセンスの購入を計画している場合は、クレジットカードまたは請求方法。

---

## 🧪 トライアル環境のセットアップ（ステップ 1〜4）

## ステップ 1: Microsoft 365 アカウントの取得

Copilot Studio は Microsoft 365 内にあるため、アクセスには Microsoft 365 アカウントが必要です。既存のアカウントがある場合はそれを使用するか、次の手順に従って適切なライセンスを取得してください:

1. **Microsoft 365 Business サブスクリプションの有料版を取得**
   1. [Microsoft 365 ビジネスプランと価格のページ](https://www.microsoft.com/microsoft-365/business/microsoft-365-plans-and-pricing)にアクセスします
   1. 開始するための最も安価なオプションは、Microsoft 365 Business Basic プランです。`無料で試す`を選択し、ガイド付きフォームに従ってサブスクリプションとアカウントの詳細、および支払い情報を入力します。
   ![Microsoft 365 サインアップ](./images/m365-freetrial.png)
   1. 新しいアカウントを作成したら、ログインします。

> [!TIP]
> エージェントを Microsoft 365 Copilot Chat に公開したり、組織のデータ（SharePoint、OneDrive、Dataverse）に接続する場合は、Microsoft 365 Copilot ライセンスが必要です。これはアドオンライセンスで、詳細は[ライセンスサイト](https://www.microsoft.com/microsoft-365/copilot#plans)で確認できます。

## ステップ 2: Copilot Studio トライアルの開始

Microsoft 365 テナントを取得したら、Copilot Studio へのアクセスを取得する必要があります。次の手順に従って、30 日間の無料トライアルを開始できます:

1. [aka.ms/TryCopilotStudio](https://aka.ms/TryCopilotStudio)にアクセスします。
1. 前のステップで設定した新しいアカウントのメールアドレスを入力し、`次へ`を選択します。

    ![Microsoft 365 サインアップ](./images/mcs-trial-screen.png)

1. アカウントが認識されます。`サインイン`を選択します。

    ![Microsoft 365 サインアップ](./images/mcs-trial-signin.png)

1. `無料トライアルを開始`を選択します。

    ![Microsoft 365 サインアップ](./images/mcs-start-trial.png)

> [!INFO] トライアルに関する注意事項
>
> 1. 無料トライアルでは、**Copilot Studio の全機能**が提供されます。
> 1. トライアルの有効期限に関するメール通知が届きます。トライアルは 30 日単位で延長できます（エージェントランタイムで最大 90 日間）。
> 1. テナント管理者がセルフサービスのサインアップを無効にしている場合、エラーが表示されます。Microsoft 365 管理者に連絡して再度有効にしてもらってください。

## ステップ 3: 新しい開発者環境の作成

### Power Apps Developer Plan へのサインアップ

ステップ 1 と同じ Microsoft 365 テナントを使用して、Power Apps Developer Plan にサインアップし、Copilot Studio で構築およびテストするための無料の開発環境を作成します。

1. [Power Apps Developer Plan ウェブサイト](https://aka.ms/PowerAppsDevPlan)でサインアップします。

    - メールアドレスを入力します
    - チェックボックスにチェックを入れます
    - **無料で開始**を選択します

    ![Power Apps Developer Plan へのサインアップ](images/0.3_01_SignUp.png)

1. Developer Plan にサインアップすると、[Power Apps](https://make.powerapps.com/) にリダイレクトされます。環境には、例えば **Adele Vance's environment** のように、あなたの名前が使用されます。その名前の環境がすでに存在する場合、新しい開発者環境は **Adele Vance's (1)** environment という名前になります。

    ラボを完了する際には、Copilot Studio でこの開発者環境を使用してください。

> [!NOTE]
> ステップ 1 で作成せずに既存の Microsoft 365 アカウントを使用している場合（例: 職場組織の自分のアカウントを使用している場合）、IT 管理者（または同等の権限を持つ）チームがテナント/環境を管理しており、サインアッププロセスを無効にしている可能性があります。この場合は、管理者に連絡するか、ステップ 1 に従ってテストテナントを作成してください。

## ステップ 4: Copilot Studio トライアルで公開機能を有効化

Copilot Studio トライアルは最近変更され、デフォルトではエージェントの公開が許可されていません。公開を有効にするには、Power Platform 管理センターで Copilot Studio Authors ロールに自分自身を追加する必要があります。

まず、公開できるようにしたいすべてのユーザーを含むセキュリティグループが必要です。これが Copilot Studio Authors ロールに関連付けられます。

1. [admin.cloud.microsoft](https://admin.cloud.microsoft)にアクセスします
1. **チームとグループ**タブを展開し、**アクティブなチームとグループ**を選択します

    ![チームとグループ](images/admin-teams-groups.png)

1. **セキュリティグループ**タブを選択し、**セキュリティグループを追加**を選択します

    ![セキュリティグループ](images/admin-securitygroup-tab.png)

1. セキュリティグループに **AgentCreators** のような名前を付け、**次へ**ボタンを選択します。

    ![セキュリティグループ名](images/admin-securitygroup-name.png)

1. 名前を確認し、**グループを作成**を選択します

    ![グループを作成](images/admin-creategroup.png)

1. リストから新しく作成したセキュリティグループを選択します

    ![グループを選択](images/admin-selectgroup.png)

1. **メンバー**タブを選択し、**すべて表示してメンバーを管理**を選択します

    ![メンバーを追加](images/admin-viewmembers.png)

1. **メンバーを追加**を選択します

    ![メンバーを追加](images/admin-addmember.png)

1. リストから自分の名前を選択し、**追加**をクリックし、もう一度**追加**をクリックします

    ![自分を選択](images/admin-selectname.png)

1. **admin.powerplatform.com**にアクセスします
1. **管理**タブを選択します

    ![管理](images/pp-admin-managetab.png)

1. **テナント設定**タブを選択します

    ![テナント設定](images/pp-admin-tenantsettings.png)

1. **copilot studio authors**オプションを選択します

    ![Authors](images/pp-authors.png)

1. **鉛筆アイコン**を選択します

    ![鉛筆](images/pp-pencil.png)

1. リストからセキュリティグループを選択し、**完了**をクリックします

    ![セキュリティグループを選択](images/pp-securitygroup.png)

1. セキュリティグループが表示されていることを確認し、**保存**をクリックします

    ![保存](images/pp-save.png)

---

## 🔧 必須セットアップ（全員）

トライアルまたは既存の環境を使用しているかどうかにかかわらず、次の手順が必要です。

## ステップ 5: 新しい SharePoint サイトの作成

新しい SharePoint サイトを作成する必要があります。これは[レッスン 06](../06-create-agent-from-conversation/index.md#62-add-an-internal-knowledge-source-using-a-sharepoint-site)で使用されます。

1. Microsoft Copilot Studio の左上にあるワッフルアイコンを選択してメニューを表示します。メニューから SharePoint を選択します。

    ![SharePoint を選択](images/0.4_01_SelectSharePoint.png)

1. SharePoint が読み込まれます。**+ サイトを作成**を選択して、新しい SharePoint サイトを作成します。

    ![サイトを作成](images/0.4_02_CreateSite.png)

1. 新しい SharePoint サイトの作成をガイドするダイアログが表示されます。**チームサイト**を選択します。

    ![チームサイト](images/0.4_03_SelectTeamOrCommunicationSite.png)

1. 次のステップでは、デフォルトで Microsoft テンプレートのリストが読み込まれます。下にスクロールして、**IT ヘルプデスク**テンプレートを選択します。

    ![IT ヘルプデスクテンプレート](images/0.4_04_SelectITHelpDeskTemplate.png)

1. **テンプレートを使用**を選択して、IT ヘルプデスクテンプレートを使用して新しい SharePoint サイトを作成します。

    ![テンプレートを使用](images/0.4_05_SelectUseTemplate.png)

1. サイトの情報を入力します。以下は例です:

    | フィールド | 値 |
    | --- | --- |
    | サイト名 | Contoso IT |
    | サイトの説明 | Copilot Studio for Beginners |
    | サイトアドレス | ContosoIT |

    ![サイト情報](images/0.4_06_SiteDetails.png)

1. 最後のステップでは、SharePoint サイトの言語を選択できます。デフォルトは**英語**です。言語を**英語**のままにして、**サイトを作成**を選択します。

    ![言語とその他のオプション](images/0.4_07_LanguageOtherOptions.png)

1. SharePoint サイトは次の数秒間プロビジョニングされます。その間、**メンバーを追加**フィールドにメールアドレスを入力して、サイトに他のユーザーを追加することもできます。完了したら、**完了**を選択します。

    ![完了を選択](images/0.4_08_SelectFinish.png)

1. 次に SharePoint サイトのホームページが読み込まれます。SharePoint サイトの URL を**コピー**します。

1. このテンプレートは、さまざまな IT ポリシーに関するサンプルデータを含むページと、2 つのサンプルリスト（チケットとデバイス）を提供します。

### Devices SharePoint リストの使用

ミッション 07 では **Devices** リストを使用します。

### 新しい列の追加

リストの右端までスクロールし、**+ 列を追加**ボタンを選択します。**ハイパーリンク**タイプを選択し、列名として**Image**を入力し、追加を選択します。

### Devices SharePoint リストにサンプルデータを作成

このリストに少なくとも 4 つのサンプルデータ項目を入力し、このリストに 1 つの追加列を追加する必要があります。

サンプルデータを追加する際は、次のフィールドが入力されていることを確認してください:

- Device photo - [device images フォルダ](https://github.com/microsoft/agent-academy/tree/main/docs/recruit/00-course-setup/images/device-images)の画像を使用します
- Title
- Status
- Manufacturer
- Model
- Asset Type
- Color
- Serial Number
- Purchase Date
- Purchase Price,
- Order #
- Image - 次のリンクを使用します

| デバイス | URL |
| ------ | --- |
| Surface Laptop 13 | [https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Laptop-13.png](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Laptop-13.png) |
| Surface Laptop 15 | [https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Laptop-15.png](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Laptop-15.png) |
| Surface Pro | [https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Pro-12.png](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Pro-12.png) |
| Surface Studio | [https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Studio.png](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Studio.png) |

## ✅ ミッション完了

以下を正常に完了しました:

- Microsoft 365 開発環境のセットアップ
- Copilot Studio トライアルの有効化
- エージェントのグラウンディング用 SharePoint サイトの作成
- 将来のミッションで使用するための Devices リストの入力

[レッスン 01](../01-introduction-to-agents/index.md)で**リクルートレベルのエージェントトレーニング**を開始する準備が整いました。

<!-- markdownlint-disable-next-line MD033 -->
<img src="https://m365-visitor-stats.azurewebsites.net/agent-academy/recruit/00-course-setup" alt="Analytics" />
