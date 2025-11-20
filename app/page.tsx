const tasks = [
  "取引先アカウントを新規登録する",
  "取引先アカウント情報を更新する",
  "請求先担当者を追加する",
  "請求先担当者の通知権限を変更する",
  "取引先との契約を作成する",
  "契約条件を改訂する",
  "契約に紐づくサブスクリプションを設定する",
  "サブスクリプションのプランを変更する",
  "課金対象となる使用量を取り込む",
  "サブスクリプションの使用量を調整する",
  "請求書を生成する",
  "請求書の承認ステータスを更新する",
  "請求書を取引先に送付する",
  "請求書行を調整する",
  "支払いを登録する",
  "支払いを請求書に割り当てる",
  "返金を実行する",
  "滞留請求を監視する",
  "与信メモを発行する",
  "与信メモを既存請求書に適用する",
  "税率ルールを設定する",
  "税率を更新する",
  "レポートをスケジュールする",
  "レポートをエクスポートする",
  "ユーザーアカウントを招待する",
  "ユーザー権限を更新する",
  "通知ポリシーを設定する",
  "外部連携エンドポイントを接続する",
  "外部連携を手動で同期する"
] as const;

const nounGroups = [
  {
    category: "取引先・契約管理",
    terms: [
      "取引先アカウント",
      "請求先担当者",
      "契約",
      "サブスクリプション",
      "使用量",
      "外部連携エンドポイント"
    ]
  },
  {
    category: "請求・決済管理",
    terms: [
      "請求書",
      "請求書行",
      "支払い",
      "与信メモ",
      "滞留請求",
      "返金"
    ]
  },
  {
    category: "課税・会計管理",
    terms: ["税率ルール", "課税対象", "レポート", "エクスポートファイル"]
  },
  {
    category: "運用・制御",
    terms: ["ユーザーアカウント", "権限ロール", "通知ポリシー", "承認ステータス"]
  }
] as const;

const relationships = [
  {
    pair: "取引先アカウント ↔ 契約",
    multiplicity: "1 対 多",
    rationale:
      "取引先アカウントは複数契約を保持するが契約は単一取引先にのみ属する"
  },
  {
    pair: "契約 ↔ サブスクリプション",
    multiplicity: "1 対 多",
    rationale:
      "契約は複数サブスクリプションを束ね、サブスクリプションは単一契約に紐づく"
  },
  {
    pair: "サブスクリプション ↔ 使用量",
    multiplicity: "1 対 多",
    rationale:
      "各サブスクリプションに複数の期間別使用量が記録される"
  },
  {
    pair: "サブスクリプション ↔ 請求書行",
    multiplicity: "1 対 多",
    rationale:
      "サブスクリプションは請求期間ごとに複数の請求書行を生成する"
  },
  {
    pair: "請求書 ↔ 請求書行",
    multiplicity: "1 対 多",
    rationale: "請求書は明細単位で複数行を保持する"
  },
  {
    pair: "請求書 ↔ 支払い",
    multiplicity: "多 対 多",
    rationale:
      "1件の支払いが複数請求書へ配分され、1件の請求書も複数支払いを受け取る"
  },
  {
    pair: "請求書 ↔ 与信メモ",
    multiplicity: "1 対 多",
    rationale:
      "請求書は複数の与信メモ調整を受けるが、与信メモは単一請求書に適用される"
  },
  {
    pair: "請求書行 ↔ 税率ルール",
    multiplicity: "多 対 多",
    rationale:
      "請求書行は複数税率を組み合わせ、税率ルールは複数行へ適用される"
  },
  {
    pair: "取引先アカウント ↔ 請求先担当者",
    multiplicity: "1 対 多",
    rationale:
      "各取引先に複数担当者が存在し、担当者は単一取引先へ属する"
  },
  {
    pair: "ユーザーアカウント ↔ 権限ロール",
    multiplicity: "多 対 多",
    rationale:
      "ユーザーは複数ロールを保持でき、ロールは複数ユーザーへ割り当てられる"
  },
  {
    pair: "通知ポリシー ↔ 取引先アカウント",
    multiplicity: "多 対 多",
    rationale:
      "通知ポリシーは複数取引先へ適用でき、取引先も複数ポリシーを持つ"
  },
  {
    pair: "外部連携エンドポイント ↔ 使用量",
    multiplicity: "1 対 多",
    rationale:
      "外部連携エンドポイントは複数使用量レコードを取り込み、各レコードは単一エンドポイント由来"
  },
  {
    pair: "レポート ↔ 取引先アカウント",
    multiplicity: "多 対 多",
    rationale:
      "レポートは複数取引先をカバーし、取引先は複数レポート内で参照される"
  }
] as const;

