
# 接続されたエージェントの図

```mermaid
---
config:
  layout: elk
  look: neo
---
flowchart TB
 subgraph People["人々"]
    direction TB
        HiringManager["採用マネージャー"]
        Interviewers["面接官"]
  end
 subgraph Agents["エージェント"]
    direction LR
        ApplicationIntakeAgent["応募受付エージェント<br>(子)"]
        InterviewAgent["面接エージェント<br>(接続)"]
        HRAgent["HR エージェント"]
  end
    HiringManager -- 履歴書をアップロード --> HRAgent
    HRAgent -- 履歴書のアップロード、候補者の作成、職種とのマッチング --> ApplicationIntakeAgent
    ApplicationIntakeAgent -- 履歴書の作成、候補者の更新/挿入、応募の作成 --> Dataverse["Dataverse"]
    ApplicationIntakeAgent -- ファイル列に履歴書ファイルを保存 --> Dataverse
    HiringManager -- サマリーを依頼 --> HRAgent
    Interviewers -- 面接パックを依頼 --> HRAgent
    HRAgent -- 面接パックの生成とデータの要約 --> InterviewAgent
    InterviewAgent -- すべての候補者、履歴書、職種、評価基準データを読み取り --> Dataverse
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
