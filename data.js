window.NOTICE = {
  updated: "2026-12-30",
  kr: {
    site: "펫 가이드", ribbon: "2026/12/30 업데이트", title: "서브 능력 재설정 추가",
    lead: "원하는 서브 능력이 나오지 않았나요? 이제 키운 펫의 레벨은 그대로 두고 서브 능력을 다시 받을 수 있습니다!",
    ended: "종료", foot: "앞으로도 이용자분들께서 불편을 겪지 않도록 최선을 다하겠습니다. 감사합니다.",
    st: { checking: "확인 중", planned: "수정 예정", fixed: "수정 완료" }, dl: { found: "확인일", fixed: "수정일" },
    issuesLabel: "확인된 이슈", issuesEmpty: "현재 확인된 이슈가 없습니다.",
    issues: [],
    ui: {
      search: "펫 이름·능력 검색", all: "전체", unit: "종",
      grade: { P: "플래티넘", G: "골드", S: "실버", B: "브론즈" },
      unique: "고유 능력", maxLv: "만렙", sub: "서브 능력", subUp: "서브 강화", feedExp: "재료 경험치", how: "얻는 방법",
      subsCan: "이 등급에 붙을 수 있는 서브 능력 {n}종 · 초기 수치", prev: "이전", next: "다음", close: "닫기", none: "없음", photo: "사진 준비 중", legacyPhoto: "※ 사진 속 펫은 10/28 개편 전부터 가지고 있던 펫이라, 기존 능력이 고유 능력으로 표시됩니다. 새로 얻는 펫의 고유 능력은 펫 정보에서 확인할 수 있습니다.", issues: "확인된 이슈",
      gradeInfo: {
        P: { sub: "3칸 (Lv.3 · 6 · 9 해금)", up: "Lv.12 · 15", how: "<b>입양</b> 시 5% 확률(플래티넘 28종 중 하나)로 나오거나, <b>골드 펫 조합</b>에 성공(25%)하면 얻을 수 있습니다." },
        G: { sub: "2칸 (Lv.3 · 6 해금)", up: "Lv.9", how: "<b>입양</b> 시 10% 확률(골드 15종 중 하나)로 나오거나, <b>실버 펫 조합</b>에 성공(40%)하면 얻을 수 있습니다." },
        S: { sub: "1칸 (Lv.3 해금)", up: "–", how: "<b>입양</b> 시 25% 확률(실버 4종 중 하나)로 나오거나, <b>브론즈 펫 조합</b>에 성공(60%)하면 얻을 수 있습니다." },
        B: { sub: "없음", up: "–", how: "<b>입양</b> 시 60% 확률(브론즈 6종 중 하나)로 나옵니다." } } },
    chapters: [
      { id: "overview", nav: "12/30 변경 사항", title: "12/30 업데이트로 이렇게 바뀌었습니다", q: "플래티넘 펫의 서브 능력과 강화를 다시 받는 재설정 기능이 추가되었습니다.",
        blocks: [
          {"type": "keys", "items": [["서브 능력 재설정 추가", "서브 능력과 강화가 모두 무작위로 다시 결정"], ["레벨은 그대로", "키운 레벨과 경험치 유지"], ["플래티넘 펫 Lv.3부터", "만렙이 아니어도 가능"], ["포인트 또는 코인", "원하는 재화를 골라 사용"], ["강화 단계 표시 개선", "강화가 붙은 능력을 한눈에 확인"]]},
          {"type": "table", "label": "재설정하면 무엇이 바뀌나요?", "head": ["구분", "재설정 후"], "rows": [["서브 능력", "<b>모두 다시 결정</b>"], ["서브 능력 강화 (Lv.12 · 15)", "<b>모두 다시 결정</b>"], ["펫 레벨 · 경험치", "그대로 유지"], ["고유 능력", "그대로 유지"], ["장착 · 잠금 상태", "그대로 유지"]]},
          {"type": "img", "label": "재설정 결과 화면", "photo": "reset_result"} ] },

      { id: "cost", nav: "조건과 비용", title: "무엇이 필요한가요?", q: "재료로 쓸 플래티넘 펫 1마리와 포인트 또는 코인이 필요합니다.",
        blocks: [
          {"type": "table", "label": "재설정 1회 비용", "text": "포인트와 코인 중 하나만 사용합니다. 열린 서브 능력이 많을수록 비용이 늘어납니다.", "head": ["열린 서브 능력", "포인트", "코인"], "rows": [["1개 <span style='white-space:nowrap'>(Lv.3 ~ 5)</span>", "10P", "10,000C"], ["2개 <span style='white-space:nowrap'>(Lv.6 ~ 8)</span>", "15P", "15,000C"], ["3개 <span style='white-space:nowrap'>(Lv.9 ~ 15)</span>", "20P", "20,000C"]], "note": "비용과 별도로 플래티넘 펫 1마리가 재료로 소모됩니다."},
          {"type": "facts", "label": "재설정할 수 있는 펫", "items": [["가능", "플래티넘 펫 Lv.3 이상. 장착 중이거나 잠근 펫도 재설정할 수 있습니다."], ["불가능", "Lv.1 · 2 플래티넘 펫, 브론즈 · 실버 · 골드 펫, 10/28 개편 전에 얻은 펫"]]},
          {"type": "facts", "label": "재료로 쓸 수 있는 펫", "items": [["가능", "플래티넘 펫 1마리. 10/28 개편 전에 얻은 플래티넘 펫도 재료로 쓸 수 있습니다."], ["불가능", "재설정할 펫 자신, 장착 중인 펫, 잠근 펫"]]} ] },

      { id: "howto", nav: "재설정 방법", title: "재설정은 어떻게 하나요?", q: "펫 라인업, 펫 하우스, 훈련 화면의 재설정 버튼으로 시작합니다.",
        blocks: [
          {"type": "steps", "items": [["재설정 버튼 선택", "펫 정보의 서브 능력 아래에 있는 재설정 버튼을 누릅니다.", "reset_button"], ["재료 펫 선택", "오른쪽 목록에서 재료로 쓸 플래티넘 펫 1마리를 고릅니다.", "reset_material"], ["재화 선택", "현재 능력과 재료 펫을 확인한 뒤 포인트 또는 코인을 고릅니다.", "reset_confirm"], ["결과 확인", "변경 전과 후의 서브 능력을 비교해 확인합니다."]]} ] },

      { id: "notes", nav: "유의 사항", title: "재설정하기 전에 확인하세요", q: "",
        blocks: [
          {"type": "alert", "text": "<b>재설정한 뒤에는 이전 서브 능력으로 되돌릴 수 없습니다.</b> 소모된 펫과 재화도 되돌릴 수 없습니다."},
          {"type": "facts", "items": [["결과는 무작위", "같은 서브 능력이 다시 나올 수 있습니다."], ["강화도 함께 변경", "Lv.12 이상 펫은 강화가 붙는 서브 능력도 다시 정해집니다. 한 능력에 두 번 붙을 수도 있습니다."], ["재료 펫", "재료로 쓴 펫의 레벨과 경험치는 돌려받을 수 없습니다. 아끼는 펫은 미리 잠가 주세요."]]} ] }
    ]
  },

  en: {
    site: "Pet Guide", ribbon: "Dec 30, 2026 Update", title: "Sub Ability Reroll Added",
    lead: "Didn't get the Sub Abilities you wanted? Reroll them and keep your pet's level!",
    ended: "Ended", foot: "Thank you.",
    st: { checking: "Investigating", planned: "Fix Scheduled", fixed: "Fixed" }, dl: { found: "Reported", fixed: "Fixed on" },
    issuesLabel: "Known Issues", issuesEmpty: "There are no known issues at this time.",
    issues: [],
    ui: {
      search: "Search by pet name or ability", all: "All", unit: " types",
      grade: { P: "Platinum", G: "Gold", S: "Silver", B: "Bronze" },
      unique: "Unique Ability", maxLv: "Max Level", sub: "Sub Ability", subUp: "Sub Ability Upgrade", feedExp: "EXP as Material", how: "How to Get",
      subsCan: "Sub Abilities this grade can get ({n}) · Initial Value", prev: "Previous", next: "Next", close: "Close", none: "None", photo: "Image coming soon", legacyPhoto: "※ The pet in this picture was obtained before the Oct. 28th renewal, so its previous ability is shown as its Unique Ability. See Pet Info for the Unique Abilities of newly obtained pets.", issues: "Known Issues",
      gradeInfo: {
        P: { sub: "3 slots (unlocked at Lv.3 · 6 · 9)", up: "Lv.12 · 15", how: "Appears through <b>Adoption</b> at a 5% rate (1 of 28 Platinum pets), or by succeeding at a <b>Gold pet Combination</b> (25%)." },
        G: { sub: "2 slots (unlocked at Lv.3 · 6)", up: "Lv.9", how: "Appears through <b>Adoption</b> at a 10% rate (1 of 15 Gold pets), or by succeeding at a <b>Silver pet Combination</b> (40%)." },
        S: { sub: "1 slot (unlocked at Lv.3)", up: "–", how: "Appears through <b>Adoption</b> at a 25% rate (1 of 4 Silver pets), or by succeeding at a <b>Bronze pet Combination</b> (60%)." },
        B: { sub: "None", up: "–", how: "Appears through <b>Adoption</b> at a 60% rate (1 of 6 Bronze pets)." } } },
    chapters: [
      { id: "overview", nav: "Dec. 30th Changes", title: "What Changed in the Dec. 30th Update", q: "You can now reroll the Sub Abilities and upgrades of your Platinum pets.",
        blocks: [
          {"type": "keys", "items": [["Sub Ability Reroll", "All Sub Abilities and upgrades are randomly decided again"], ["Level Stays the Same", "Your pet keeps its level and EXP"], ["Platinum Pets from Lv.3", "No need to reach the max level"], ["Points or Coins", "Use whichever you prefer"], ["Clearer Upgrade Display", "See which abilities are upgraded at a glance"]]},
          {"type": "table", "label": "What changes after a Reroll?", "head": ["Category", "After Reroll"], "rows": [["Sub Abilities", "<b>All rerolled</b>"], ["Sub Ability Upgrades (Lv.12 · 15)", "<b>All rerolled</b>"], ["Pet Level · EXP", "No change"], ["Unique Ability", "No change"], ["Equipped · Locked Status", "No change"]]},
          {"type": "img", "label": "Reroll Result Screen", "photo": "reset_result"} ] },

      { id: "cost", nav: "Requirements & Cost", title: "What do I need?", q: "You need 1 Platinum pet as material, plus Points or Coins.",
        blocks: [
          {"type": "table", "label": "Cost per Reroll", "text": "Pay with either Points or Coins. The cost goes up with the number of unlocked Sub Abilities.", "head": ["Unlocked Sub Abilities", "Points", "Coins"], "rows": [["1 <span style='white-space:nowrap'>(Lv.3 - 5)</span>", "10P", "10,000C"], ["2 <span style='white-space:nowrap'>(Lv.6 - 8)</span>", "15P", "15,000C"], ["3 <span style='white-space:nowrap'>(Lv.9 - 15)</span>", "20P", "20,000C"]], "note": "1 Platinum pet is also used up as material."},
          {"type": "facts", "label": "Pets You Can Reroll", "items": [["Available", "Platinum pets at Lv.3 or higher, including equipped or locked pets."], ["Not Available", "Lv.1 · 2 Platinum pets, Bronze · Silver · Gold pets, and pets obtained before the Oct. 28th renewal."]]},
          {"type": "facts", "label": "Pets You Can Use as Material", "items": [["Available", "1 Platinum pet. Platinum pets obtained before the Oct. 28th renewal can also be used."], ["Not Available", "The pet being rerolled, equipped pets, and locked pets."]]} ] },

      { id: "howto", nav: "How to Reroll", title: "How do I reroll?", q: "Start with the Reroll button in Pet Lineup, Pet House or the Training screen.",
        blocks: [
          {"type": "steps", "items": [["Select Reroll", "Press the Reroll button below the Sub Abilities in Pet Info.", "reset_button"], ["Choose a Material Pet", "Select 1 Platinum pet from the list on the right.", "reset_material"], ["Choose Points or Coins", "Check the current abilities and the material pet, then select Points or Coins.", "reset_confirm"], ["Check the Result", "Compare your Sub Abilities before and after."]]} ] },

      { id: "notes", nav: "Please Note", title: "Before You Reroll", q: "",
        blocks: [
          {"type": "alert", "text": "<b>You cannot go back to your previous Sub Abilities after a Reroll.</b> The pet and the Points or Coins used cannot be recovered either."},
          {"type": "facts", "items": [["Random Results", "You may get the same Sub Abilities again."], ["Upgrades Change Too", "For pets at Lv.12 or higher, the Sub Abilities that receive upgrades are also decided again. The same ability can be upgraded twice."], ["Material Pets", "The level and EXP of the material pet are not returned. Please lock the pets you want to keep."]]} ] }
    ]
  },

  jp: {
    site: "ペットガイド", ribbon: "2026/12/30 アップデート", title: "サブ能力の再設定を追加",
    lead: "欲しいサブ能力が出ませんでしたか？育てたペットのレベルはそのままで、サブ能力を付け直せるようになりました！",
    ended: "終了", foot: "ありがとうございます。",
    st: { checking: "確認中", planned: "修正予定", fixed: "修正済み" }, dl: { found: "確認日", fixed: "修正日" },
    issuesLabel: "確認されている不具合", issuesEmpty: "現在確認されている不具合はありません。",
    issues: [],
    ui: {
      search: "ペット名・能力で検索", all: "すべて", unit: "種",
      grade: { P: "プラチナ", G: "ゴールド", S: "シルバー", B: "ブロンズ" },
      unique: "固有能力", maxLv: "最大レベル", sub: "サブ能力", subUp: "サブ能力強化", feedExp: "素材経験値", how: "入手方法",
      subsCan: "この等級に付く可能性のあるサブ能力 {n}種・初期数値", prev: "前へ", next: "次へ", close: "閉じる", none: "なし", photo: "画像準備中", legacyPhoto: "※ 写真のペットは10/28のリニューアル前から所持していたペットのため、以前の能力が固有能力として表示されています。新しく入手するペットの固有能力はペット情報で確認できます。", issues: "確認されている不具合",
      gradeInfo: {
        P: { sub: "3枠（Lv.3 · 6 · 9で解放）", up: "Lv.12 · 15", how: "<b>養子縁組</b>で5%の確率（プラチナ28種のうち1体）で登場するほか、<b>ゴールドペットの合成</b>に成功（25%）すると入手できます。" },
        G: { sub: "2枠（Lv.3 · 6で解放）", up: "Lv.9", how: "<b>養子縁組</b>で10%の確率（ゴールド15種のうち1体）で登場するほか、<b>シルバーペットの合成</b>に成功（40%）すると入手できます。" },
        S: { sub: "1枠（Lv.3で解放）", up: "–", how: "<b>養子縁組</b>で25%の確率（シルバー4種のうち1体）で登場するほか、<b>ブロンズペットの合成</b>に成功（60%）すると入手できます。" },
        B: { sub: "なし", up: "–", how: "<b>養子縁組</b>で60%の確率（ブロンズ6種のうち1体）で登場します。" } } },
    chapters: [
      { id: "overview", nav: "12/30の変更点", title: "12/30アップデートの変更点", q: "プラチナペットのサブ能力と強化を付け直せる再設定機能が追加されました。",
        blocks: [
          {"type": "keys", "items": [["サブ能力の再設定を追加", "サブ能力と強化がすべてランダムで決め直し"], ["レベルはそのまま", "育てたレベルと経験値を維持"], ["プラチナペットLv.3から", "最大レベルでなくても利用可能"], ["ポイントまたはコイン", "好きなほうを選んで使用"], ["強化段階の表示を改善", "強化された能力がひと目で分かる"]]},
          {"type": "table", "label": "再設定すると何が変わりますか？", "head": ["区分", "再設定後"], "rows": [["サブ能力", "<b>すべて決め直し</b>"], ["サブ能力の強化（Lv.12・15）", "<b>すべて決め直し</b>"], ["ペットのレベル・経験値", "そのまま維持"], ["固有能力", "そのまま維持"], ["装着・ロック状態", "そのまま維持"]]},
          {"type": "img", "label": "再設定の結果画面", "photo": "reset_result"} ] },

      { id: "cost", nav: "条件と費用", title: "何が必要ですか？", q: "素材にするプラチナペット1体と、ポイントまたはコインが必要です。",
        blocks: [
          {"type": "table", "label": "再設定1回の費用", "text": "ポイントかコインのどちらかを使用します。解放済みのサブ能力が多いほど費用が増えます。", "head": ["解放済みのサブ能力", "ポイント", "コイン"], "rows": [["1個<span style='white-space:nowrap'>（Lv.3～5）</span>", "10P", "10,000C"], ["2個<span style='white-space:nowrap'>（Lv.6～8）</span>", "15P", "15,000C"], ["3個<span style='white-space:nowrap'>（Lv.9～15）</span>", "20P", "20,000C"]], "note": "費用とは別に、プラチナペット1体が素材として消費されます。"},
          {"type": "facts", "label": "再設定できるペット", "items": [["可能", "Lv.3以上のプラチナペット。装着中やロック中のペットも再設定できます。"], ["不可", "Lv.1・2のプラチナペット、ブロンズ・シルバー・ゴールドペット、10/28のリニューアル前に入手したペット"]]},
          {"type": "facts", "label": "素材にできるペット", "items": [["可能", "プラチナペット1体。10/28のリニューアル前に入手したプラチナペットも素材にできます。"], ["不可", "再設定するペット自身、装着中のペット、ロック中のペット"]]} ] },

      { id: "howto", nav: "再設定の方法", title: "再設定はどうやって行いますか？", q: "ペットラインアップ、ペットハウス、訓練画面の再設定ボタンから始めます。",
        blocks: [
          {"type": "steps", "items": [["再設定ボタンを選択", "ペット情報のサブ能力の下にある再設定ボタンを押します。", "reset_button"], ["素材ペットを選択", "右側のリストから素材にするプラチナペットを1体選びます。", "reset_material"], ["ポイントかコインを選択", "現在の能力と素材ペットを確認し、ポイントまたはコインを選びます。", "reset_confirm"], ["結果を確認", "変更前と変更後のサブ能力を見比べて確認します。"]]} ] },

      { id: "notes", nav: "注意事項", title: "再設定の前にご確認ください", q: "",
        blocks: [
          {"type": "alert", "text": "<b>再設定後は、以前のサブ能力に戻すことはできません。</b>消費したペットとポイント・コインも元に戻せません。"},
          {"type": "facts", "items": [["結果はランダム", "同じサブ能力がもう一度出ることもあります。"], ["強化も一緒に変更", "Lv.12以上のペットは、強化が付くサブ能力も決め直されます。同じ能力に2回付くこともあります。"], ["素材ペット", "素材にしたペットのレベルと経験値は戻りません。大切なペットは事前にロックしてください。"]]} ] }
    ]
  }
};