const objects = [
  {
    name: "取引先アカウント",
    definition:
      "請求対象企業の請求管理全体を束ねる主体を指す。法人ごとの与信と請求オペレーションの単位。",
    properties: [
      "アカウントID",
      "法人名",
      "請求グループ",
      "支払条件",
      "ステータス",
      "担当ユーザー"
    ],
    actions: [
      "アカウント登録",
      "プロファイル更新",
      "与信判定更新",
      "取引停止"
    ]
  },
  {
    name: "請求先担当者",
    definition:
      "取引先アカウントに紐づき請求関連の通知と承認を実行する人物情報。",
    properties: [
      "担当者ID",
      "氏名",
      "メール",
      "電話番号",
      "通知チャンネル",
      "アクセス権限"
    ],
    actions: [
      "担当者追加",
      "連絡先更新",
      "主担当設定",
      "アクセス停止"
    ]
  },
  {
    name: "契約",
    definition:
      "取引先アカウントとサービス提供者の間で締結される料金条件の集合。",
    properties: [
      "契約ID",
      "契約名称",
      "契約期間",
      "更新方針",
      "契約金額",
      "契約ステータス"
    ],
    actions: ["契約作成", "契約改訂", "契約有効化", "契約終了"]
  },
  {
    name: "サブスクリプション",
    definition:
      "契約内で継続課金される製品やプランを表す反復課金単位。",
    properties: [
      "サブスクリプションID",
      "製品カタログID",
      "課金サイクル",
      "単価モデル",
      "数量上限",
      "課金ステータス"
    ],
    actions: [
      "サブスクリプション設定",
      "数量調整",
      "プラン切替",
      "一時停止"
    ]
  },
  {
    name: "使用量",
    definition:
      "使用量課金プランに基づき期間単位で収集される計測レコード。",
    properties: [
      "使用量ID",
      "計測指標",
      "計測期間",
      "数量",
      "取得元",
      "ロック状態"
    ],
    actions: ["使用量取込", "使用量調整", "使用量ロック", "使用量出力"]
  },
  {
    name: "請求書",
    definition:
      "課金期間ごとに取引先へ請求する金額と支払条件の公式ドキュメント。",
    properties: [
      "請求書ID",
      "請求期間",
      "発行日",
      "支払期日",
      "通貨",
      "ステータス"
    ],
    actions: ["請求書生成", "請求書承認", "請求書送付", "請求書取消"]
  },
  {
    name: "請求書行",
    definition:
      "請求書の明細行として課金対象項目および税の内訳を保持する要素。",
    properties: [
      "請求書行ID",
      "項目分類",
      "記述",
      "数量",
      "単価",
      "税率適用"
    ],
    actions: ["明細追加", "明細調整", "割引適用", "明細削除"]
  },
  {
    name: "支払い",
    definition:
      "取引先から受領した金銭取引を管理し請求書へ割り当てる決済単位。",
    properties: [
      "支払いID",
      "受領日",
      "入金方法",
      "入金金額",
      "適用額",
      "ステータス"
    ],
    actions: ["入金登録", "入金調整", "返金", "割当再計算"]
  },
  {
    name: "与信メモ",
    definition:
      "過剰請求や調整を反映するため請求金額を減額するクレジット文書。",
    properties: [
      "与信メモID",
      "発行理由",
      "発行日",
      "原請求書ID",
      "残高",
      "適用ステータス"
    ],
    actions: ["与信発行", "与信適用", "与信取消", "与信再配分"]
  },
  {
    name: "税率ルール",
    definition:
      "課税対象に対し適用する税率と条件を定義したコンプライアンス設定。",
    properties: [
      "税率ルールID",
      "管轄地域",
      "税率",
      "適用条件",
      "発効日",
      "有効ステータス"
    ],
    actions: ["税率定義", "税率改定", "適用停止", "適用割当"]
  },
  {
    name: "レポート",
    definition:
      "請求・回収状況を分析するための集計ビューおよび出力スケジュール設定。",
    properties: [
      "レポートID",
      "レポート種別",
      "対象期間",
      "フィルター条件",
      "出力形式",
      "所有者"
    ],
    actions: ["レポート作成", "レポート実行", "レポート共有", "レポート削除"]
  },
  {
    name: "ユーザーアカウント",
    definition: "システム運用者のアクセスと操作履歴を管理する主体。",
    properties: [
      "ユーザーID",
      "氏名",
      "メール",
      "役割",
      "最終ログイン",
      "状態"
    ],
    actions: ["ユーザー招待", "プロフィール更新", "権限変更", "無効化"]
  },
  {
    name: "権限ロール",
    definition:
      "ユーザーに付与する操作権限セットを抽象化したアクセス制御単位。",
    properties: [
      "ロールID",
      "ロール名称",
      "許可操作群",
      "適用範囲",
      "初期ビュー"
    ],
    actions: ["ロール定義", "権限改訂", "ロール複製", "ロール廃止"]
  },
  {
    name: "通知ポリシー",
    definition:
      "システムイベントとアラート配信条件を束ねる通知制御設定。",
    properties: [
      "ポリシーID",
      "イベント種別",
      "通知先",
      "チャンネル",
      "エスカレーション閾値",
      "有効期間"
    ],
    actions: ["ポリシー作成", "通知先更新", "ポリシー停止", "ポリシー複製"]
  },
  {
    name: "外部連携エンドポイント",
    definition:
      "外部会計・計測システムとのデータ連携パイプの接続情報。",
    properties: [
      "エンドポイントID",
      "接続名称",
      "提供元",
      "認証方式",
      "同期頻度",
      "接続状態"
    ],
    actions: ["接続登録", "資格情報更新", "同期実行", "接続停止"]
  }
] as const;

