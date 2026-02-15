# データインポート手順

モジュール 2 以降のスターターソリューションをインポートする場合は、次の手順に従って、必要なサンプルデータがソリューションに読み込まれていることを確認してください。

---

## 🧪 ラボ 1.2: サンプルデータのインポート

このラボでは、スターターソリューションでインポートしたテーブルの一部にサンプルデータを追加します。

### インポートするファイルのダウンロード

1. 評価基準の CSV ファイルを **[ダウンロード](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/operative/01-get-started/assets/evaluation-criteria.csv)** します
1. 職務の CSV ファイルを **[ダウンロード](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/operative/01-get-started/assets/job-roles.csv)** します

#### Job Role サンプルデータのインポート

1. インポートしたソリューションに戻ります
1. 行の前のチェックマークを選択して **Hiring Hub** Model-Driven App を選択します
1. 上部の **Play** ボタンを選択します

![Play App](./assets/01-playhiringhubapp.png)

    !!! warning
        再度ログインするよう求められる場合があります。必ずログインしてください。その後、Hiring Hub アプリが表示されます。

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

    !!! info
        これによりインポートが開始され、進行状況を追跡するか、**Done** を選択してプロセスをすぐに終了できます

1. **Done** を選択します

これには少し時間がかかる場合がありますが、**Refresh** ボタンを押して、インポートが成功したかどうかを確認できます。

![Job roles import successful](./assets/job-roles-import-successful.png)

### Evaluation Criteria サンプルデータのインポート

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

    !!! info
        これにより再度インポートが開始され、進行状況を追跡するか、**Done** を選択してプロセスをすぐに終了できます

1. **Done** を選択します

これには少し時間がかかる場合がありますが、**Refresh** ボタンを押して、インポートが成功したかどうかを確認できます。

![Evaluation Criteria import successful](./assets/evaluation-criteria-import-successful.png)

ミッションに戻ってラボを完了してください。

---
