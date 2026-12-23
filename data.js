window.NOTICE = {
  updated: "2026-12-23",
  kr: {
    site: "펫 가이드", ribbon: "2026/12/23 업데이트", title: "펫 시스템 개선",
    lead: "펫의 서브 능력이 더 강해졌습니다! 달라진 펫 시스템을 지금 바로 확인하세요!",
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
      { id: "overview", nav: "12/23 변경 사항", title: "12/23 업데이트로 이렇게 바뀌었습니다", q: "서브 능력이 더 강해지고, 펫 뽑기에서도 플래티넘 펫을 획득할 수 있습니다.",
        blocks: [
          {"type": "boost", "tag": "서브 능력 상향", "title": "플래티넘 펫 2차 강화, <em>최대 2배</em>", "text": "업데이트 전 → 후 수치입니다. 같은 서브 능력이 두 번(<span style='white-space:nowrap'>Lv.12 · 15</span>) 강화되었을 때 기준입니다.", "times": "{n}배", "foot": "골드 펫과 플래티넘 펫의 <b>1차 강화 수치도 함께 상향</b>되었습니다.<br><b>이미 강화한 펫에도 자동으로 적용</b>됩니다.", "btn": "모든 능력 수치 보기", "items": [["3점 슛 성공률", "3점 슛 성공률"], ["중거리 슛 성공률", "중거리 슛 성공률"], ["스틸 성공률", "스틸 성공률"], ["일반 이동 속도", "일반 이동 속도"]]},
          {"type": "keys", "items": [["서브 능력 강화 수치 상향", "골드는 1차, 플래티넘은 1 · 2차 강화 수치 상승"], ["펫 뽑기에서 플래티넘 획득", "5% 확률로 플래티넘 펫 등장"], ["골드 펫 확률 2배", "펫 뽑기 골드 확률 5% → 10%"], ["신규 플래티넘 펫 2종", "스네이키 · 스니키 추가"], ["이미 강화한 펫에도 적용", "따로 할 일 없이 새 수치로 적용"]]},
          {"type": "compare", "label": "변경 전과 후 한눈에 보기", "head": ["구분", "변경 전", "변경 후"], "rows": [["골드 펫 1차 강화<br>(3점 슛 성공률 예시)", "4%", "6%", "up"], ["플래티넘 펫 1차 강화<br>(3점 슛 성공률 예시)", "4%", "6%", "up"], ["플래티넘 펫 2차 강화<br>(3점 슛 성공률 예시)", "6%", "12%", "up"], ["펫 뽑기 플래티넘 확률", "0%", "5%", "up"], ["펫 뽑기 골드 확률", "5%", "10%", "up"], ["펫 뽑기 브론즈 확률", "70%", "60%", "change"], ["플래티넘 펫 종류", "26종", "28종 (신규 2종 추가)", "up"], ["서브 능력이 처음 등장할 때의 수치<br>(3점 슛 성공률 예시)", "2%", "2%", "keep"]], "note": "모든 서브 능력의 수치는 '서브 능력 상향'에서, 등급별 확률은 '펫 뽑기 확률'에서 확인할 수 있습니다."} ] },

      { id: "subup", nav: "서브 능력 상향", title: "서브 능력, 얼마나 강해졌나요?", q: "서브 능력이 강화될 때 오르는 수치가 상향되었습니다. 등급을 눌러 능력별 수치를 확인하세요.",
        blocks: [
          {"type": "subup", "label": "서브 능력 강화 수치 (변경 전 → 변경 후)", "text": "표의 수치는 강화가 적용된 뒤의 최종 수치입니다.", "head": {"name": "서브 능력", "init": "등장", "up1": "1차 강화", "up2": "2차 강화", "before": "변경 전", "after": "변경 후"}, "note": "2차 강화는 같은 서브 능력에 강화가 두 번 적용되었을 때의 수치입니다. 두 번의 강화가 서로 다른 서브 능력에 적용되면 각각 1차 강화 수치가 됩니다."},
          {"type": "facts", "items": [["골드 펫", "1차 강화(Lv.9) 수치가 상향되었습니다."], ["플래티넘 펫", "1차 강화와 2차 강화(Lv.12 · 15) 수치가 모두 상향되었습니다."], ["실버 펫", "강화가 없어 변경되지 않습니다."], ["처음 등장 수치", "서브 능력이 처음 등장할 때의 수치는 그대로입니다."], ["이미 강화한 펫", "이미 강화된 서브 능력에도 변경된 수치가 적용됩니다."]]} ] },

      { id: "rates", nav: "펫 뽑기 확률", title: "펫 뽑기 확률이 어떻게 바뀌었나요?", q: "이제 펫 뽑기(펫 입양)에서 플래티넘 펫을 획득할 수 있습니다.",
        blocks: [
          {"type": "table", "label": "등급별 획득 확률", "head": ["등급", "변경 전", "변경 후", "펫 종류"], "rows": [["플래티넘", "0%", "<b>5%</b>", "28종"], ["골드", "5%", "<b>10%</b>", "15종"], ["실버", "25%", "25%", "4종"], ["브론즈", "70%", "<b>60%</b>", "6종"]], "note": "코인 · 포인트 · 골드 펫 뽑기 티켓 어느 것으로 뽑아도 확률은 같고, 같은 등급의 펫은 모두 같은 확률로 나옵니다."} ] },

      { id: "newpets", nav: "신규 펫", title: "새로 추가된 펫을 소개합니다", q: "플래티넘 등급의 뱀 펫 2종, 스네이키와 스니키가 추가되었습니다.",
        blocks: [
          {"type": "facts", "label": "신규 플래티넘 펫 2종", "items": [["<img src=\"img/pets/40110701.png\" alt=\"\" width=\"72\" height=\"72\" style=\"display:block;margin-bottom:4px\">스네이키", "고유 능력: <b>페이스업 이동 속도</b><span class='mx'><small>최대 Lv.15</small><strong>13.8cm/s</strong></span><span class='mx0'>Lv.1 1.2cm/s</span>"], ["<img src=\"img/pets/40110702.png\" alt=\"\" width=\"72\" height=\"72\" style=\"display:block;margin-bottom:4px\">스니키", "고유 능력: <b>퀵 점퍼 성공률</b><span class='mx'><small>최대 Lv.15</small><strong>5%</strong></span><span class='mx0'>Lv.1 0.3%</span>"]]},
          {"type": "facts", "label": "얻는 곳", "items": [["펫 입양", "5% 확률로 나오는 플래티넘 펫 28종에 포함됩니다."], ["펫 조합", "조합 결과로 나오는 플래티넘 펫에도 포함됩니다."], ["두근두근 플래티넘 펫 박스", "신규 뱀 펫 2종의 등장 확률이 7배입니다."], ["나샤 궁극 지원팩", "뱀 펫 선택상자가 들어 있습니다."]]},
          {"type": "table", "label": "레벨별 고유 능력 수치", "text": "스네이키는 페이스업 이동 속도, 스니키는 퀵 점퍼 성공률입니다.", "head": ["레벨", "스네이키", "스니키"], "rows": [["Lv.1", "1.2cm/s", "0.3%"], ["Lv.2", "1.8cm/s", "0.7%"], ["Lv.3", "3cm/s", "1%"], ["Lv.4", "3.6cm/s", "1.3%"], ["Lv.5", "4.8cm/s", "1.7%"], ["Lv.6", "5.4cm/s", "2%"], ["Lv.7", "6.6cm/s", "2.3%"], ["Lv.8", "7.2cm/s", "2.7%"], ["Lv.9", "8.4cm/s", "3%"], ["Lv.10", "9cm/s", "3.3%"], ["Lv.11", "10.2cm/s", "3.7%"], ["Lv.12", "10.8cm/s", "4%"], ["Lv.13", "12cm/s", "4.3%"], ["Lv.14", "12.6cm/s", "4.7%"], ["<span class='mxr'>Lv.15</span>", "<b>13.8cm/s</b>", "<b>5%</b>"]]} ] }
    ]
  },

  en: {
    site: "Pet Guide", ribbon: "Dec 23, 2026 Update", title: "Pet System Update",
    lead: "Your pets' Sub Abilities are now stronger! Check out the improved Pet System now!",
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
      { id: "overview", nav: "Dec. 23rd Changes", title: "What Changed in the Dec. 23rd Update", q: "Sub Abilities are stronger, and Platinum pets can now be obtained from Adoption.",
        blocks: [
          {"type": "boost", "tag": "Sub Ability Boost", "title": "Platinum Pet 2nd Upgrade: <em>Up to 2x</em>", "text": "Values before → after the update, when the same Sub Ability is upgraded twice (<span style='white-space:nowrap'>Lv.12 · 15</span>).", "times": "{n}x", "foot": "<b>1st upgrade values are also higher</b> for Gold and Platinum pets.<br><b>Pets you have already upgraded get the new values automatically.</b>", "btn": "See All Values", "items": [["3점 슛 성공률", "3 Point Shot Success Rate"], ["중거리 슛 성공률", "Mid Range Shot Success Rate"], ["스틸 성공률", "Steal Success Rate"], ["일반 이동 속도", "Normal Moving Speed"]]},
          {"type": "keys", "items": [["Stronger Sub Ability Upgrades", "Gold: 1st upgrade, Platinum: 1st and 2nd upgrades"], ["Platinum Pets from Adoption", "Platinum pets appear at a 5% rate"], ["Double the Gold Rate", "Gold rate in Adoption: 5% → 10%"], ["2 New Platinum Pets", "Snakey and Sneaky added"], ["Applies to Upgraded Pets Too", "New values apply automatically"]]},
          {"type": "compare", "label": "Before and After at a Glance", "head": ["Category", "Before", "After"], "rows": [["Gold pets, 1st upgrade<br>(e.g. 3 Point Shot Success Rate)", "4%", "6%", "up"], ["Platinum pets, 1st upgrade<br>(e.g. 3 Point Shot Success Rate)", "4%", "6%", "up"], ["Platinum pets, 2nd upgrade<br>(e.g. 3 Point Shot Success Rate)", "6%", "12%", "up"], ["Platinum rate in Adoption", "0%", "5%", "up"], ["Gold rate in Adoption", "5%", "10%", "up"], ["Bronze rate in Adoption", "70%", "60%", "change"], ["Platinum pet types", "26 types", "28 types (2 new)", "up"], ["Initial Sub Ability value<br>(e.g. 3 Point Shot Success Rate)", "2%", "2%", "keep"]], "note": "See Sub Ability Boost for all Sub Ability values, and Adoption Rates for the rates by grade."} ] },

      { id: "subup", nav: "Sub Ability Boost", title: "How much stronger are Sub Abilities?", q: "The values gained when a Sub Ability is upgraded have been increased. Select a grade to see the values for each ability.",
        blocks: [
          {"type": "subup", "label": "Sub Ability Upgrade Values (Before → After)", "text": "The values shown are the final values after the upgrade is applied.", "head": {"name": "Sub Ability", "init": "Initial", "up1": "1st Upgrade", "up2": "2nd Upgrade", "before": "Before", "after": "After"}, "note": "The 2nd upgrade value applies when the same Sub Ability is upgraded twice. If the 2 upgrades go to different Sub Abilities, each one gets the 1st upgrade value."},
          {"type": "facts", "items": [["Gold Pets", "The 1st upgrade (Lv.9) value has been increased."], ["Platinum Pets", "Both the 1st and 2nd upgrade (Lv.12 · 15) values have been increased."], ["Silver Pets", "No change, as Silver pets have no upgrades."], ["Initial Value", "The value when a Sub Ability first appears stays the same."], ["Already Upgraded Pets", "The new values also apply to Sub Abilities you have already upgraded."]]} ] },

      { id: "rates", nav: "Adoption Rates", title: "How have the Adoption rates changed?", q: "Platinum pets can now be obtained from Adoption.",
        blocks: [
          {"type": "table", "label": "Rates by Grade", "head": ["Grade", "Before", "After", "Pet Types"], "rows": [["Platinum", "0%", "<b>5%</b>", "28"], ["Gold", "5%", "<b>10%</b>", "15"], ["Silver", "25%", "25%", "4"], ["Bronze", "70%", "<b>60%</b>", "6"]], "note": "The rates are the same whether you use Coins, Points or Gold Pet Adoption Tickets, and all pets within the same grade have an equal chance."} ] },

      { id: "newpets", nav: "New Pets", title: "Meet the New Pets", q: "2 new Platinum snake pets, Snakey and Sneaky, have been added.",
        blocks: [
          {"type": "facts", "label": "2 New Platinum Pets", "items": [["<img src=\"img/pets/40110701.png\" alt=\"\" width=\"72\" height=\"72\" style=\"display:block;margin-bottom:4px\">Snakey", "Unique Ability: <b>Face Up Move Speed</b><span class='mx'><small>Max Lv.15</small><strong>13.8cm/s</strong></span><span class='mx0'>Lv.1 1.2cm/s</span>"], ["<img src=\"img/pets/40110702.png\" alt=\"\" width=\"72\" height=\"72\" style=\"display:block;margin-bottom:4px\">Sneaky", "Unique Ability: <b>Quick Jumper Success Rate</b><span class='mx'><small>Max Lv.15</small><strong>5%</strong></span><span class='mx0'>Lv.1 0.3%</span>"]]},
          {"type": "facts", "label": "How to Get", "items": [["Adopt Pet", "Included in the 28 Platinum pets that appear at a 5% rate."], ["Pet Combination", "Included in the Platinum pets you can get from Combination."], ["Platinum Pet Surprise Box", "7x higher chance for the 2 new snake pets."], ["Nasha's Ultimate Support Pack", "Includes a Snake Pet Selection Box."]]},
          {"type": "table", "label": "Unique Ability Value by Level", "text": "Snakey: Face Up Move Speed · Sneaky: Quick Jumper Success Rate", "head": ["Level", "Snakey", "Sneaky"], "rows": [["Lv.1", "1.2cm/s", "0.3%"], ["Lv.2", "1.8cm/s", "0.7%"], ["Lv.3", "3cm/s", "1%"], ["Lv.4", "3.6cm/s", "1.3%"], ["Lv.5", "4.8cm/s", "1.7%"], ["Lv.6", "5.4cm/s", "2%"], ["Lv.7", "6.6cm/s", "2.3%"], ["Lv.8", "7.2cm/s", "2.7%"], ["Lv.9", "8.4cm/s", "3%"], ["Lv.10", "9cm/s", "3.3%"], ["Lv.11", "10.2cm/s", "3.7%"], ["Lv.12", "10.8cm/s", "4%"], ["Lv.13", "12cm/s", "4.3%"], ["Lv.14", "12.6cm/s", "4.7%"], ["<span class='mxr'>Lv.15</span>", "<b>13.8cm/s</b>", "<b>5%</b>"]]} ] }
    ]
  },

  jp: {
    site: "ペットガイド", ribbon: "2026/12/23 アップデート", title: "ペットシステム改善",
    lead: "ペットのサブ能力がさらに強くなりました！新しくなったペットシステムを今すぐチェック！",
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
      { id: "overview", nav: "12/23の変更点", title: "12/23アップデートの変更点", q: "サブ能力がさらに強くなり、ペットガチャでもプラチナペットを獲得できるようになりました。",
        blocks: [
          {"type": "boost", "tag": "サブ能力を上方修正", "title": "プラチナペットの2回目の強化が<em>最大2倍</em>", "text": "アップデート前 → 後の数値です。同じサブ能力が2回（<span style='white-space:nowrap'>Lv.12・15</span>）強化された場合の数値です。", "times": "{n}倍", "foot": "ゴールドとプラチナの<b>1回目の強化数値も上昇</b>しました。<br><b>強化済みのペットにも自動で適用</b>されます。", "btn": "すべての数値を見る", "items": [["3점 슛 성공률", "3点シュートの成功率上昇"], ["중거리 슛 성공률", "ミドルシュートの成功率"], ["스틸 성공률", "スティールの成功率"], ["일반 이동 속도", "一般の移動速度"]]},
          {"type": "keys", "items": [["サブ能力強化の数値を上方修正", "ゴールドは1回目、プラチナは1・2回目の強化数値が上昇"], ["ペットガチャでプラチナ<span style='white-space:nowrap'>獲得</span>", "5%の確率でプラチナペットが<span style='white-space:nowrap'>登場</span>"], ["ゴールドの確率が2倍", "ペットガチャのゴールド確率 5% → 10%"], ["新規プラチナペット2種", "スネイキー・スニーキーを追加"], ["強化済みのペットにも適用", "特別な操作なしで新しい数値を適用"]]},
          {"type": "compare", "label": "変更前と変更後の比較", "head": ["区分", "変更前", "変更後"], "rows": [["ゴールドペット 1回目の強化<br>（例：3点シュートの成功率上昇）", "4%", "6%", "up"], ["プラチナペット 1回目の強化<br>（例：3点シュートの成功率上昇）", "4%", "6%", "up"], ["プラチナペット 2回目の強化<br>（例：3点シュートの成功率上昇）", "6%", "12%", "up"], ["ペットガチャのプラチナ確率", "0%", "5%", "up"], ["ペットガチャのゴールド確率", "5%", "10%", "up"], ["ペットガチャのブロンズ確率", "70%", "60%", "change"], ["プラチナペットの種類", "26種", "28種（新規2種を追加）", "up"], ["サブ能力の初期数値<br>（例：3点シュートの成功率上昇）", "2%", "2%", "keep"]], "note": "すべてのサブ能力の数値は「サブ能力の強化」、等級別の確率は「ペットガチャ確率」でご確認いただけます。"} ] },

      { id: "subup", nav: "サブ能力の強化", title: "サブ能力はどれくらい強くなりましたか？", q: "サブ能力が強化されたときに上がる数値を上方修正しました。等級を選ぶと、能力ごとの数値を確認できます。",
        blocks: [
          {"type": "subup", "label": "サブ能力強化の数値（変更前 → 変更後）", "text": "表の数値は、強化が適用された後の最終的な数値です。", "head": {"name": "サブ能力", "init": "初期", "up1": "1回目の強化", "up2": "2回目の強化", "before": "変更前", "after": "変更後"}, "note": "2回目の強化は、同じサブ能力が2回強化されたときの数値です。2回の強化が別々のサブ能力に適用された場合は、それぞれ1回目の強化の数値になります。"},
          {"type": "facts", "items": [["ゴールドペット", "1回目の強化（Lv.9）の数値が上がりました。"], ["プラチナペット", "1回目と2回目の強化（Lv.12・15）の数値がどちらも上がりました。"], ["シルバーペット", "強化がないため、変更はありません。"], ["初期数値", "サブ能力が最初に登場するときの数値はそのままです。"], ["強化済みのペット", "すでに強化されたサブ能力にも、変更後の数値が適用されます。"]]} ] },

      { id: "rates", nav: "ペットガチャ確率", title: "ペットガチャの確率はどう変わりましたか？", q: "ペットガチャ（ペット養子縁組）でプラチナペットを獲得できるようになりました。",
        blocks: [
          {"type": "table", "label": "等級別の獲得確率", "head": ["等級", "変更前", "変更後", "ペットの種類"], "rows": [["プラチナ", "0%", "<b>5%</b>", "28種"], ["ゴールド", "5%", "<b>10%</b>", "15種"], ["シルバー", "25%", "25%", "4種"], ["ブロンズ", "70%", "<b>60%</b>", "6種"]], "note": "コイン・ポイント・ゴールドペット養子縁組チケットのどれで引いても確率は同じで、同じ等級のペットはすべて同じ確率で登場します。"} ] },

      { id: "newpets", nav: "新規ペット", title: "新しく追加されたペットをご紹介", q: "プラチナ等級のヘビペット2種、スネイキーとスニーキーが追加されました。",
        blocks: [
          {"type": "facts", "label": "新規プラチナペット2種", "items": [["<img src=\"img/pets/40110701.png\" alt=\"\" width=\"72\" height=\"72\" style=\"display:block;margin-bottom:4px\">スネイキー", "固有能力：<b>フェイスアップの移動速度</b><span class='mx'><small>最大 Lv.15</small><strong>13.8cm/s</strong></span><span class='mx0'>Lv.1 1.2cm/s</span>"], ["<img src=\"img/pets/40110702.png\" alt=\"\" width=\"72\" height=\"72\" style=\"display:block;margin-bottom:4px\">スニーキー", "固有能力：<b>クィックジャンパーの成功率</b><span class='mx'><small>最大 Lv.15</small><strong>5%</strong></span><span class='mx0'>Lv.1 0.3%</span>"]]},
          {"type": "facts", "label": "入手方法", "items": [["ペット養子縁組", "5%の確率で登場するプラチナペット28種に含まれます。"], ["ペット合成", "合成の結果として登場するプラチナペットにも含まれます。"], ["ドキドキプラチナペットボックス", "新ヘビペット2種の出現確率が7倍です。"], ["ナシャ究極サポートパック", "ヘビペット選択ボックスが入っています。"]]},
          {"type": "table", "label": "レベル別の固有能力の数値", "text": "スネイキーはフェイスアップの移動速度、スニーキーはクィックジャンパーの成功率です。", "head": ["レベル", "スネイキー", "スニーキー"], "rows": [["Lv.1", "1.2cm/s", "0.3%"], ["Lv.2", "1.8cm/s", "0.7%"], ["Lv.3", "3cm/s", "1%"], ["Lv.4", "3.6cm/s", "1.3%"], ["Lv.5", "4.8cm/s", "1.7%"], ["Lv.6", "5.4cm/s", "2%"], ["Lv.7", "6.6cm/s", "2.3%"], ["Lv.8", "7.2cm/s", "2.7%"], ["Lv.9", "8.4cm/s", "3%"], ["Lv.10", "9cm/s", "3.3%"], ["Lv.11", "10.2cm/s", "3.7%"], ["Lv.12", "10.8cm/s", "4%"], ["Lv.13", "12cm/s", "4.3%"], ["Lv.14", "12.6cm/s", "4.7%"], ["<span class='mxr'>Lv.15</span>", "<b>13.8cm/s</b>", "<b>5%</b>"]]} ] }
    ]
  }
};