const views = objects.map((object) => {
  switch (object.name) {
    case "取引先アカウント":
      return {
        object: object.name,
        collection: {
          name: "取引先アカウント一覧",
          definition:
            "全取引先の与信状態と請求残高を俯瞰する管理用ビュー。",
          evidence:
            "入金サイクルと契約継続率の監視対象が全取引先に横断して発生する。",
          conclusion:
            "基準指標とフィルターを備えたカードテーブルレイアウトを採用する。",
          affordances: [
            "与信ステータス別フィルタリング",
            "請求残高によるソート",
            "アカウント新規作成",
            "アカウント詳細への遷移"
          ],
          navigation: "グローバルナビゲーションの「請求管理」配下に配置。"
        },
        single: {
          name: "取引先アカウント詳細",
          definition:
            "単一取引先に紐づく契約・請求・入金状況を統合して扱うビュー。",
          evidence:
            "契約管理、請求書履歴、与信調整が同一コンテキストで反復的に実行される。",
          conclusion:
            "タブで機能領域を分割したマスター詳細レイアウトを適用する。",
          affordances: [
            "契約サマリー閲覧",
            "請求書タイムライン確認",
            "担当者追加",
            "通知ポリシー割当"
          ],
          navigation: "一覧テーブルの行選択および検索結果から遷移。"
        }
      };
    case "請求先担当者":
      return {
        object: object.name,
        collection: {
          name: "請求先担当者一覧",
          definition:
            "取引先別の請求連絡先と通知設定を管理するビュー。",
          evidence:
            "担当者の連絡窓口と通知ルール整備が取引先ごとに繰り返し必要になる。",
          conclusion:
            "親アカウント別のグループ化リストで担当者管理を行う。",
          affordances: [
            "担当者の検索",
            "通知チャネル変更",
            "主担当指定",
            "担当者の無効化"
          ],
          navigation:
            "取引先詳細タブおよび運用設定セクションからアクセス可能。"
        },
        single: {
          name: "請求先担当者詳細",
          definition:
            "担当者の連絡情報と通知履歴を統合する編集ビュー。",
          evidence:
            "通知遅延や承認漏れ対応では単一担当者単位で情報が参照される。",
          conclusion:
            "フォームパネルとタイムラインを縦並びに構成する。",
          affordances: [
            "連絡先の更新",
            "通知ポリシー割当",
            "アクセス権限変更",
            "履歴参照"
          ],
          navigation: "担当者一覧のセルまたはタイムラインから遷移。"
        }
      };
    case "契約":
      return {
        object: object.name,
        collection: {
          name: "契約一覧",
          definition: "契約更新サイクルを管理する台帳ビュー。",
          evidence:
            "契約更新、解約予告への対応が複数契約を横断して発生する。",
          conclusion:
            "更新期限と契約金額を軸にしたテーブルビューを使用する。",
          affordances: [
            "更新期限フィルター",
            "契約改訂の起案",
            "契約詳細への遷移",
            "契約ステータス変更"
          ],
          navigation: "取引先詳細のタブおよびトップレベルの契約メニューに配置。"
        },
        single: {
          name: "契約詳細",
          definition:
            "契約条件、付随資料、サブスクリプション構成を管理するビュー。",
          evidence: "契約改定時に条項とサブスクリプションの整合確認が必須。",
          conclusion: "セクションカードで条項、料金表、履歴を分離表示する。",
          affordances: [
            "条項の編集",
            "署名済書類の参照",
            "サブスクリプション追加",
            "契約終了処理"
          ],
          navigation: "契約一覧とアカウント詳細から直接遷移。"
        }
      };
    case "サブスクリプション":
      return {
        object: object.name,
        collection: {
          name: "サブスクリプション一覧",
          definition: "契約内の課金ユニットを管理するビュー。",
          evidence: "継続課金設定の調整は複数サブスクリプションに跨って行われる。",
          conclusion: "ステータス別に並べ替え可能なカードグリッドを採用する。",
          affordances: [
            "サイクル別フィルタリング",
            "数量調整アクションの一括実行",
            "使用量ビュー遷移",
            "ステータス確認"
          ],
          navigation: "契約詳細からのタブ遷移および検索から到達。"
        },
        single: {
          name: "サブスクリプション詳細",
          definition:
            "価格構造、使用量指標、スケジュールを統合表示するビュー。",
          evidence:
            "プラン変更や一時停止判断では単一サブスクリプションの履歴確認が必要。",
          conclusion: "ヘッダー概況 + 下部タブで使用量と課金設定を分割する。",
          affordances: [
            "プラン変更実行",
            "使用量の確認と調整",
            "請求書行へのトレース",
            "停止・再開操作"
          ],
          navigation: "サブスクリプション一覧カードまたは契約詳細から遷移。"
        }
      };
    case "使用量":
      return {
        object: object.name,
        collection: {
          name: "使用量レコード一覧",
          definition: "期間別に計測された使用量を精査するビュー。",
          evidence:
            "計測誤差調整と確定ロックは複数レコードを比較しながら行う。",
          conclusion: "期間フィルター付きのタイムラインテーブルを用いる。",
          affordances: [
            "期間・指標フィルター",
            "外部連携ソース別グルーピング",
            "バルク調整",
            "ロック設定"
          ],
          navigation: "サブスクリプション詳細タブおよび連携エンドポイント詳細から遷移。"
        },
        single: {
          name: "使用量レコード詳細",
          definition: "計測値と補正履歴を確認し再計算を行うビュー。",
          evidence: "調整承認は単一レコードの監査証跡に基づく。",
          conclusion: "値の差分と履歴を上下二分割で表示する。",
          affordances: [
            "数量調整",
            "調整理由の登録",
            "ソース再取り込み",
            "履歴エクスポート"
          ],
          navigation: "使用量一覧の行ドリルダウンで遷移。"
        }
      };
    case "請求書":
      return {
        object: object.name,
        collection: {
          name: "請求書一覧",
          definition: "発行済および下書き請求書の状態を管理するビュー。",
          evidence:
            "毎月の請求締めで多数の請求書のステータスを一括確認する必要がある。",
          conclusion: "タイムライン順のデータグリッドとステータスバッチを組み合わせる。",
          affordances: [
            "発行ステータスフィルター",
            "請求書生成アクション",
            "承認キューへの送付",
            "請求書詳細遷移"
          ],
          navigation: "グローバルナビ「請求書」から直接アクセス。"
        },
        single: {
          name: "請求書詳細",
          definition: "請求明細、税計算、支払履歴を制御するビュー。",
          evidence:
            "承認と送付前の確認で明細・支払状況を同時に確認する運用が定着している。",
          conclusion: "3カラム構成で明細、サマリー、アクションを同時表示する。",
          affordances: [
            "明細編集",
            "税計算の再実行",
            "送付ステータス更新",
            "支払い割当プレビュー"
          ],
          navigation: "請求書一覧および取引先詳細タイムラインから遷移。"
        }
      };
    case "請求書行":
      return {
        object: object.name,
        collection: {
          name: "請求書行一覧",
          definition: "請求書に含まれる明細を分析するビュー。",
          evidence:
            "継続課金の増減や課税条件検証は明細単位での横断比較が必要。",
          conclusion: "ピボット可能な明細グリッドを採用する。",
          affordances: [
            "課税カテゴリフィルター",
            "割引適用の一括操作",
            "明細テンプレート登録",
            "明細詳細へのリンク"
          ],
          navigation: "請求書詳細内のタブおよび分析レポートから遷移。"
        },
        single: {
          name: "請求書行詳細",
          definition: "単一明細の構成値と会計帰属を調整するビュー。",
          evidence:
            "監査対応では明細単位で税率と原価の根拠提示が求められる。",
          conclusion: "値編集フォームと関連トランザクションをカードで並列表示する。",
          affordances: [
            "数量調整",
            "割引設定",
            "税率ルール再割当",
            "トランザクション追跡"
          ],
          navigation: "請求書詳細の明細リストからモーダルまたは別ページで遷移。"
        }
      };
    case "支払い":
      return {
        object: object.name,
        collection: {
          name: "支払い一覧",
          definition: "受領済みおよび予定の支払状況を管理するビュー。",
          evidence:
            "回収担当は複数入金の適用状況を日次で確認する必要がある。",
          conclusion: "状態別のバケットと時系列テーブルを組み合わせる。",
          affordances: [
            "入金登録",
            "適用未完了フィルター",
            "返金プロセス起動",
            "入金詳細遷移"
          ],
          navigation: "グローバルナビ「回収管理」からアクセス。"
        },
        single: {
          name: "支払い詳細",
          definition: "入金内訳と割当状況を調整するビュー。",
          evidence:
            "入金ミスマッチ修正は入金単位で割当配分を再計算する運用で行う。",
          conclusion: "金額サマリーと割当テーブルを上下配置する。",
          affordances: [
            "割当編集",
            "返金作成",
            "証跡添付",
            "連携エクスポート"
          ],
          navigation: "支払い一覧および請求書詳細の支払タブから遷移。"
        }
      };
    case "与信メモ":
      return {
        object: object.name,
        collection: {
          name: "与信メモ一覧",
          definition: "発行済みの調整文書を管理するビュー。",
          evidence:
            "売掛調整や返金処理が複数メモを跨って発生するため横断管理が必要。",
          conclusion: "適用残高と理由コードで並べ替え可能なテーブルを採用する。",
          affordances: [
            "与信メモ発行",
            "理由コードフィルター",
            "適用状況確認",
            "メモ詳細遷移"
          ],
          navigation: "回収管理領域および請求書詳細の調整タブからアクセス。"
        },
        single: {
          name: "与信メモ詳細",
          definition:
            "メモの発行根拠と適用履歴を追跡するビュー。",
          evidence:
            "監査証跡において根拠文書と適用履歴を一括提示する必要がある。",
          conclusion: "根拠カード、適用タイムライン、残高カードを三段で構成する。",
          affordances: [
            "適用範囲追加",
            "適用取消",
            "根拠資料添付",
            "ステータス更新"
          ],
          navigation: "与信メモ一覧と請求書詳細から遷移。"
        }
      };
    case "税率ルール":
      return {
        object: object.name,
        collection: {
          name: "税率ルール一覧",
          definition: "課税設定を地域と適用条件で管理するビュー。",
          evidence:
            "法改正対応は複数ルールを比較しながら一括更新する必要がある。",
          conclusion: "条件別のフィルター付き設定リストを提供する。",
          affordances: [
            "地域別フィルター",
            "有効期限アラート",
            "新規ルール作成",
            "ルールドリルダウン"
          ],
          navigation: "コンプライアンス設定セクションからアクセス。"
        },
        single: {
          name: "税率ルール詳細",
          definition: "課税条件、履歴、適用対象を制御するビュー。",
          evidence:
            "税率改定は単一ルールの履歴と適用中の明細影響を確認して実施する。",
          conclusion: "条件フォームと適用プレビューを左右に配置するスプリットレイアウト。",
          affordances: [
            "税率改定",
            "適用対象の確認",
            "ルール複製",
            "有効/停止切替"
          ],
          navigation: "税率ルール一覧から遷移。"
        }
      };
    case "レポート":
      return {
        object: object.name,
        collection: {
          name: "レポート一覧",
          definition: "財務指標レポートとスケジュールを管理するビュー。",
          evidence:
            "複数レポートテンプレートを時系列で実行する運用が存在する。",
          conclusion: "テンプレートギャラリーとスケジュールテーブルを組み合わせる。",
          affordances: [
            "レポート作成",
            "スケジュール設定",
            "所有者フィルター",
            "レポート実行"
          ],
          navigation: "分析メニュー配下に配置し、ダッシュボードからショートカットを設置。"
        },
        single: {
          name: "レポート詳細",
          definition: "パラメータ設定と実行ログを管理するビュー。",
          evidence:
            "レポート改修では対象期間とフィルターを調整しながら即時実行を検証する。",
          conclusion: "設定フォームと実行履歴テーブルを上下構成する。",
          affordances: [
            "パラメータ調整",
            "即時実行",
            "アーカイブ参照",
            "出力形式変更"
          ],
          navigation: "レポート一覧およびダッシュボードのカードから遷移。"
        }
      };
    case "ユーザーアカウント":
      return {
        object: object.name,
        collection: {
          name: "ユーザーアカウント一覧",
          definition: "運用メンバーのアクセス状況を管理するビュー。",
          evidence:
            "運用管理者は定期的に権限棚卸しを実施しアクティビティを確認する。",
          conclusion: "状態タグとロールバッジを備えたテーブルを使用する。",
          affordances: [
            "ユーザー招待",
            "ロール別フィルター",
            "アカウント無効化",
            "最終ログイン確認"
          ],
          navigation: "管理者専用の「運用設定」セクションに配置。"
        },
        single: {
          name: "ユーザーアカウント詳細",
          definition: "アクセス権限と操作履歴を確認するビュー。",
          evidence:
            "権限変更時にアクティビティ監査と並行して確認が必要。",
          conclusion: "プロファイルカードと操作履歴タイムラインを配置する。",
          affordances: [
            "ロール変更",
            "二段階認証のリセット",
            "最終ログイン強制終了",
            "監査ログ出力"
          ],
          navigation: "ユーザー一覧から遷移。"
        }
      };
    case "権限ロール":
      return {
        object: object.name,
        collection: {
          name: "権限ロール一覧",
          definition: "権限テンプレートを管理するビュー。",
          evidence:
            "組織に応じて許可操作を再構成する業務が継続して発生する。",
          conclusion: "許可操作のマトリクスとロールカードを並列表示する。",
          affordances: [
            "ロール作成",
            "許可操作編集",
            "ロール複製",
            "利用ユーザー確認"
          ],
          navigation: "運用設定セクションからアクセス。"
        },
        single: {
          name: "権限ロール詳細",
          definition: "ロールに含まれる権限セットを編集するビュー。",
          evidence:
            "権限改訂は単一ロールの許可一覧と利用状況を見ながら行う。",
          conclusion:
            "チェックリスト型の許可管理とロール概要を左右に配置する。",
          affordances: [
            "許可操作の追加・削除",
            "初期ビュー設定",
            "使用中ユーザー確認",
            "ロール廃止"
          ],
          navigation: "権限ロール一覧から遷移。"
        }
      };
    case "通知ポリシー":
      return {
        object: object.name,
        collection: {
          name: "通知ポリシー一覧",
          definition: "イベントごとの通知フローを管理するビュー。",
          evidence:
            "請求遅延や障害通知のルールを複数ポリシーで使い分ける運用が存在する。",
          conclusion: "イベント種別ごとのカードと対象取引先のチップ表示を行う。",
          affordances: [
            "ポリシー作成",
            "受信者編集",
            "チャンネル切替",
            "ポリシー停止"
          ],
          navigation: "運用設定と取引先詳細の通知タブからアクセス。"
        },
        single: {
          name: "通知ポリシー詳細",
          definition: "通知条件とエスカレーションを調整するビュー。",
          evidence:
            "エスカレーション閾値変更時に通知順序と対象取引先を同時に確認する。",
          conclusion: "条件ツリーと受信者リストを縦に配置する。",
          affordances: [
            "閾値変更",
            "対象取引先追加",
            "チャンネル設定",
            "複製"
          ],
          navigation: "通知ポリシー一覧から遷移。"
        }
      };
    case "外部連携エンドポイント":
      return {
        object: object.name,
        collection: {
          name: "外部連携エンドポイント一覧",
          definition: "連携中の外部サービス接続を監視するビュー。",
          evidence:
            "使用量取込や会計エクスポートの健全性確認が複数エンドポイントで必要。",
          conclusion: "接続状態カードと同期ログテーブルをハイブリッド表示する。",
          affordances: [
            "接続登録",
            "同期手動実行",
            "資格情報更新",
            "接続停止"
          ],
          navigation: "運用設定 > 連携管理からアクセス。"
        },
        single: {
          name: "外部連携エンドポイント詳細",
          definition: "同期設定、ログ、使用量流入を制御するビュー。",
          evidence:
            "障害調査では単一エンドポイントの同期ログと影響使用量を参照する。",
          conclusion: "同期設定カード、ログリスト、使用量概要を縦に配置する。",
          affordances: [
            "資格情報再認証",
            "同期スケジュール更新",
            "エラー通知設定",
            "即時同期"
          ],
          navigation: "連携エンドポイント一覧と使用量詳細から双方向遷移。"
        }
      };
    default:
      throw new Error("未定義オブジェクトです");
  }
});

