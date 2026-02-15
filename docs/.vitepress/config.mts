import { defineConfig } from "vitepress";
import { mermaidPlugin } from "./plugins/vitepress-mermaid";

export default defineConfig({
  title: "エージェント アカデミー",
  base: "/agent-academy/",
  head: [
    ["link", { rel: "icon", href: "/logo.png" }],
    [
      "script",
      { text: "text/javascript" },
      `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "u32wbf0qvv");`,
    ],
  ],
  description:
    "Copilot Studio エージェント アカデミーへようこそ。Copilot Studio でエージェントを構築するための厳選されたレッスンです。",
  themeConfig: {
    logo: "/logo.png",
    nav: [
      { text: "ホーム", link: "/" },
      { text: "チーム紹介", link: "/our-team/" },
      {
        text: "初級（Recruit）",
        items: [
          { text: "概要", link: "/recruit/" },
          { text: "コース設定", link: "/recruit/00-course-setup/" },
          {
            text: "エージェント入門",
            link: "/recruit/01-introduction-to-agents/",
          },
          {
            text: "Copilot Studio の基礎",
            link: "/recruit/02-copilot-studio-fundamentals/",
          },
          {
            text: "Microsoft 365 Copilot 用の宣言型エージェントを作成する",
            link: "/recruit/03-create-a-declarative-agent-for-M365Copilot/",
          },
          {
            text: "ソリューションの作成",
            link: "/recruit/04-creating-a-solution/",
          },
          {
            text: "事前構築されたエージェントの使用",
            link: "/recruit/05-using-prebuilt-agents/",
          },
          {
            text: "会話からエージェントを作成する",
            link: "/recruit/06-create-agent-from-conversation/",
          },
          {
            text: "トリガー付きの新しいトピックを追加する",
            link: "/recruit/07-add-new-topic-with-trigger/",
          },
          {
            text: "アダプティブ カードの追加",
            link: "/recruit/08-add-adaptive-card/",
          },
          {
            text: "エージェント フローの追加",
            link: "/recruit/09-add-an-agent-flow/",
          },
          {
            text: "イベント トリガーの追加",
            link: "/recruit/10-add-event-triggers/",
          },
          {
            text: "エージェントの公開",
            link: "/recruit/11-publish-your-agent/",
          },
          {
            text: "ライセンスについて",
            link: "/recruit/12-understanding-licensing/",
          },
          {
            text: "初級コース完了バッジ",
            link: "/recruit/course-completion-badges-recruit/",
          },
        ],
      },
      {
        text: "中級（Operative）",
        items: [
          { text: "概要", link: "/operative/" },
          {
            text: "採用エージェントを始める",
            link: "/operative/01-get-started/",
          },
          {
            text: "エージェント指示の作成",
            link: "/operative/02-agent-instructions/",
          },
          {
            text: "接続されたエージェントでマルチエージェント対応にする",
            link: "/operative/03-multi-agent/",
          },
          {
            text: "トリガーでエージェントを自動化する",
            link: "/operative/04-automate-triggers/",
          },
          {
            text: "エージェント モデルについて",
            link: "/operative/05-model-selection/",
          },
          {
            text: "コンテンツ モデレーションと AI 安全性の基本",
            link: "/operative/06-ai-safety/",
          },
          {
            text: "マルチモーダル プロンプトで履歴書の内容を抽出する",
            link: "/operative/07-multimodal-prompts/",
          },
          {
            text: "プロンプト - Dataverse グラウンディング",
            link: "/operative/08-dataverse-grounding/",
          },
          {
            text: "面接準備ドキュメントの生成",
            link: "/operative/09-document-generation/",
          },
          {
            text: "MCP サーバーとの統合",
            link: "/operative/10-mcp/",
          },
          {
            text: "アダプティブ カードでユーザー フィードバックを取得する",
            link: "/operative/11-obtain-user-feedback/",
          },
          {
            text: "中級コース完了バッジ",
            link: "/operative/course-completion-badges-operative",
          },
        ],
      },
      { text: "上級（Commander）（近日公開）", link: "/commander/" },
      { text: "特殊作戦（Special Ops）（近日公開）", link: "/special-ops/" },
    ],

    sidebar: [
      { text: "ホーム", link: "/" },
      { text: "チーム紹介", link: "/our-team/" },
      {
        text: "初級（Recruit）",
        collapsed: true,
        items: [
          {
            text: "概要",
            link: "/recruit/",
          },
          {
            text: "コース設定",
            link: "/recruit/00-course-setup/",
          },
          {
            text: "エージェント入門",
            link: "/recruit/01-introduction-to-agents/",
          },
          {
            text: "Copilot Studio の基礎",
            link: "/recruit/02-copilot-studio-fundamentals/",
          },
          {
            text: "Microsoft 365 Copilot 用の宣言型エージェントを作成する",
            link: "/recruit/03-create-a-declarative-agent-for-M365Copilot/",
          },
          {
            text: "ソリューションの作成",
            link: "/recruit/04-creating-a-solution/",
          },
          {
            text: "事前構築されたエージェントの使用",
            link: "/recruit/05-using-prebuilt-agents/",
          },
          {
            text: "会話からエージェントを作成する",
            link: "/recruit/06-create-agent-from-conversation/",
          },
          {
            text: "トリガー付きの新しいトピックを追加する",
            link: "/recruit/07-add-new-topic-with-trigger/",
          },
          {
            text: "アダプティブ カードの追加",
            link: "/recruit/08-add-adaptive-card/",
          },
          {
            text: "エージェント フローの追加",
            link: "/recruit/09-add-an-agent-flow/",
          },
          {
            text: "イベント トリガーの追加",
            link: "/recruit/10-add-event-triggers/",
          },
          {
            text: "エージェントの公開",
            link: "/recruit/11-publish-your-agent/",
          },
          {
            text: "ライセンスについて",
            link: "/recruit/12-understanding-licensing/",
          },
          {
            text: "初級コース完了バッジ",
            link: "/recruit/course-completion-badges-recruit/",
          },
        ],
      },
      {
        text: "中級（Operative）",
        collapsed: true,
        items: [
          { text: "概要", link: "/operative/" },
          {
            text: "採用エージェントを始める",
            link: "/operative/01-get-started/",
          },
          {
            text: "エージェント指示の作成",
            link: "/operative/02-agent-instructions/",
          },
          {
            text: "接続されたエージェントでマルチエージェント対応にする",
            link: "/operative/03-multi-agent/",
          },
          {
            text: "トリガーでエージェントを自動化する",
            link: "/operative/04-automate-triggers/",
          },
          {
            text: "エージェント モデルについて",
            link: "/operative/05-model-selection/",
          },
          {
            text: "コンテンツ モデレーションと AI 安全性の基本",
            link: "/operative/06-ai-safety/",
          },
          {
            text: "マルチモーダル プロンプトで履歴書の内容を抽出する",
            link: "/operative/07-multimodal-prompts/",
          },
          {
            text: "プロンプト - Dataverse グラウンディング",
            link: "/operative/08-dataverse-grounding/",
          },
          {
            text: "面接準備ドキュメントの生成",
            link: "/operative/09-document-generation/",
          },
          {
            text: "MCP サーバーとの統合",
            link: "/operative/10-mcp/",
          },
          {
            text: "アダプティブ カードでユーザー フィードバックを取得する",
            link: "/operative/11-obtain-user-feedback/",
          },
          {
            text: "中級コース完了バッジ",
            link: "/operative/course-completion-badges-operative",
          },
        ],
      },
      { text: "上級（Commander）（近日公開）", link: "/commander/" },
      { text: "特殊作戦（Special Ops）（近日公開）", link: "/special-ops/" },
    ],
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/microsoft/agent-academy/",
      },
    ],
  },
  markdown: {
    config: (md) => {
      md.use(mermaidPlugin);
    },
  },
});