const navigationStructure = [
  {
    area: "請求管理",
    nodes: [
      "取引先アカウント一覧 → 取引先アカウント詳細",
      "請求書一覧 → 請求書詳細 → 請求書行詳細",
      "支払い一覧 → 支払い詳細",
      "与信メモ一覧 → 与信メモ詳細"
    ]
  },
  {
    area: "契約・課金管理",
    nodes: [
      "契約一覧 → 契約詳細 → サブスクリプション詳細",
      "サブスクリプション一覧 → サブスクリプション詳細 → 使用量レコード詳細"
    ]
  },
  {
    area: "分析",
    nodes: ["レポート一覧 → レポート詳細 → エクスポート出力"]
  },
  {
    area: "運用設定",
    nodes: [
      "ユーザーアカウント一覧 → ユーザーアカウント詳細",
      "権限ロール一覧 → 権限ロール詳細",
      "通知ポリシー一覧 → 通知ポリシー詳細",
      "税率ルール一覧 → 税率ルール詳細",
      "外部連携エンドポイント一覧 → 外部連携エンドポイント詳細"
    ]
  }
] as const;

const layoutPatterns = [
  {
    view: "取引先アカウント一覧",
    pattern: "キーメトリクス付きデータグリッド",
    rationale: "主要指標を即時比較しつつ大量レコードを扱うため。"
  },
  {
    view: "取引先アカウント詳細",
    pattern: "マスター詳細 + タブ構成",
    rationale: "単一主体に紐づく複数機能領域を段階的に提示するため。"
  },
  {
    view: "契約一覧",
    pattern: "期限フォーカステーブル",
    rationale: "更新期限を軸にした運用判断を支援するため。"
  },
  {
    view: "契約詳細",
    pattern: "セクションカードレイアウト",
    rationale: "条項、料金表、履歴の視点を独立制御するため。"
  },
  {
    view: "サブスクリプション一覧",
    pattern: "レスポンシブカードグリッド",
    rationale: "ステータスと利用状況を視覚的に把握しやすくするため。"
  },
  {
    view: "サブスクリプション詳細",
    pattern: "ヘッダーサマリー + タブパネル",
    rationale: "料金情報と使用量情報を切り替えながら確認するため。"
  },
  {
    view: "使用量レコード一覧",
    pattern: "タイムラインテーブル",
    rationale: "期間連続の異常値を検出しやすくするため。"
  },
  {
    view: "使用量レコード詳細",
    pattern: "履歴比較パネル",
    rationale: "調整前後の差分を明確化するため。"
  },
  {
    view: "請求書一覧",
    pattern: "ステータスドリブングリッド",
    rationale: "月次請求処理で状態遷移を追跡するため。"
  },
  {
    view: "請求書詳細",
    pattern: "三カラムレイアウト",
    rationale: "明細・サマリー・アクションを同時操作するため。"
  },
  {
    view: "請求書行一覧",
    pattern: "ピボットテーブル",
    rationale: "明細レベルの集計と比較を高速化するため。"
  },
  {
    view: "請求書行詳細",
    pattern: "フォーム + 関連情報カード",
    rationale: "編集対象と監査情報を同時提示するため。"
  },
  {
    view: "支払い一覧",
    pattern: "ステータスカラム付きテーブル",
    rationale: "完了・保留・差異を即時判別するため。"
  },
  {
    view: "支払い詳細",
    pattern: "サマリー + 配分テーブル",
    rationale: "金額配分の整合性を確認しやすくするため。"
  },
  {
    view: "与信メモ一覧",
    pattern: "残高フォーカステーブル",
    rationale: "未適用残高を優先的に処理するため。"
  },
  {
    view: "与信メモ詳細",
    pattern: "根拠カード + タイムライン",
    rationale: "調整根拠と適用状況を可視化するため。"
  },
  {
    view: "税率ルール一覧",
    pattern: "フィルターリスト",
    rationale: "地域や条件で高速切替を実現するため。"
  },
  {
    view: "税率ルール詳細",
    pattern: "スプリットフォーム",
    rationale: "条件編集と影響プレビューを同時表示するため。"
  },
  {
    view: "レポート一覧",
    pattern: "ギャラリー + スケジュールテーブル",
    rationale: "テンプレート選択と自動実行管理を両立するため。"
  },
  {
    view: "レポート詳細",
    pattern: "フォーム + ログテーブル",
    rationale: "設定と実行履歴の往復を高速化するため。"
  },
  {
    view: "ユーザーアカウント一覧",
    pattern: "ステータス付きテーブル",
    rationale: "アクティブ状況を即時把握するため。"
  },
  {
    view: "ユーザーアカウント詳細",
    pattern: "プロフィールカード + ライフログ",
    rationale: "権限変更と監査証跡の同時確認を実現するため。"
  },
  {
    view: "権限ロール一覧",
    pattern: "マトリクス表示",
    rationale: "権限セットの比較を容易にするため。"
  },
  {
    view: "権限ロール詳細",
    pattern: "チェックリストパネル",
    rationale: "許可操作の追加削除を効率化するため。"
  },
  {
    view: "通知ポリシー一覧",
    pattern: "カードリスト",
    rationale: "イベント別の設定を視覚的に整理するため。"
  },
  {
    view: "通知ポリシー詳細",
    pattern: "条件ツリー + 受信者リスト",
    rationale: "閾値と受信先の同時管理を可能にするため。"
  },
  {
    view: "外部連携エンドポイント一覧",
    pattern: "状態カード + ログテーブル",
    rationale: "接続状態と同期履歴を一画面で監視するため。"
  },
  {
    view: "外部連携エンドポイント詳細",
    pattern: "設定カードスタック",
    rationale: "接続情報・ログ・トリガーを順序立てて操作するため。"
  }
] as const;

export default function Page() {
  return (
    <main className="page">
      <section className="hero">
        <span className="tag">OOUI設計プロセス</span>
        <h1>BtoB向け請求管理SaaSのOOUI設計ガイド</h1>
        <p>
          Webプラットフォームで利用する請求管理システムについて、オブジェクト指向UIの原則に基づき、
          オブジェクト抽出・ビュー設計・レイアウト適用を一貫した論理で整理する。
        </p>
      </section>

      <section className="panel">
        <h2>Step 1. オブジェクトの抽出</h2>

        <article className="card">
          <h3>1-1 タスク列挙</h3>
          <dl className="definition">
            <dt>定義</dt>
            <dd>対象システムで業務担当者と管理者が実行する業務手順を列挙する。</dd>
            <dt>根拠</dt>
            <dd>
              請求管理SaaSでは契約・請求・回収・運用管理の各工程が役割横断で反復実行されるため、業務単位の把握が必要である。
            </dd>
            <dt>結論</dt>
            <dd>
              下記一覧をオブジェクト抽出のタスク母集団とする。
            </dd>
          </dl>
          <ul className="list">
            {tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h3>1-2 名詞抽出と分類</h3>
          <dl className="definition">
            <dt>定義</dt>
            <dd>タスク記述から対象物を表す名詞のみを抽出し、重複と抽象度を整理する。</dd>
            <dt>根拠</dt>
            <dd>
              OOUIでは操作対象が一貫した粒度で存在する必要があり、名詞レベルでの粒度調整が前提となる。
            </dd>
            <dt>結論</dt>
            <dd>下記のカテゴリ別名詞集合を抽出結果として採用する。</dd>
          </dl>
          <div className="section-grid two-column">
            {nounGroups.map((group) => (
              <div className="card" key={group.category}>
                <strong>{group.category}</strong>
                <ul className="list">
                  {group.terms.map((term) => (
                    <li key={term}>{term}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <h3>1-3 名詞間の関係性</h3>
          <dl className="definition">
            <dt>定義</dt>
            <dd>抽出した名詞同士の包含・参照・連携の関係を多重度付きで整理する。</dd>
            <dt>根拠</dt>
            <dd>
              オブジェクト間ナビゲーションと整合性制御の要件は関連の多重度に依存する。
            </dd>
            <dt>結論</dt>
            <dd>下表の通り主要な関係性と多重度を確定する。</dd>
          </dl>
          <table className="matrix">
            <thead>
              <tr>
                <th>関連</th>
                <th>多重度</th>
                <th>根拠</th>
              </tr>
            </thead>
            <tbody>
              {relationships.map((rel) => (
                <tr key={rel.pair}>
                  <td>{rel.pair}</td>
                  <td>{rel.multiplicity}</td>
                  <td>{rel.rationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>

        <article className="card">
          <h3>1-4 オブジェクト決定</h3>
          <dl className="definition">
            <dt>定義</dt>
            <dd>抽象度を揃えたオブジェクトの最終集合を定め、プロパティとアクションを付与する。</dd>
            <dt>根拠</dt>
            <dd>
              OOUIでは各オブジェクトが固有の属性と操作を持つことでビュー設計の一貫性が担保される。
            </dd>
            <dt>結論</dt>
            <dd>以下の15オブジェクトを請求管理SaaSの基準オブジェクトモデルとする。</dd>
          </dl>
          <div className="section-grid">
            {objects.map((object) => (
              <div className="card" key={object.name}>
                <h3>{object.name}</h3>
                <p>{object.definition}</p>
                <strong>プロパティ</strong>
                <ul className="list">
                  {object.properties.map((prop) => (
                    <li key={prop}>{prop}</li>
                  ))}
                </ul>
                <strong>アクション</strong>
                <ul className="list">
                  {object.actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel">
        <h2>Step 2. ビューとナビゲーション設計</h2>

        <article className="card">
          <h3>2-1 ビューパターン割当</h3>
          <dl className="definition">
            <dt>定義</dt>
            <dd>各オブジェクトに対してコレクションビューとシングルビューを整備する。</dd>
            <dt>根拠</dt>
            <dd>
              OOUIの基本構成はオブジェクト集合に対し一覧と詳細の二層を持つことにより操作の心理的モデルを固定化する点にある。
            </dd>
            <dt>結論</dt>
            <dd>下記テーブルの通り各ビューの目的と主要アフォーダンスを定義する。</dd>
          </dl>
          <div className="section-grid">
            {views.map((view) => (
              <div className="card" key={view.object}>
                <h3>{view.object}</h3>
                <strong>{view.collection.name}（コレクション）</strong>
                <dl className="definition">
                  <dt>定義</dt>
                  <dd>{view.collection.definition}</dd>
                  <dt>根拠</dt>
                  <dd>{view.collection.evidence}</dd>
                  <dt>結論</dt>
                  <dd>{view.collection.conclusion}</dd>
                </dl>
                <ul className="list">
                  <li>
                    <strong>主要アフォーダンス：</strong>
                    {view.collection.affordances.join(" / ")}
                  </li>
                  <li>
                    <strong>ナビゲーション：</strong>
                    {view.collection.navigation}
                  </li>
                </ul>
                <strong>{view.single.name}（シングル）</strong>
                <dl className="definition">
                  <dt>定義</dt>
                  <dd>{view.single.definition}</dd>
                  <dt>根拠</dt>
                  <dd>{view.single.evidence}</dd>
                  <dt>結論</dt>
                  <dd>{view.single.conclusion}</dd>
                </dl>
                <ul className="list">
                  <li>
                    <strong>主要アフォーダンス：</strong>
                    {view.single.affordances.join(" / ")}
                  </li>
                  <li>
                    <strong>ナビゲーション：</strong>
                    {view.single.navigation}
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <h3>2-2 ナビゲーション構造</h3>
          <dl className="definition">
            <dt>定義</dt>
            <dd>ビュー間の遷移と情報構造を業務ドメイン別に整理する。</dd>
            <dt>根拠</dt>
            <dd>
              請求オペレーションでは部門別の導線が固定されており、業務単位の経路統制が必須である。
            </dd>
            <dt>結論</dt>
            <dd>以下の領域別ナビゲーション構造でオブジェクト遷移を統制する。</dd>
          </dl>
          <div className="section-grid two-column">
            {navigationStructure.map((group) => (
              <div className="card" key={group.area}>
                <strong>{group.area}</strong>
                <ul className="list">
                  {group.nodes.map((node) => (
                    <li key={node}>{node}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel">
        <h2>Step 3. レイアウトパターン適用</h2>
        <article className="card">
          <h3>3-1 レイアウト決定</h3>
          <dl className="definition">
            <dt>定義</dt>
            <dd>各ビューに対して一貫したレイアウトパターンを適用し操作体験を固定化する。</dd>
            <dt>根拠</dt>
            <dd>
              オブジェクト固有の情報構造が定義された後、レイアウトを標準化することで画面間の認知負荷を下げられる。
            </dd>
            <dt>結論</dt>
            <dd>下記のビュー別レイアウトパターンを採用する。</dd>
          </dl>
          <table className="matrix">
            <thead>
              <tr>
                <th>ビュー</th>
                <th>レイアウトパターン</th>
                <th>適用根拠</th>
              </tr>
            </thead>
            <tbody>
              {layoutPatterns.map((pattern) => (
                <tr key={pattern.view}>
                  <td>{pattern.view}</td>
                  <td>{pattern.pattern}</td>
                  <td>{pattern.rationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </section>

      <section className="panel">
        <h2>最終成果物</h2>
        <div className="section-grid two-column">
          <div className="card">
            <h3>1. OOUIオブジェクトモデル</h3>
            <dl className="definition">
              <dt>定義</dt>
              <dd>15のオブジェクトとその関係性を中心に請求管理SaaSの対象構造を表現する。</dd>
              <dt>根拠</dt>
              <dd>
                抽出タスクから導出した対象物を多重度付きで整理し、各オブジェクトの属性と行動を一貫定義した。
              </dd>
              <dt>結論</dt>
              <dd>
                取引先アカウントを中心に契約・請求・回収・運用を結ぶオブジェクトネットワークを確立した。
              </dd>
            </dl>
          </div>
          <div className="card">
            <h3>2. ビュー構成・ナビゲーション構造</h3>
            <dl className="definition">
              <dt>定義</dt>
              <dd>全オブジェクトについてコレクションビューとシングルビューを設計し導線を体系化した。</dd>
              <dt>根拠</dt>
              <dd>
                各ビューに役割、主要アフォーダンス、配置位置を明示し業務領域ごとに階層構造を設計した。
              </dd>
              <dt>結論</dt>
              <dd>
                請求管理、契約管理、分析、運用設定の4領域にまたがる一貫したナビゲーション体系を確立した。
              </dd>
            </dl>
          </div>
        </div>
      </section>

      <footer className="footer">
        対象プラットフォーム: Web（PC） / 想定利用者: 業務担当者・管理者
      </footer>
    </main>
  );
}
