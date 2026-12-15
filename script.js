/* 試験の問題データは exam/exam13.js にある。試験日にサーバーへ置くと、第13回が開く */
const exam14=(typeof window!=='undefined'&&window.EXAM13)?window.EXAM13:null;
const EXAM_OPEN=!!exam14;
const lessons=[
{n:1,title:"社会人の基本と自己紹介",office:"Word",goal:"挨拶・時間・身だしなみ・職場での態度を理解し、読みやすい自己紹介文書を作る。",
learn:["出勤・退勤時の挨拶","時間を守る／遅れる場合の連絡","相手に合わせた丁寧な話し方","Word：文字入力、フォント、段落、配置、箇条書き、保存"],
phrases:["おはようございます。","本日からよろしくお願いいたします。","お先に失礼いたします。"],
task:"あなたは新入社員です。上司や同僚に自分を紹介する「社員プロフィール」をWordで1ページ作成してください。",
instructions:["A4縦・1ページ","タイトル「自己紹介」","氏名・出身・学んでいること・得意なこと・仕事で頑張りたいことを記載","見出しと箇条書きを使用","ファイル名：学籍番号_氏名_自己紹介.docx","完成後、誤字とファイル名を確認して提出"],
eval:"挨拶・態度20／Word操作30／内容30／読みやすさ10／提出ルール10"},
{n:2,title:"指示の受け方・確認・質問",office:"Word",goal:"業務指示から「何を・いつまでに・どのように」を整理し、不明点を確認できる。",
learn:["指示中はメモを取る","期限・目的・提出先を復唱する","分からないまま作業を始めない","Word：表、箇条書き、罫線"],
phrases:["確認ですが、提出期限は○月○日でよろしいでしょうか。","○○という理解でよろしいでしょうか。","すみません、もう一度お願いできますか。"],
task:"上司から渡された業務指示を読み、「業務指示整理シート」をWordで作成してください。",
instructions:["表に「仕事の目的／作業内容／期限／提出先／確認したいこと」を整理","不明な指示を1つ見つけ、上司への質問文を書く","重要な期限を目立たせる","ファイル名：学籍番号_氏名_業務指示.docx"],
eval:"指示理解30／質問・確認20／Word操作25／文書の正確さ15／提出10"},
{n:3,title:"報告・連絡・相談（報連相）",office:"Word",goal:"仕事の状況を、結論を先にして簡潔に報告できる。",
learn:["報告・連絡・相談の違い","悪い情報ほど早く報告","結論→理由→詳細","Word：ビジネス報告書の構成"],
phrases:["○○についてご報告します。","現在、○○まで完了しています。","問題が発生したため、ご相談があります。"],
task:"「予定していた作業が期限までに終わらない」という状況を読み、上司への業務報告書を作成してください。",
instructions:["結論を最初に書く","現在の状況・原因・対応案・必要な相談を書く","A4 1ページ以内","ファイル名：学籍番号_氏名_業務報告.docx"],
eval:"報連相30／内容25／Word操作20／文章表現15／提出10"},
{n:4,title:"電話応対・来客対応",office:"Word",goal:"電話・来客時の基本的な受け答えと、正確な伝言ができる。",
learn:["会社名と自分の名前を名乗る","相手の会社名・氏名・用件を確認","復唱して確認","来客時の挨拶と案内","Word：表を使った帳票作成"],
phrases:["お電話ありがとうございます。○○株式会社の△△でございます。","恐れ入りますが、お名前をもう一度お願いいたします。","担当者に申し伝えます。"],
task:"電話の会話例から必要事項を抜き出し、Wordで「電話伝言票」を作成してください。",
instructions:["日時・宛先・相手会社名・氏名・電話番号・用件・折返し要否・受信者を表にする","重要事項を見落とさない","ファイル名：学籍番号_氏名_電話伝言票.docx"],
eval:"情報の正確さ30／応対表現25／Word帳票25／確認10／提出10"},
{n:5,title:"ビジネスメールと文書",office:"Word",goal:"件名・宛名・本文・署名を整え、依頼やお詫びを適切に伝える。",
learn:["分かりやすい件名","宛名・挨拶・要件・結び・署名","添付ファイルの確認","CC/BCCの基本","Word：案内文・社外文書"],
phrases:["お世話になっております。","お手数をおかけしますが、ご確認をお願いいたします。","申し訳ございません。"],
task:"取引先へ「会議日程の変更」をお願いするメール文と、Wordの会議案内文を作成してください。",
instructions:["メールは件名から署名まで作成","変更前／変更後の日時を明確にする","Word案内文には日時・場所・内容・問い合わせ先を記載","添付する前提でファイル名も適切にする","ファイル名：学籍番号_氏名_日程変更メール.docx、ファイル名：学籍番号_氏名_案内文.docx"],
eval:"メール構成25／敬語20／Word文書25／情報の正確さ20／提出10"},
{n:6,title:"Excelで仕事① 表と基本集計",office:"Excel",goal:"会社の数値データを正確に入力・計算・確認できる。",
learn:["表の基本構造","数値・日付・通貨表示","SUM・AVERAGE・MAX・MIN","数式を使い手計算を減らす","Excel：セル書式、罫線、列幅"],
phrases:["売上を集計しました。","平均は○○円です。","数値を再確認いたします。"],
task:"店舗別売上データをExcelに入力し、合計・平均・最大・最小を求める売上集計表を作成してください。",
instructions:["見出しを分かりやすく整える","計算は関数を使用","金額は桁区切り表示","入力値と計算結果を確認","ファイル名：学籍番号_氏名_売上集計.xlsx"],
eval:"計算の正確さ35／関数25／表の見やすさ20／確認10／提出10"},
{n:7,title:"Excelで仕事② 判断・検索・整理",office:"Excel",goal:"条件に合うデータを見つけ、業務上必要な情報を整理できる。",
learn:["IF・COUNTIF","並べ替え・フィルター","条件付き書式の考え方","元データを壊さない"],
phrases:["目標未達は○件です。","該当するデータを確認しました。","この条件で抽出しました。"],
task:"営業実績表から、目標未達の担当者を判定・抽出し、件数を集計してください。",
instructions:["IFで達成／未達を判定","COUNTIFで未達件数を集計","フィルターで未達のみ表示","元データは削除しない","ファイル名：学籍番号_氏名_実績管理.xlsx"],
eval:"判定・関数35／抽出20／正確さ20／データ管理15／提出10"},
{n:8,title:"Excelで分析して報告",office:"Excel",goal:"グラフを使い、数字から分かったことを文章で説明できる。",
learn:["目的に合うグラフ","比較と推移の違い","数字→事実→考察","グラフのタイトル・単位"],
phrases:["グラフから○○が分かります。","前月と比較して○％増加しました。","原因として○○が考えられます。"],
task:"3か月分の売上データを集計し、グラフを作り、「分かったこと」を3点書いてください。",
instructions:["商品別または月別に集計","目的に合うグラフを1つ以上作成","タイトル・凡例・単位を確認","事実と自分の考えを区別して記載","ファイル名：学籍番号_氏名_売上分析.xlsx"],
eval:"集計25／グラフ25／読み取り25／説明15／提出10"},
{n:9,title:"会議・打ち合わせ・議事録",office:"Word＋Excel",goal:"会議でメモを取り、決定事項と担当・期限を整理した議事録を作れる。",
learn:["発言・質問のタイミング","賛成・反対・確認の表現","決定事項と意見を区別","議事録：日時、参加者、議題、決定事項、ToDo"],
phrases:["質問してもよろしいでしょうか。","私は○○がよいと思います。","確認ですが、担当は○○さんでよろしいでしょうか。"],
task:"模擬会議の内容を整理し、Wordで議事録を作成してください。必要な数値はExcel資料から確認します。",
instructions:["会議情報・議題・主な意見・決定事項を記録","ToDoは「誰が／何を／いつまで」を明記","Excelの数値を転記する場合は間違いがないか確認","ファイル名：学籍番号_氏名_議事録.docx"],
eval:"議事録30／情報整理25／会議表現15／Office操作20／提出10"},
{n:10,title:"PowerPointで分かりやすい報告資料",office:"PowerPoint＋Excel",goal:"数字を根拠に、上司が短時間で理解できる報告資料を作成できる。",
learn:["1スライド1メッセージ","タイトルで結論を伝える","文字を詰め込みすぎない","Excelグラフの活用","口頭発表ではなく、資料だけでも内容が伝わる構成"],
phrases:["○○について資料にまとめました。","結論は○○です。","ご確認をお願いいたします。"],
task:"第8回の売上分析を使い、上司に提出する3～5枚のPowerPoint報告資料を作成してください。",
instructions:["表紙／結論／根拠となるグラフ／考察または改善案を含める","長文をそのまま貼らない","資料だけを見ても要点が分かるようにする","数値とグラフが一致しているか確認","ファイル名：学籍番号_氏名_売上報告.pptx"],
eval:"構成30／PPT操作25／根拠25／分かりやすさ10／提出10"},
{n:11,title:"資料の仕上げと発表の準備",office:"PowerPoint＋Excel",goal:"資料を見やすく仕上げ、1分間で「結論→根拠→お願い」の順に話せる準備を整える。",
learn:["配色は3色以内","文字の大きさの目安（タイトル24pt以上、本文14pt以上）","強調は1枚につき1か所","グラフは注目する線・棒だけを目立たせる","発表の構成（結論→根拠→お願い）と、発表メモ（ノート欄）の作り方","数字の伝え方（「約13パーセント増えました」）","スライドショーの操作と、1分間の時間の測り方"],
phrases:["資料を見やすく整えました。","結論から申し上げます。","根拠は、こちらのグラフのとおりです。","ご確認をお願いいたします。"],
task:"あなたに割り当てられた「改善前の資料」を、見せ方の観点で直し、ノート欄に発表メモを書いて、1分間の発表を練習してください。数字と結論は変えません。",
instructions:["改善前の資料と集計データをダウンロードし、資料を別名で保存する（表紙の「資料No.」は消さない）","色を3色以内にそろえる。タイトルは24pt以上、本文は14pt以上にする","強調は、1枚につき1か所にする（太字・色・囲みのどれか）","グラフは、注目する線または棒だけを目立たせる。タイトル・軸ラベル（単位）・凡例を付ける","結論のスライドは、見出しを「結論」だけにせず、結論を1文で書いたタイトルにする。「良い点」と「課題」の両方が伝わるようにする","数字と結論を、集計データと照らして確認する","各スライドのノート欄に、発表メモを書く（結論→根拠→お願いの順、全体で300字前後。数字は話し言葉で書く）","想定される質問を1つ考え、答えをノート欄の最後に書く","スライドショーで、ひとりで1分間（±10秒）の練習をする（時間を測る）","ファイル名「学籍番号_氏名_報告資料2.pptx」を付けて保存する（提出はなし。Extra②の発表で使う）"],
checkTitle:"保存前チェック",
checks:["色は3色以内、タイトル24pt以上・本文14pt以上になっている","強調は1枚につき1か所になっている","結論のスライドのタイトルが、結論を1文で書いたものになっている","ノート欄に発表メモ（結論→根拠→お願い）と、想定される質問・答えが書いてある","1分（±10秒）で話す練習をした","ファイル名が「学籍番号_氏名_報告資料2.pptx」になっている"],
eval:"見せ方30／発表メモ25／PowerPoint操作20／内容の正確さ15／ファイル名・保存のルール10"},
{n:12,title:"プレゼンテーション（発表）",office:"PowerPoint",goal:"Extra①で準備した発表を行い、聞き手の評価を受けて、良かった点と改善点を振り返る。",
learn:["発表の構成（結論→根拠→お願い）の確認","数字の伝え方（話し言葉で言う）","話し方（結論を先に、ゆっくり、聞き手を見る）","質問への答え方","聞き手の心構え（最後まで聞き、良かった点を見つける）"],
phrases:["結論から申し上げます。","根拠は、こちらのグラフのとおりです。","ご確認をお願いいたします。","ご質問ありがとうございます。確認して、後ほどご回答いたします。"],
task:"Extra①で仕上げた資料を使い、全員の前で1人ずつ、1分間の発表をしてください。聞き手は、評価シートに記入します。",
instructions:["発表の前に、Extra①の資料（ノート欄に発表メモ入り）を、すぐ開ける状態にしておく","発表の順番と、評価シートの書き方を確認する","自分の順番になったら、スライドショーで、1分間（±10秒）で発表する","ほかの人の発表では、聞き手として評価シートに記入する（発表者ごとに1枚）","全員の発表が終わったら、評価をもとに、良かった点・改善点を1つずつ振り返る","提出物はありません。評価シートを教員に渡す"],
checkTitle:"発表前チェック",
checks:["Extra①の資料（ノート欄に発表メモ入り）をすぐ開ける","発表の順番と、評価シートの書き方を確認した","結論から話し、数字を話し言葉で言えるように練習した","1分（±10秒）で話せるように練習した","聞き手として、最後まで静かに聞く準備ができている"],
evalNote:"発表の内容だけでなく、「結論から話せたか」「相手に伝わる話し方か」「聞き手として最後まで聞けたか」も評価します。",
eval:"発表の構成30／話し方（声・速さ・視線）25／数字の伝え方15／時間10／発表メモの活用10／聞き手としての態度10"},
{n:13,title:"総合演習①：進め方を学ぶ",office:"Word＋Excel＋PowerPoint",goal:"上司の指示から成果物の提出まで、一連の仕事を自分で進める。",
learn:["指示→確認→作業→チェック→提出","複数Officeソフトの使い分け","期限とファイル管理","問題があれば相談する","PowerPointの見せ方の目安（文字の大きさ・色・強調）"],
phrases:["承知しました。確認ですが、○○でよろしいでしょうか。","作業が完了しましたので、提出いたします。","○○について問題があり、ご相談があります。"],
task:"あなたは営業部の新人です。売上データを分析し、上司が確認できる報告資料一式を作成してください。",
instructions:["指示書から目的・期限・成果物を確認","Excel(学籍番号_名前_総合演習集計.xlsx)：用意された表の空いているセルに関数を入れ、グラフを2つ作る","Word(学籍番号_名前_総合演習報告書.docx)：配布されたWordテンプレートを使い、日付・学籍番号・氏名・タイトルを入力して、結論・根拠の表・問題点・改善案（各1つ以上）を書く（A4 1ページ）","PowerPoint(学籍番号_名前_総合演習報告資料.pptx)：テンプレート（4枚）を使い、灰色の【書くこと】に沿って書く（文字の大きさは、タイトル24pt以上・本文14pt以上が目安）","時間の目安：Excel 20分・Word 15分・PowerPoint 15分・見直しと提出 10分","Word・Excel・PowerPoint間で数字が一致しているか確認","各ファイルは指定ルールで保存し、期限までに提出"],
eval:"指示理解20／Excel20／Word20／PPT20／正確さ10／提出・仕事の進め方10"},
{n:15,title:"総合演習②：本番と同じ形で練習",office:"Word＋Excel＋PowerPoint",goal:"試験と同じ形の課題を、時間を計りながら、指示書を読むところから提出まで自分で進める。",
learn:["試験と同じ流れ（指示書→Excel→Word→PowerPoint→見直し）","時間配分（Excel 20分・Word 15分・PowerPoint 15分・見直し 10分）","資料No.・学籍番号・氏名の入れ方","まず合格ラインを満たし、それから仕上げる"],
phrases:["承知しました。確認ですが、○○でよろしいでしょうか。","○○についてまとめましたので、提出いたします。","ご確認をお願いいたします。"],
task:"【本番と同じ形の練習】業務指示書とデータを確認し、60分を目安に、Excel分析・Word報告書・PowerPoint報告資料の3つを作成して提出してください。",
instructions:["「7. 練習用資料」で、指示書・データ・Word・PowerPointのテンプレートを確認し、ダウンロードする","時間を計り始める。指示書を読み、不明点があれば教員へ確認する","Excel（学籍番号_氏名_総合演習2集計.xlsx）：黄色のセルに学籍番号・氏名を入力し、用意された表の空いているセルに関数を入れ、グラフを2つ作る","Word（学籍番号_氏名_総合演習2報告書.docx）：配布されたWordテンプレートを使い、日付・学籍番号・氏名・タイトルを入力して、結論・根拠の表・問題点・改善案（各1つ以上）を書く（A4 1ページ）","PowerPoint（学籍番号_氏名_総合演習2報告資料.pptx）：テンプレート（4枚）の表紙に学籍番号・氏名を入力し、灰色の【書くこと】に沿って書く（「資料No.」は消さない）","時間の目安：Excel 20分・Word 15分・PowerPoint 15分・見直しと提出 10分","3つの成果物で数値・結論が一致しているか確認し、期限までに提出する","かかった時間をメモしておき、試験の時間配分の参考にする"],
checks:["3つのファイルすべてに、資料No.・学籍番号・氏名が入っている","合計・達成率・判定・比率は、関数で求めた","灰色の「（ここに入力）」や【書くこと】が残っていない","3つのファイルで、数字・結論が一致している","ファイル名が「学籍番号_氏名_◯◯」になっている","提出物が3つそろっている（xlsx・docx・pptx）"],
eval:"指示理解15／Excel25／Word20／PowerPoint20／成果物の正確さ10／提出・仕事の進め方10",evalNote:"試験と同じ観点で確認します。時間内に合格ラインまで届いたか、どこで時間がかかったかを、自分でも振り返りましょう。"},
{n:14,title:"総合実技試験",office:"Word＋Excel＋PowerPoint",goal:"会社の仕事を想定し、指示理解・Office操作・ビジネスコミュニケーションを成果物で総合評価する。",
learn:["これまでの総復習","自分で優先順位を考える","提出前チェック","成果物だけで相手に正確に伝える"],
phrases:["○○についてまとめましたので、提出いたします。","ご確認をお願いいたします。","不明点がありましたので、確認させてください。"],
task:"【試験】自分の学籍番号で決まる資料No.の業務指示書とデータを確認し、Excel分析・Word報告書・PowerPoint報告資料の3つを作成して提出してください。",
instructions:["最初に「7. 練習用資料」で自分の学籍番号を入力し、自分の資料No.を確認する", "指示書を読み、不明点があれば教員へ確認する", "Excel（学籍番号_氏名_試験集計.xlsx）：黄色のセルに学籍番号・氏名を入力し、用意された表の空いているセルに関数を入れ、グラフを2つ作る", "Word（学籍番号_氏名_試験報告書.docx）：配布されたWordテンプレートを使い、日付・学籍番号・氏名・タイトルを入力して、結論・根拠の表・問題点・改善案（各1つ以上）を書く（A4 1ページ）", "PowerPoint（学籍番号_氏名_試験報告資料.pptx）：テンプレート（4枚）の表紙に学籍番号・氏名を入力し、灰色の【書くこと】に沿って書く（「資料No.」は消さない）","時間の目安：Excel 20分・Word 15分・PowerPoint 15分・見直しと提出 10分", "発表は行わない。成果物だけで内容が伝わるように作成", "3つの成果物で数値・結論が一致しているか確認", "提出前に内容・ファイル名・保存形式を確認"],
checks:["自分の学籍番号の資料No.のファイルを使った", "3つのファイルすべてに、資料No.・学籍番号・氏名が入っている", "合計・達成率・判定・比率は、関数で求めた","灰色の「（ここに入力）」や【書くこと】が残っていない", "3つのファイルで、数字・結論が一致している", "ファイル名が「学籍番号_氏名_◯◯」になっている", "提出物が3つそろっている（xlsx・docx・pptx）"],
eval:"指示理解15／Excel25／Word20／PowerPoint20／成果物の正確さ10／提出・仕事の進め方10"}
];

const menu=document.getElementById("menu"), home=document.getElementById("home"), lesson=document.getElementById("lesson");
/* 並び順と表示名：中身の番号（n）はそのまま、画面の回番号だけを付け替える
   13＝総合演習①、15＝総合演習②、14＝総合実技試験、11・12＝試験後のExtra */
const ORDER=[1,2,3,4,5,6,7,8,9,10,13,15,14,11,12];
const LABEL={13:"第11回",15:"第12回",14:"第13回",11:"Extra①",12:"Extra②"};
function lessonOf(n){return lessons.find(x=>x.n===n)}
function labelOf(n){return LABEL[n]||("第"+n+"回")}
function orderedLessons(){return ORDER.map(lessonOf).filter(Boolean)}
function isExtra(n){return n===11||n===12}
function build(){
 const L=orderedLessons(), main=L.filter(x=>!isExtra(x.n)), ex=L.filter(x=>isExtra(x.n));
 const locked=x=>x.n===14&&!EXAM_OPEN;
 const btn=x=>locked(x)?`<button class="locked" disabled title="試験日に公開します">${labelOf(x.n)}　${x.title}<br><small>（試験日に公開）</small></button>`:`<button onclick="showLesson(${x.n})">${labelOf(x.n)}　${x.title}</button>`;
 menu.innerHTML='<button class="current" onclick="showHome()">🏠 トップ</button>'+main.map(btn).join("")+(ex.length?'<div class="navSep">Extra（試験のあと）</div>'+ex.map(btn).join(""):"");
 const card=x=>locked(x)?`<div class="courseCard locked"><small>${labelOf(x.n)}｜${x.office}</small><h3>${x.title}</h3><p>試験日に公開します。</p></div>`:`<div class="courseCard" onclick="showLesson(${x.n})"><small>${labelOf(x.n)}｜${x.office}</small><h3>${x.title}</h3><p>${x.goal}</p></div>`;
 document.getElementById("courseCards").innerHTML=main.map(card).join("");
 const ec=document.getElementById("extraCards"); if(ec) ec.innerHTML=ex.map(card).join("");
}
function showHome(){home.classList.add("active");lesson.classList.remove("active");window.scrollTo(0,0)}
function showLesson(n){
 let x=lessonOf(n);
 home.classList.remove("active");lesson.classList.add("active");
 lesson.innerHTML=`<div class="lessonHead"><small>${labelOf(x.n)}</small><h2>${x.title}</h2><div class="meta"><span>使用：${x.office}</span><span>実習中心</span></div><p>${x.goal}</p></div>
 <div class="step"><h3>1. 今日学ぶこと</h3><ul>${x.learn.map(v=>`<li>${v}</li>`).join("")}</ul></div>
 <div class="step"><h3>2. 会社で使う日本語</h3>${x.phrases.map(v=>`<div class="phrase">💬 ${v}</div>`).join("")}</div>
 <div class="step"><h3>3. 実習課題</h3><div class="task"><b>${x.task}</b><h4>作成指示</h4><ol>${x.instructions.map(v=>`<li>${v}</li>`).join("")}</ol></div></div>
 <div class="step"><h3>4. ${x.checkTitle||"提出前チェック"}</h3><div class="checklist">
 ${(x.checks||["指示された内容をすべて行った","数字・氏名・日付・誤字を確認した","見やすい文書・表・スライドになっている","指定されたファイル名になっている","提出期限・提出方法を確認した"]).map(v=>`<label><input type="checkbox"> ${v}</label>`).join("")}</div></div>
 <div class="step"><h3>5. 評価のポイント</h3><div class="notice">${x.eval}</div><p>${x.evalNote||"Office操作だけでなく、「指示を理解したか」「確認・質問ができたか」「相手に伝わるか」「期限やファイル名を守ったか」も評価します。"}</p></div>
 
 <div class="actions"><button class="secondary" onclick="showHome()">トップへ戻る</button></div>
 <p class="footerNote">※ 実際の授業では、教員が配布する指示書・元データ・会社設定に置き換えて使用できます。</p>`;
 window.scrollTo(0,0);
}
function quiz(n){
 const qs=[
 ["仕事の指示が分からないとき、最もよい行動は？",["自分の想像で進める","何もしない","上司に確認する"],2],
 ["提出前に確認するものとして適切なのは？",["ファイル名・内容・期限","文字の色だけ","ファイルサイズだけ"],0]
 ];
 return qs.map((q,i)=>`<div class="quizQ"><b>Q${i+1}. ${q[0]}</b><br>${q[1].map((a,j)=>`<button onclick="this.parentNode.querySelector('.answer').textContent='${j===q[2]?'○ 正解':'× もう一度考えましょう'}'">${a}</button>`).join("")}<div class="answer"></div></div>`).join("");
}
/* 学習済みの記録は使わなくなったので、残っている記録を消す */
try{["bc_done","bc_done_v14"].forEach(k=>localStorage.removeItem(k));}catch(e){}
build();
const v3Steps={"1": ["練習ファイルを開き、［ファイル］→［名前を付けて保存］で自分用のファイルを作ります。", "［レイアウト］でA4・縦になっていることを確認します。", "1行目に「自己紹介」と入力し、中央揃え・太字・18pt程度にします。", "氏名、出身、学んでいること、得意なこと、仕事で頑張りたいことを入力します。", "項目名は太字にし、内容は短い文または箇条書きにします。", "［ホーム］の段落機能で行間や配置を整え、1ページに収めます。", "誤字を確認し、指定されたファイル名で保存します。"], "2": ["画面に表示されている業務指示書を、まず最後まで読みます。", "Wordで新しい文書を作り、［挿入］→［表］から2列×5行程度の表を作ります。", "左列に「目的・作業内容・期限・提出先・確認事項」と入力します。", "指示書から必要な情報を探し、右列へ整理します。", "不明な点を1つ選び、「確認ですが、～でよろしいでしょうか」の形で質問文を書きます。", "期限など重要な部分を太字にします。", "内容とファイル名を確認して保存します。"], "3": ["画面に表示されているケース文を最後まで読み、何が問題かを確認します。", "Wordを開き、タイトル「業務報告書」を中央揃えにします。","報告日、時間、報告者（自分の名前）を右寄せで書きます。",  "宛先を鈴木課長にします。（左寄せ）", "最初に結論を書きます。", "次に「現在の状況」「原因」「対応案」「相談したいこと」の見出しを作ります。", "各見出しの下を2～3文程度で簡潔に書きます。", "A4 1ページに収まるよう余白・行間を整えます。", "完成例を確認し、自分の文章をコピーではなく比較して修正します。"], "4": ["画面に表示されている電話の会話を読み、伝言に必要な内容（日時・宛先・相手会社名・氏名・電話番号・用件・折返し）を会話の中から探してメモします。", "Wordでタイトル「電話伝言票」を作ります。", "［挿入］→［表］で必要項目の表を作ります。", "日時、宛先、相手会社名、氏名、電話番号、用件、折返し、受信者を入力します。", "聞き間違いを防ぐため、数字や固有名詞をケース文と再確認します。", "表の列幅を整え、重要な用件が読みやすい帳票にします。"], "5": ["画面に表示されているメール作成課題を読み、「誰に・何をお願いするか・変更前後」を整理します。", "Wordでメール本文を作り、件名、宛名、挨拶、要件、結び、署名の順に入力します。", "件名は「お願い」だけにせず、用件が分かる内容にします。", "変更前と変更後の日時を箇条書き等で分かりやすくします。", "続けて会議案内文を作り、日時・場所・内容・問い合わせ先を記載します。", "添付するファイル名が相手に分かる名前になっているか確認します。", "敬語・日付・氏名を確認して保存します。"], "6": ["Excel練習データを開き、元データを別名保存します。", "見出し行を太字にし、列幅を調整します。", "合計を表示するセルを選び、［オートSUM］または =SUM(範囲) を入力します。", "平均は =AVERAGE(範囲)、最大は =MAX(範囲)、最小は =MIN(範囲) を使います。", "数式を必要なセルへコピーします。", "金額セルに桁区切りを設定し、見やすい表にします。", "電卓計算ではなく数式になっているか、数値が正しいか確認します。"], "7": ["営業実績データを開き、元ファイルを別名保存します。", "判定列を追加し、最初の行に =IF(実績セル>=目標セル,\"達成\",\"未達\") を入力します。", "フィルハンドルで数式を下の行へコピーします。", "未達件数を =COUNTIF(判定範囲,\"未達\") で求めます。", "［データ］→［フィルター］を設定し、「未達」だけを表示します。", "条件付き書式で「未達」を見つけやすくします（詳しい手順は、下の「条件付き書式を詳しく」を見てください）。", "元の行を削除していないこと、数式範囲が正しいことを確認します。"], "8": ["月別売上データを開き、商品別・月別の数値を確認します。", "必要に応じてSUMで商品別合計または月別合計を作ります。", "比較なら棒グラフ、時間の変化なら折れ線グラフを基本に選びます。", "表の範囲を選択し、［挿入］→［グラフ］から適切な種類を選びます。", "グラフタイトル、凡例、単位を設定します。", "グラフの下または別セルに「分かった事実」を3点書きます。", "事実と推測を混ぜず、「数字→事実→考察」の順で確認します。"], "9": ["画面に表示されている会議資料（予算などの表）と議事録課題を確認します。", "Wordで新しい文書を作り、会議の日時・参加者・議題を入力します。", "会議内容から、単なる意見と「決定事項」を分けて整理します。", "ToDoは「担当者・作業内容・期限」の3点を表にします。", "会議資料の表から必要な数値を確認し、議事録へ正確に転記します。", "会話をすべて書かず、後から仕事を進めるために必要な情報を残します。", "完成例を開き、自分の議事録に抜けがないか確認します。"], "10": ["ダウンロードした報告用Excelを開き、売上データを確認して、別名保存します。", "第8回と同じ手順で、商品別の月ごとの推移がわかる折れ線グラフを作ります。", "グラフと数字から、報告する結論を1つ決めます。", "ダウンロードしたPowerPointテンプレートを開き、1枚目にタイトル、2枚目に結論を入力します。", "Excelで作成したグラフをコピーし、PowerPointへ貼り付けます。", "グラフの近くに、読み取れる事実を短い文章で書きます。", "最後のスライドに考察または改善案を書きます。", "3～5枚に収め、資料だけでも結論と根拠が分かるか確認します。"], "11": ["画面に表示されている「あなたの資料」を確認し、改善前の資料と集計データをダウンロードします。", "資料を開き、［名前を付けて保存］で、指定のファイル名にして保存します。表紙の「資料No.」は消しません。", "まず資料を全部見て、見づらいところ（色の数・文字の大きさ・強調・グラフ）に印をつけます。", "色を3色以内にそろえ、タイトルは24pt以上、本文は14pt以上にします。強調は1枚につき1か所にします。", "グラフは、注目する線または棒だけを目立たせ、タイトル・軸ラベル・凡例を整えます。", "結論のスライドのタイトルを、結論を1文で書いたものに直します。「良い点」と「課題」の両方が伝わるようにし、数字と結論が集計データと一致しているか確認します。", "各スライドのノート欄に、発表メモを書きます（結論→根拠→お願い、全体で300字前後）。数字は、「約13パーセント増えました」のような話し言葉で書きます。", "想定される質問を1つ考え、答えをノート欄の最後に書きます。", "スライドショー（F5キー）で、時計やストップウォッチを使い、ひとりで1分間（±10秒）の練習をします。2回以上練習します。"], "12": ["発表の前に、Extra①の資料（ノート欄に発表メモ入り）を、すぐ開ける状態にしておきます。", "発表の順番と、評価シートの書き方を確認します。", "自分の順番が来たら、スライドショー（F5キー）を始め、「結論から申し上げます。」で話し始めます。", "結論→根拠→お願いの順に、1分（±10秒）で話します。数字は、話し言葉で読み上げます。", "質問されたら、「ご質問ありがとうございます。」と答えます。資料に答えがあれば、グラフや数字を指して答えます。分からないときは、「確認して、後ほどご回答いたします。」と伝えます。", "ほかの人の発表では、聞き手として、評価シートの5項目を記入し、良かった点と改善点を1つずつ書きます（発表者ごとに1枚）。", "全員の発表が終わったら、自分の発表の評価をもとに、良かった点・改善点を1つずつ振り返り、評価シートを教員に渡します。"],  "13": ["最初に画面に表示されている業務指示書を読み、成果物・時間の目安・条件をメモします。", "不明点があれば作業前に教員へ確認します。", "【Excel 20分】総合演習Excelを指定のファイル名で保存し、用意された表の空いているセルに関数を入れ、グラフを2つ作ります。", "【Word 15分】Wordテンプレートを指定のファイル名で保存し、日付・学籍番号・氏名・タイトルを入力します。結論を書き、根拠の表に数字を入れ、問題点・改善案を1つ以上書きます。", "【PowerPoint 15分】PowerPointテンプレート（4枚）を指定のファイル名で保存し、灰色の【書くこと】を消して内容を書き、売上分析にグラフを貼ります。", "【見直し 10分】Excel・Word・PowerPointを並べ、数字と結論が一致しているか、灰色の案内が残っていないかを照合します。", "指定された3ファイル名にして提出前チェックを行います。"], "15": ["「7. 練習用資料」で、指示書・データ・Wordテンプレート・PowerPointテンプレートをダウンロードします。時間を計り始めます。", "業務指示書を読み、成果物・時間の目安・合格ラインを確認します。不明点は、勝手に判断せず質問します。", "【Excel 20分】指定のファイル名で保存し、黄色のセルに学籍番号・氏名を入力します。用意された表の空いているセルに関数を入れ、グラフを2つ作ります。", "【Word 15分】テンプレートを指定のファイル名で保存し、日付・学籍番号・氏名・タイトルを入力します。結論を書き、根拠の表に数字を入れ、問題点・改善案を1つ以上書きます。", "【PowerPoint 15分】テンプレート（4枚）を指定のファイル名で保存し、表紙に学籍番号・氏名を入力します。灰色の【書くこと】を消して内容を書き、分析結果にグラフを貼ります。", "【見直し 10分】3つのファイルの数値・結論が一致しているか、資料No.・学籍番号・氏名が全部に入っているか、灰色の案内が残っていないかを確認します。", "かかった時間を確認し、ファイル名・保存形式・提出物の数（3つ）を確認して提出します。時間が余ったら「発展課題」に進みます。"], "14": ["「7. 練習用資料」で自分の学籍番号を入力し、資料No.を確認します。指示書・データ・Word・PowerPointのテンプレートをダウンロードします。", "業務指示書を読み、成果物・時間の目安・合格ラインを確認します。不明点は、勝手に判断せず質問します。", "【Excel 20分】指定のファイル名で保存し、黄色のセルに学籍番号・氏名を入力します。用意された表の空いているセルに関数を入れ、グラフを2つ作ります。", "【Word 15分】テンプレートを指定のファイル名で保存し、日付・学籍番号・氏名・タイトルを入力します。結論を書き、根拠の表に数字を入れ、問題点・改善案を1つ以上書きます。", "【PowerPoint 15分】テンプレート（4枚）を指定のファイル名で保存し、表紙に学籍番号・氏名を入力します。灰色の【書くこと】を消して内容を書き、分析結果にグラフを貼ります。", "【見直し 10分】3つのファイルの数値・結論が一致しているか、資料No.・学籍番号・氏名が全部に入っているか、灰色の案内が残っていないかを確認します。", "ファイル名・保存形式・提出物の数（3つ）を確認して提出します。"]};
const sampleFiles={
1:[["samples/01_profile.docx","Word練習ファイル"]],2:[],3:[],4:[],5:[],6:[["samples/06_sales_basic.xlsx","売上基本データ"]],7:[["samples/07_sales_performance.xlsx","営業実績データ"]],8:[["samples/08_monthly_sales.xlsx","月別売上データ"]],9:[],10:[["samples/10_report_sales.xlsx","報告用Excel"],["samples/10_report_template.pptx","PPTテンプレート"]],11:[],12:[],15:[],13:[["samples/11_integrated_data.xlsx","総合演習Excel"],["samples/11_integrated_report.docx","Wordテンプレート"],["samples/11_integrated_template.pptx","PPTテンプレート"]],14:[]};
const examples={1:"見出しを使って、読む人が短時間で人物像をつかめるようにします。",2:"指示が曖昧な場合は、期限・形式・提出先を確認してから始めます。",3:"『間に合いません』だけで終わらず、状況・原因・対応案まで報告します。",4:"電話では『誰から・誰へ・いつ・何の用件・折返し』を正確に残します。",5:"件名だけで用件が分かり、変更前後の情報がすぐ見つかる文面にします。",6:"手計算ではなく関数を使い、元データが変わっても結果が更新される表にします。",7:"目視だけで探さず、IF・COUNTIF・フィルターを使って条件を明確にします。",8:"『増えた・減った』だけでなく、具体的な数字を根拠に説明します。",9:"議事録は会話の全文ではなく、決定事項と次にする仕事を残します。",10:"発表は行いません。上司が資料だけを見て結論と根拠を理解できる構成にします。",11:"見せ方は、読む人の目を1か所に集める工夫です。仕上げた資料は、そのまま次回の発表で使います。",12:"発表は、スライドを読み上げることではありません。結論→根拠→お願いの順に、数字を2つだけ選んで話します。",13:"3種類の成果物の数字や結論が食い違わないよう、最後に必ず照合します。",15:"試験の前の最後の練習です。まず60分で合格ラインまで届くことを目指し、どこで時間がかかったかを覚えておきます。",14:"試験ではOffice操作だけでなく、指示理解・確認・正確さ・提出ルールも評価します。"};
function slideDeck(slides){
 return '<div class="deck" data-i="0">'
  + slides.map((s,i)=>'<div class="mockslide deckSlide"'+(i?' hidden':'')+'>'+s+'</div>').join('')
  + '<div class="deckNav"><button type="button" onclick="moveDeck(this,-1)">◀ 前へ</button>'
  + '<span class="deckCount">1 / '+slides.length+'</span>'
  + '<button type="button" onclick="moveDeck(this,1)">次へ ▶</button></div></div>';
}
function moveDeck(btn,d){
 const deck=btn.closest('.deck'), sl=deck.querySelectorAll('.deckSlide');
 const i=Math.max(0,Math.min(sl.length-1,Number(deck.dataset.i)+d));
 deck.dataset.i=i;
 sl.forEach((e,k)=>{e.hidden=(k!==i);});
 deck.querySelector('.deckCount').textContent=(i+1)+' / '+sl.length;
}
function tabView(tabs){
 return '<div class="tabs"><div class="tabBar" style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap;">'
  + tabs.map((t,i)=>'<button type="button" class="tabBtn" style="padding:6px 14px;border:0;border-radius:8px;cursor:pointer;background:'+(i?'#e8eef6':'#245b9e')+';color:'+(i?'#243044':'#fff')+';" onclick="moveTab(this,'+i+')">'+t[0]+'</button>').join('')
  + '</div>'
  + tabs.map((t,i)=>'<div class="tabPane"'+(i?' hidden':'')+'>'+t[1]+'</div>').join('')
  + '</div>';
}
function moveTab(btn,i){
 const root=btn.closest('.tabs');
 root.querySelectorAll(':scope > .tabBar > .tabBtn').forEach((b,k)=>{b.style.background=(k===i?'#245b9e':'#e8eef6');b.style.color=(k===i?'#fff':'#243044');});
 root.querySelectorAll(':scope > .tabPane').forEach((p,k)=>{p.hidden=(k!==i);});
}
function exampleImg(src,alt){
 return '<figure style="margin:12px 0;padding:8px;border:2px dashed #e3b93f;border-radius:8px;background:#fffdf3;"><img src="'+src+'" alt="'+alt+'" style="max-width:100%;display:block;margin:auto;"><figcaption style="font-size:13px;color:#8a6d00;text-align:center;margin-top:6px;">※これは例示です。数字・名称は課題とは異なります。</figcaption></figure>';
}
const PC={navy:'#1F3A5F',red:'#C0392B',teal:'#1B8A8F',gray:'#595959',card:'#F2F5F9',txt:'#262626'};
const CARD_STYLE='background:#F2F5F9;border-radius:10px;box-shadow:0 1px 4px #0002;';
function sTitle(t){return `<div style="text-align:center;font-size:26px;font-weight:bold;color:${PC.navy};margin:0 0 12px;">${t}</div>`;}
function sNote(t){return `<div style="font-size:10px;color:${PC.gray};margin-top:10px;">${t}</div>`;}
function dSlide(title,body,note){
 return `<div style="height:100%;display:flex;flex-direction:column;"><div style="font-size:22px;font-weight:bold;color:${PC.navy};line-height:1.4;">${title}</div><div style="flex:1;display:flex;flex-direction:column;justify-content:center;">${body}</div><div style="font-size:11px;color:${PC.gray};min-height:14px;">${note||''}</div></div>`;
}
function dCenter(html){return `<div style="height:100%;display:flex;flex-direction:column;justify-content:center;">${html}</div>`;}
function sCover(t,sub,by){return `<div style="height:100%;display:flex;flex-direction:column;justify-content:center;text-align:center;"><div style="font-size:38px;font-weight:bold;color:${PC.navy};margin-bottom:14px;">${t}</div><div style="font-size:20px;color:${PC.txt};margin-bottom:8px;">${sub}</div><div style="font-size:14px;color:${PC.gray};">${by}</div></div>`;}
function sCards(headline,cards,note){
 return dSlide('結論',`<div style="font-size:17px;font-weight:bold;color:${PC.txt};margin:0 0 14px;line-height:1.5;">${headline}</div><div style="display:flex;gap:12px;">`
 +cards.map(c=>`<div style="flex:1;${CARD_STYLE}padding:16px 8px;text-align:center;"><div style="font-size:15px;font-weight:bold;color:${PC.txt};">${c[0]}</div><div style="font-size:30px;font-weight:bold;color:${c[3]};line-height:1.5;">${c[1]}</div><div style="font-size:13px;color:${PC.txt};">${c[2]}</div><div style="font-size:12px;color:${PC.gray};margin-top:4px;">${c[4]}</div></div>`).join('')+`</div>`,note);
}
function sBasis(title,img,facts,note){
 return dSlide(title,`<div style="display:flex;gap:14px;align-items:center;"><div style="flex:1.7;min-width:0;">${img}</div><div style="flex:1;${CARD_STYLE}padding:14px 14px 6px;"><div style="font-size:15px;font-weight:bold;color:${PC.navy};margin-bottom:8px;">読み取れる事実</div>`
 +facts.map(f=>`<div style="font-size:13px;font-weight:bold;color:${f[1]};">${f[0]}</div><div style="font-size:12px;color:${PC.txt};margin-bottom:9px;">${f[2]}</div>`).join('')+`</div></div>`,note);
}
function sRows(title,rows,note){
 return dSlide(title,rows.map((r,i)=>`<div style="display:flex;align-items:center;gap:14px;${CARD_STYLE}padding:12px 14px;margin-bottom:10px;"><div style="flex:0 0 32px;height:32px;border-radius:50%;background:${PC.navy};color:#fff;text-align:center;line-height:32px;font-weight:bold;font-size:15px;">${i+1}</div><div><div style="font-size:15px;font-weight:bold;color:${PC.navy};">${r[0]}</div><div style="font-size:12px;color:${PC.txt};">${r[1]}</div></div></div>`).join(''),note);
}
function sCols(title,cols,note,intro){
 return dSlide(title,(intro?`<div style="font-size:13px;margin:0 0 12px;line-height:1.6;"><b style="color:${PC.navy};">考察：</b>${intro}</div>`:'')+`<div style="display:flex;gap:12px;align-items:stretch;">`
 +cols.map((c,i)=>`<div style="flex:1;${CARD_STYLE}padding:14px 12px;text-align:center;"><div style="width:30px;height:30px;border-radius:50%;background:${PC.navy};color:#fff;line-height:30px;font-weight:bold;font-size:15px;margin:0 auto 6px;">${i+1}</div><div style="font-size:15px;font-weight:bold;color:${PC.navy};margin-bottom:6px;">${c[0]}</div><div style="font-size:13px;color:${PC.txt};text-align:left;line-height:1.6;">${c[1]}</div></div>`).join('')+`</div>`,note);
}
function wTitle(t){return `<div style="text-align:center;font-size:20px;font-weight:bold;margin-bottom:8px;">${t}</div>`;}
function wMeta(t){return `<div style="text-align:right;font-size:11px;color:#595959;">${t}</div>`;}
function wConc(t){return `<div style="background:#FDECEA;border:1px solid #C00000;color:#C00000;font-weight:bold;padding:6px 10px;margin:10px 0;">${t}</div>`;}
function wHead(t){return `<div style="font-size:14px;font-weight:bold;color:#1F4E79;border-bottom:2px solid #2E75B6;margin:14px 0 6px;padding-bottom:2px;">■ ${t}</div>`;}
function wList(items){return `<ul style="margin:4px 0 0 18px;padding:0;font-size:12px;line-height:1.7;">`+items.map(x=>`<li>${x}</li>`).join('')+`</ul>`;}
function tblHtml(head,rows,o){
 o=o||{}; const bd='1px solid #7F7F7F', fs=o.fs||12;
 let h='<table style="width:100%;border-collapse:collapse;"><tr>'+head.map(x=>`<th style="border:${bd};background:#1F4E79;color:#fff;padding:5px 6px;text-align:center;font-size:${fs}px;">${x}</th>`).join('')+'</tr>';
 rows.forEach((r,ri)=>{
  const last=(ri===rows.length-1);
  h+='<tr>'+r.map((c,ci)=>{
   let t=c, red=false;
   if(typeof c==='object'){t=c.t;red=!!c.r;}
   if(t==='未達') red=true;
   const mid=(ci===0||t==='達成'||t==='未達');
   const blue=(o.inputs&&ci>0&&ci<=o.inputs&&!last);
   const color=red?'#C00000':(blue?'#0000FF':'#000');
   const bg=last?'#DEEAF6':(t==='未達'?'#FDECEA':'#fff');
   const bold=(ci===0||last||red)?'bold':'normal';
   return `<td style="border:${bd};padding:5px 6px;font-size:${fs}px;text-align:${mid?'center':'right'};font-weight:${bold};color:${color};background:${bg};">${t}</td>`;
  }).join('')+'</tr>';
 });
 return h+'</table>';
}
function ft(t){
 return '<span style="display:inline-block;min-width:4em;height:1.1em;vertical-align:middle;background:#243044;border-radius:3px;"></span>';
}
function exampleNotice(n){
 const targets=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
 if(!targets.includes(Number(n))) return '';
 return '<div style="margin:0 0 10px;padding:8px 12px;border:2px dashed #e3b93f;border-radius:8px;background:#fffdf3;color:#8a6d00;font-size:13px;font-weight:bold;text-align:center;">※これは例示です。氏名・数字・名称は課題とは異なります。内容を写すのではなく、形式やレイアウトの参考にしてください。</div>';
}
const extraPractice={
 10:{
  title:'追加練習（ケース2）',
  intro:'第10回の追加の練習問題です。上司からの依頼を読み、これまでと同じ手順で報告資料を作成してください。今回は、結論を書いたタイトル、強調したいグラフの線、「良い点」と「課題」の両方を入れることが加わります。',
  files:[["samples/10_report_sales_2.xlsx","追加練習用Excel"]],
  html:'<div class="mockdoc" style="max-width:none;margin-bottom:10px;"><h4>チャネル別の新規契約件数の報告</h4><p><b>場面：</b>営業部の新人であるあなたは、上司の山本部長から次の依頼を受けました。</p><p>「7～9月の新規契約を、チャネル別にまとめた資料を作ってください。明日の会議の前に、部長だけで目を通します。説明の時間はないので、資料だけで要点が分かるようにお願いします。」</p><p style="font-size:13px;color:#595959;">※単位は新規契約件数です。</p></div>'
   +pXl('データ',['チャネル','7月','8月','9月'],[['訪問営業',48,45,41],['電話営業',30,29,31],['オンライン商談',22,31,44],['紹介',15,16,14]])
   +'<div class="mockdoc" style="max-width:none;margin-top:10px;"><p><b>作成指示</b></p><ol><li>Excelにデータを入れ、月ごとの全チャネルの合計と、7月から9月の増減率（チャネル別・全体）を求める</li><li>折れ線グラフ（チャネル別の月ごとの推移）を作る。注目するチャネルの線を太く・目立つ色にし、ほかの線は細く・控えめにする</li><li>PowerPointで、3～5枚の報告資料を作る（表紙／結論／根拠のグラフ／課題と改善案を含める）。PowerPointテンプレートは、基本課題と同じものを使ってよい</li><li>結論のスライドは、見出しを「結論」だけにせず、結論を1文で書いたタイトルにする</li><li>「良い点」と「課題」の両方を入れる</li><li>1枚の文字は、3項目以内にする。長い文章は貼らない</li><li>発表は行わない。資料だけを見て、結論と根拠が分かるようにする</li><li>Excelの数値と、スライドの数字が一致しているか確認する</li><li>ファイル名：学籍番号_氏名_契約報告.pptx（Excelは、学籍番号_氏名_契約報告用.xlsx）</li></ol></div>'
 },
 9:{
  title:'追加練習（ケース2）',
  intro:'第9回の追加の練習問題です。会議の会話と費用の資料を読み、これまでと同じ手順で議事録を作成してください。今回は、会話の中から「意見」「決定事項」「見送り」を自分で切り分け、複数のToDoを整理します。',
  html:pTalk('展示会出展の準備会議','【場面】10月22日（14:00～14:40）、第2会議室で、展示会出展の準備会議が開かれました。あなたは記録係です。会議の会話と費用の資料を見て、議事録をWordで作成してください。',[['山本課長','それでは、時間になりましたので、展示会出展の準備会議を始めます。今日は、出展費用の使い道を決めたいと思います。予算の上限は250,000円です。資料のExcelを見てください。'],['中川','候補は3つです。ブース装飾が180,000円、パンフレット印刷が60,000円、試供品の作成が90,000円です。'],['内田','3つ全部だと330,000円になりますね。上限を超えてしまいます。'],['石井','私は、ブース装飾は外せないと思います。お客様が最初に目にするのは、ブースですから。'],['山本課長','なるほど。パンフレットについては、どうですか。'],['内田','私は、パンフレットも必要だと思います。商品の説明を持ち帰ってもらえます。'],['中川','試供品は人気が出そうですが、90,000円は大きいですね。'],['石井','装飾とパンフレットだけなら240,000円で、上限に収まります。'],['山本課長','では、ブース装飾とパンフレット印刷の2つを実施することに決めましょう。試供品は、今回は見送りです。よろしいですか。'],['中川','賛成です。'],['内田','異議ありません。'],['山本課長','ただ、試供品の代わりになる安い案があるか、中川さん、調べてもらえますか。次回の会議で聞かせてください。次回は11月5日の14時からにしましょう。'],['中川','分かりました。'],['山本課長','次に、作業の担当です。石井さん、装飾の業者への発注連絡を、10月25日までにお願いできますか。'],['石井','はい、25日までに連絡します。'],['山本課長','内田さん、パンフレットの原稿案を、10月29日までにお願いします。'],['内田','承知しました。'],['山本課長','ありがとうございました。では、これで終わります。']],'')
   +pXl('費用の資料',['項目','費用（円）','担当候補'],[['ブース装飾',180000,'石井'],['パンフレット印刷',60000,'内田'],['試供品作成',90000,'中川']])
   +'<div class="mockdoc" style="max-width:none;margin-top:10px;"><p style="font-size:13px;color:#595959;">※予算の上限は250,000円です。</p><p><b>作成指示</b></p><ol><li>会議名・日時・場所・参加者を書く（記録者は、参加者とは分けて書く）</li><li>議題を1つ書く</li><li>主な意見を、発言した人の名前を付けて、3点にまとめる</li><li>「決定事項」と「見送り・検討事項」を分けて書く</li><li>決定した費用の合計を、Excelの資料から求めて書き、予算の上限との関係が分かるようにする</li><li>ToDoを、「誰が／何を／いつまで」の表にまとめる（3件）</li><li>次回会議の日時を書く</li><li>ファイル名：学籍番号_氏名_議事録2.docx</li></ol></div>'
 },
 8:{
  title:'追加練習（ケース2）',
  intro:'第8回の追加の練習問題です。上司からの依頼を読み、これまでと同じ手順で売上分析を作成してください。今回は、増減率の計算、目的の違う2種類のグラフ、注記を踏まえた考察が加わります。',
  files:[["samples/08_monthly_sales_2.xlsx","追加練習用Excel"]],
  html:'<div class="mockdoc" style="max-width:none;margin-bottom:10px;"><h4>店舗別売上の分析と報告</h4><p><b>場面：</b>営業部の新人であるあなたは、上司から次の依頼を受けました。</p><p>「7～9月の店舗別の売上を分析して、報告してください。全体としてどう変わったか、どの店舗に注目すべきかが分かるようにお願いします。」</p><p style="font-size:13px;color:#595959;">※単位は万円です。</p><p style="font-size:13px;background:#fff8df;border-left:5px solid #e3b93f;padding:8px 10px;border-radius:6px;"><b>注記：</b>福岡店は、9月に店舗改装のため10日間休業しました。</p></div>'
   +pXl('データ',['店舗','7月','8月','9月'],[['札幌店',210,225,240],['仙台店',180,185,182],['名古屋店',320,310,275],['広島店',150,160,170],['福岡店',260,255,190]])
   +'<div class="mockdoc" style="max-width:none;margin-top:10px;"><p><b>作成指示</b></p><ol><li>店舗ごとに、3か月の合計を求める（関数を使用）</li><li>月ごとの、全店舗の合計を求める</li><li>店舗ごとに、7月から9月の増減率を求める（百分率で、小数第1位まで表示）。全店舗の合計の増減率も求める</li><li>次の2つのグラフを作る：店舗別の、月ごとの売上の推移（折れ線グラフ）／店舗別の、3か月の合計の比較（棒グラフ）</li><li>2つのグラフに、タイトル・軸ラベル（単位）・凡例を付ける</li><li>数字から分かった事実を3点書く（数字を入れる）</li><li>事実をもとにした考察を1点書く。注記の内容を踏まえ、言い切りすぎない書き方にする</li><li>上司に確認したいことを1点、質問の形で書く</li><li>ファイル名：学籍番号_氏名_売上分析2.xlsx</li></ol></div>'
 },
 7:{
  title:'追加練習（ケース2）',
  intro:'第7回の追加の練習問題です。上司からの依頼を読み、これまでと同じ手順で実績管理表を作成してください。今回は、3段階の判定、複数の列での絞り込み、元の順番を保った並べ替えが加わります。',
  files:[["samples/07_sales_performance_2.xlsx","追加練習用Excel"]],
  html:'<div class="mockdoc" style="max-width:none;margin-bottom:10px;"><h4>営業部の月間契約件数の管理</h4><p><b>場面：</b>営業部の新人であるあなたは、上司から次の依頼を受けました。</p><p>「今月の契約件数を、目標と比べて整理してください。達成した人だけでなく、あと少しの人や、フォローが必要な人も分かるようにしたいです。営業1課の、フォローが必要な人の名前は、報告に書いてください。」</p><p style="font-size:13px;color:#595959;">※単位は契約件数です。</p></div>'
   +pXl('データ',['No','担当者','課','実績','目標'],[[1,'山口','営業1課',14,12],[2,'松本','営業1課',9,12],[3,'井上','営業1課',11,11],[4,'木村','営業1課',7,10],[5,'林','営業1課',13,12],[6,'清水','営業2課',8,10],[7,'斎藤','営業2課',12,10],[8,'森','営業2課',9,10],[9,'池田','営業2課',6,8],[10,'橋本','営業2課',10,10]])
   +'<div class="mockdoc" style="max-width:none;margin-top:10px;"><p><b>作成指示</b></p><ol><li>「達成率」の列を追加し、実績÷目標を求める（百分率で、小数第1位まで表示）</li><li>「判定」の列を追加し、次の基準でIFを使って判定する：達成率が100%以上は「達成」、80%以上100%未満は「あと少し」、80%未満は「要支援」</li><li>COUNTIFで、「達成」「あと少し」「要支援」の件数をそれぞれ求める</li><li>3つの件数を足して、担当者の人数（10人）と一致するか確認する</li><li>フィルターで「営業1課」かつ「要支援」の担当者を表示し、名前を報告文に書く</li><li>条件付き書式で、「要支援」のセルを赤で目立たせる</li><li>達成率の高い順に並べ替えた表を、別のシートに作る（元のシートの順番は変えない）</li><li>ファイル名：学籍番号_氏名_実績管理2.xlsx</li></ol></div>'
 },
 5:{
  title:'追加練習（ケース2）',
  intro:'第5回の追加の練習問題です。今回は、お詫びを含む社外メールと、社内向けの連絡文の2つを作成します。社外と社内で、言葉づかいを使い分けましょう。',
  html:'<div class="mockdoc" style="max-width:none;margin-bottom:10px;"><h4>納期変更のお詫びと社内連絡</h4><p><b>場面：</b>あなたは営業部の新人です。上司の高橋課長から、次の指示を受けました。</p><p>「東山文具さんに注文いただいたノート300冊が、メーカーの出荷が遅れて、10月20日に納品できなくなった。10月24日なら納品できる。まずお詫びのメールを送って、新しい納期で了承をもらってほしい。それから、営業部のみんなにも共有しておいて。」</p><p><b>ケース文</b></p><table class="mocktable" style="margin:10px 0;"><tr><th style="width:7em;background:#edf3fa;">相手</th><td>東山文具株式会社 購買部 森田様</td></tr><tr><th style="width:7em;background:#edf3fa;">注文内容</th><td>ノート300冊（注文番号 HN-3081）</td></tr><tr><th style="width:7em;background:#edf3fa;">変更前</th><td>10月20日 納品</td></tr><tr><th style="width:7em;background:#edf3fa;">変更後</th><td>10月24日 納品</td></tr><tr><th style="width:7em;background:#edf3fa;">納品先</th><td>東山文具 本社 受付（変更なし）</td></tr><tr><th style="width:7em;background:#edf3fa;">理由</th><td>メーカーからの出荷が遅れているため</td></tr><tr><th style="width:7em;background:#edf3fa;">依頼</th><td>新しい納期で問題ないか、10月17日までに返信してほしい</td></tr><tr><th style="width:7em;background:#edf3fa;">CC</th><td>営業部 高橋課長</td></tr><tr><th style="width:7em;background:#edf3fa;">添付</th><td>納品予定表（ファイルの名前は自分で決める）</td></tr></table><p><b>課題</b></p><ol><li>森田様へのお詫びメール文を作成する（件名から署名まで）</li><li>営業部全員への社内連絡文をWordで作成する</li></ol></div><div class="mockdoc" style="max-width:none;"><p><b>作成指示</b></p><ol><li>メール：件名・宛名・挨拶・お詫び・変更内容・お願い・結び・署名の順に書く</li><li>件名だけで、用件（納期変更とお詫び）が分かるようにする</li><li>変更前と変更後の納期を、箇条書きなどで分かりやすく書く</li><li>添付ファイルについて本文で触れ、CCに誰を入れたかが分かるようにする</li><li>社内連絡文：宛先は「営業部各位」とし、変更内容・理由・対応・問い合わせ先を書く</li><li>ファイル名：学籍番号_氏名_納期変更お詫びメール.docx、学籍番号_氏名_社内連絡.docx</li></ol><p style="font-size:13px;color:#8a6d00;background:#fff8df;padding:8px 10px;border-radius:6px;"><b>確認しよう：</b>件名が「お詫び」だけになっていないか／変更前後の日付がケース文と一致しているか／社外向けメールに「高橋課長」と書いていないか（社外の人に対して、自社の上司は敬称をつけずに「高橋」と書きます）／返信期限（10月17日）が見落とされない書き方か／社内連絡文がメールの丸写しになっていないか</p></div>'
 },
 6:{
  title:'追加練習（ケース2）',
  intro:'第6回の追加の練習問題です。上司からの依頼を読み、これまでと同じ手順で売上集計表を作成してください。今回は、売上金額の計算と、行・列の両方向の集計が加わります。',
  files:[["samples/06_sales_basic_2.xlsx","追加練習用Excel"]],
  html:'<div class="mockdoc" style="max-width:none;margin-bottom:10px;"><h4>商品別売上集計</h4><p><b>場面：</b>営業部の新人であるあなたは、上司から次の依頼を受けました。</p><p>「4～6月の商品別の売上を集計して、明日の朝までに送ってください。金額は見やすくお願いします。」</p><p style="font-size:13px;color:#595959;">※4～6月の数値は販売個数です。単価の単位は円です。</p></div>'
   +pXl('データ',['商品','4月','5月','6月','単価（円）'],[['ボールペン',1200,1350,1100,150],['ノート',860,920,1040,280],['ファイル',450,400,520,320],['付箋',1500,1420,1610,120],['クリアホルダー',700,760,690,90],['マーカー',380,450,410,210]])
   +'<div class="mockdoc" style="max-width:none;margin-top:10px;"><p><b>作成指示</b></p><ol><li>商品ごとに、3か月の販売個数の合計・平均・最大・最小を求める（関数を使用）</li><li>6月の売上金額（単価×6月の個数）を求める列を追加する</li><li>6月の売上金額の合計を求める</li><li>月ごとの販売個数の合計を、表の最下行に求める</li><li>金額は桁区切りにし、平均は小数点以下を表示しない設定にする</li><li>見出し行・合計行は、色や太字で区別する</li><li>ファイル名：学籍番号_氏名_売上集計2.xlsx</li></ol></div>'
 },
 4:{
  title:'追加練習（ケース2）',
  intro:'第4回の追加の練習問題です。下の電話の会話を読み、これまでと同じ手順で電話伝言票を作成してください。今回は、内容がやや複雑になっています。',
  html:pTalk('電話応対ケース（追加練習）','【場面】本日（11月4日）11：40、営業部に電話がかかってきました。あなたが電話を受けます。',[['あなた','お電話ありがとうございます。営業部でございます。'],['相手','株式会社ひまわり食品の小川と申します。営業部の佐藤さんをお願いします。'],['あなた','いつもお世話になっております。申し訳ございません、佐藤はただいま外出しておりまして、15時に戻る予定でございます。'],['相手','そうですか。注文番号HF-2045の納品のことで相談したいのですが、変更したいことが3つありまして。'],['あなた','はい、お伺いいたします。'],['相手','まず、11月12日の納品を、11月14日にできないでしょうか。'],['あなた','11月12日の納品を、11月14日へのご変更でございますね。'],['相手','はい。それから、数量を500個から300個に減らして、残りの200個は11月20日に納品してほしいんです。'],['あなた','500個を300個に変更し、残りの200個は11月20日のご納品でございますね。'],['相手','そうです。あと、納品先を本社から、横浜倉庫に変えたいんです。神奈川県横浜市にあります。'],['あなた','納品先を本社から、横浜倉庫（神奈川県横浜市）へのご変更でございますね。かしこまりました。佐藤が戻りましたら、お電話を差し上げるよう申し伝えます。'],['相手','ありがとうございます。ただ、15時から17時までは会議で電話に出られないんです。折返しは17時以降にしてもらえますか。'],['あなた','承知いたしました。17時以降にお電話するよう申し伝えます。念のため、お電話番号をお願いできますか。'],['相手','045-678-9012です。もし17時以降に間に合わないようでしたら、メールでも構いません。ogawa@himawari-foods.example.co.jp です。'],['あなた','045-678-9012、メールアドレスも承りました。私、（あなたの名前）が承りました。'],['相手','よろしくお願いします。']],'<p><b>課題：</b>会話から、伝言に必要な内容を読み取り、電話伝言票を作成してください。</p><p><b>作成指示</b></p><ul><li>日時・相手会社名・氏名・電話番号・用件・折返し要否・受信者を表にする</li><li>重要事項を見落とさない</li><li>ファイル名：学籍番号_氏名_電話伝言票2.docx</li></ul>')
 }
};
function extraBlock(n){
 const d=extraPractice[n];
 if(!d) return '';
 const dl=(d.files&&d.files.length)?'<div class="downloadGrid">'+d.files.map(f=>'<a href="'+f[0]+'" download>⬇ '+f[1]+'</a>').join('')+'</div>':'';
 return '<div class="step"><h3>'+(advTasks[n]?'11. ':'10. ')+d.title+'</h3><p>'+d.intro+'</p>'+practiceWrap(d.html)+dl+'</div>';
}
function mailScreen(o){
 const bd='border:1px solid #7F7F7F;padding:6px 10px;font-size:13px;';
 const row=(l,v)=>'<tr><th style="'+bd+'background:#EDF3FA;width:5em;text-align:left;">'+l+'</th><td style="'+bd+'">'+v+'</td></tr>';
 return '<div class="mockdoc" style="max-width:680px;font-size:13px;line-height:1.9;">'
  +'<table style="width:100%;border-collapse:collapse;margin-bottom:14px;">'
  +row('宛先',o.to)+row('CC',o.cc||'<span style="color:#595959;">（なし）</span>')+row('件名',o.subject)+row('添付',o.attach)
  +'</table>'+o.body+'</div>';
}
function lesson7View(filtered){
 const B='1px solid #7F7F7F', rows=[['高橋',18,15],['伊藤',7,10],['渡辺',11,11],['中村',9,12],['小林',14,13],['加藤',8,8]];
 const miss=rows.filter(r=>r[1]<r[2]).length;
 const lab=t=>'<td style="border:'+B+';background:#DEEAF6;font-weight:bold;text-align:center;padding:4px 14px;">'+t+'</td>';
 const val=(t,red)=>'<td style="border:'+B+';font-weight:bold;text-align:center;padding:4px 14px;color:'+(red?'#C00000':'#000')+';">'+t+'</td>';
 const fx=t=>'<td style="border:0;padding:4px 10px;font-size:11px;color:#595959;">'+t+'</td>';
 const sum='<table style="border-collapse:collapse;margin:0 0 14px;">'
  +'<tr>'+lab('未達件数')+val(miss+'件',true)+fx('=COUNTIF(D8:D13,"未達")')+'</tr>'
  +'<tr>'+lab('達成件数')+val((rows.length-miss)+'件')+fx('=COUNTIF(D8:D13,"達成")')+'</tr>'
  +'<tr>'+lab('担当者数')+val(rows.length+'人')+fx('=COUNTA(A8:A13)')+'</tr></table>';
 const hd=t=>'<th style="border:'+B+';background:#1F4E79;color:#fff;padding:5px 8px;text-align:center;">'+t+'<span style="background:#fff;color:#1F4E79;border-radius:2px;padding:0 3px;font-size:10px;margin-left:5px;">▼</span></th>';
 const gut=(t,on)=>'<td style="border:1px solid #c8c8c8;background:'+(on?'#D9E8F7':'#F2F2F2')+';color:'+(on?'#1F4E79':'#888')+';text-align:center;font-size:11px;width:2.4em;">'+t+'</td>';
 const body=rows.map((r,i)=>{
  const m=r[1]<r[2]; if(filtered&&!m) return '';
  const st='border:'+B+';padding:5px 8px;'+(m?'background:#FDECEA;color:#C00000;font-weight:bold;':'');
  return '<tr>'+gut(8+i,filtered)+'<td style="'+st+(m?'':'color:#000;')+'">'+r[0]+'</td><td style="'+st+'text-align:center;'+(m?'':'color:#0000FF;')+'">'+r[1]+'</td><td style="'+st+'text-align:center;'+(m?'':'color:#0000FF;')+'">'+r[2]+'</td><td style="'+st+'text-align:center;'+(m?'':'color:#000;')+'">'+(m?'未達':'達成')+'</td></tr>';
 }).join('');
 const tbl='<table style="border-collapse:collapse;min-width:60%;"><tr>'+gut(7,filtered)+hd('担当者')+hd('実績')+hd('目標')+hd('判定')+'</tr>'+body+'</table>';
 const notes=filtered
  ?['※フィルターで「未達」のみ表示中です（達成の行は非表示。削除はしていません）。','※［データ］→［フィルター］の▼で「すべて選択」に戻すと全員表示されます。','※未達件数・達成件数は、フィルターで行を隠しても変わりません（隠れた行も数えます）。']
  :['※青字は入力した数値、黒字は関数です。','※未達の行は、条件付き書式で赤く表示しています。','※判定（D列）は =IF(B8>=C8,"達成","未達") を下の行へコピーして求めます。'];
 return '<div class="mockdoc" style="max-width:640px;font-size:13px;"><div style="font-size:18px;font-weight:bold;text-align:left;margin-bottom:10px;">営業実績管理表</div>'+sum+tbl
  +'<div style="margin-top:10px;font-size:11px;color:#595959;line-height:1.7;">'+notes.map(n=>'<div>'+n+'</div>').join('')+'</div></div>';
}
function pTblHtml(head,rows,ws){
 const B='border:1px solid #7F7F7F;padding:6px 10px;font-size:13px;vertical-align:top;';
 return '<table style="width:100%;border-collapse:collapse;"><tr>'+head.map((h,i)=>'<th style="'+B+'background:#1F4E79;color:#fff;text-align:center;'+(ws?'width:'+ws[i]+';':'')+'">'+h+'</th>').join('')+'</tr>'
  +rows.map(r=>'<tr>'+r.map((c,i)=>'<td style="'+B+(i===0?'background:#EDF3FA;font-weight:bold;':'')+'">'+c+'</td>').join('')+'</tr>').join('')+'</table>';
}
function pTime(){
 return '<div class="mockdoc" style="max-width:680px;"><h4 style="margin-top:0;">1分間の発表の流れ</h4>'
  +pTblHtml(['時間','話す内容','ポイント'],[
   ['0:00～0:10','<b>結論</b>（1～2文）','「結論から申し上げます。」で始める。タイトルの文を、そのまま言ってよい'],
   ['0:10～0:40','<b>根拠</b>（グラフと数字2つ）','グラフを指しながら、強調した線・数字を2つだけ話す'],
   ['0:40～0:55','<b>課題と改善案</b>','「良い点」と「課題」を1文ずつ。改善案は1つに絞る'],
   ['0:55～1:00','<b>お願い・結び</b>','「ご確認をお願いいたします。」で終わる']],['8em','14em','auto'])
  +'<p style="font-size:12px;color:#595959;margin:8px 0 0;">※1分は、話す速さでおよそ300字です。</p></div>';
}
function pEval(){
 const box='<span style="display:inline-block;width:3.2em;border-bottom:1px solid #777;">&nbsp;</span>';
 return '<div class="mockdoc" style="max-width:680px;"><h4 style="margin-top:0;">発表の評価シート</h4>'
  +'<p style="font-size:13px;margin:0 0 8px;">発表者：'+box+box+'　評価した人：'+box+box+'　（◎：よくできた　○：できた　△：もう少し）</p><p style="font-size:12px;color:#595959;margin:0 0 8px;">※発表者ごとに1枚書きます。</p>'
  +pTblHtml(['確認する項目','評価'],[
   ['① 結論から話した','◎ ・ ○ ・ △'],
   ['② 根拠の数字を、単位をつけて言った','◎ ・ ○ ・ △'],
   ['③ 声の大きさと速さが、ちょうどよかった（早口でなかった）','◎ ・ ○ ・ △'],
   ['④ 資料の読み上げでなく、聞き手を見て話した','◎ ・ ○ ・ △'],
   ['⑤ 時間が1分（±10秒）だった　　（　　分　　秒）','◎ ・ ○ ・ △'],
   ['良かった点（1つ）','&nbsp;'],
   ['改善点（1つ）','&nbsp;']],['75%','25%'])+'</div>';
}
function pQA(){
 return '<div class="mockdoc" style="max-width:680px;"><h4 style="margin-top:0;">質問されたときの答え方</h4>'
  +pTblHtml(['場面','言い方の例'],[
   ['質問を受けたとき','「ご質問ありがとうございます。」'],
   ['資料に答えがあるとき','「資料のとおり、○○です。」と、グラフや数字を指して答える'],
   ['すぐに答えられないとき','「確認して、後ほどご回答いたします。」（分からないことを、推測で答えない）'],
   ['質問が聞き取れなかったとき','「申し訳ございません。もう一度お願いできますでしょうか。」']],['12em','auto'])+'</div>';
}
function svgTrend(months,series,hi){
 const W=440,H=230,L=40,R=84,T=14,B=30;
 let max=0; series.forEach(s=>s[1].forEach(v=>{if(v>max)max=v;})); max=Math.ceil(max/100)*100;
 const x=i=>L+(W-L-R)*i/(months.length-1), y=v=>T+(H-T-B)*(1-v/max);
 let g='';
 for(let k=0;k<=max/100;k++){const v=k*100;g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#E3E7EE"/><text x="'+(L-5)+'" y="'+(y(v)+4)+'" font-size="11" fill="#595959" text-anchor="end">'+v+'</text>';}
 months.forEach((m,i)=>{g+='<text x="'+x(i)+'" y="'+(H-10)+'" font-size="12" fill="#595959" text-anchor="middle">'+m+'</text>';});
 series.forEach(s=>{const hot=s[0]===hi, c=hot?'#1B8A8F':'#BFBFBF';
  g+='<polyline points="'+s[1].map((v,i)=>x(i)+','+y(v)).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+(hot?4.5:1.8)+'"/>';
  s[1].forEach((v,i)=>{g+='<circle cx="'+x(i)+'" cy="'+y(v)+'" r="'+(hot?5:3)+'" fill="'+c+'"/>';});
});
 const ends=series.map(s=>({n:s[0],y:y(s[1][s[1].length-1])})).sort((a,b)=>a.y-b.y);
 for(let i=1;i<ends.length;i++){if(ends[i].y-ends[i-1].y<15) ends[i].y=ends[i-1].y+15;}
 ends.forEach(e=>{const hot=e.n===hi;g+='<text x="'+(x(months.length-1)+8)+'" y="'+(e.y+4)+'" font-size="12" fill="'+(hot?'#1B8A8F':'#7F7F7F')+'"'+(hot?' font-weight="bold"':'')+'>'+e.n+'</text>';});
 return '<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;display:block;" xmlns="http://www.w3.org/2000/svg">'+g+'</svg>';
}
function memoView(){
 const tg=(t,c)=>'<span style="display:inline-block;background:'+c+';color:#fff;border-radius:4px;padding:0 8px;font-size:12px;font-weight:bold;margin-right:6px;">'+t+'</span>';
 return '<div class="mockdoc" style="max-width:700px;font-size:13px;line-height:1.9;"><h4 style="margin-top:0;">ノート欄の発表メモ（例）</h4>'
  +'<p>'+tg('結論',PC.navy)+'結論から申し上げます。4月から6月の訪問件数は、全体で1,170件から1,265件へ、約8パーセント増えました。特に西エリアが、180件から260件へ、約1.4倍に伸びています。</p>'
  +'<p>'+tg('根拠',PC.teal)+'根拠は、こちらのグラフのとおりです。濃い線が西エリアで、6月に東エリアを上回りました。一方、南エリアは410件から370件へ、3か月続けて減っています。</p>'
  +'<p>'+tg('お願い',PC.red)+'改善案として、西エリアの進め方を、ほかのエリアにも活かしたいと考えています。また、南エリアの減少の原因を、来週までに確認させてください。ご確認をお願いいたします。</p>'
  +'<p>'+tg('想定質問',PC.gray)+'南エリアが減った原因は何ですか。→「現時点では分かりません。確認して、後ほどご回答いたします。」</p>'
  +'<p style="font-size:12px;color:#595959;margin:0;">約300字（1分）。数字は、資料の表記どおりでなく、話し言葉に直しています。</p></div>';
}
function readView(){
 return '<div class="mockdoc" style="max-width:700px;"><h4 style="margin-top:0;">数字の読み上げ方</h4>'+pTblHtml(['資料の表記','話すとき'],[
  ['+8.1%','「約8パーセント増えました」（細かい小数は丸める）'],
  ['180件 → 260件','「180件から260件へ」（始めと終わりを言う）'],
  ['-9.8%','「約10パーセント減りました」'],
  ['+0.9pt（不良率など）','「0.9ポイント上がりました」（%ではなく、ポイント）']],['11em','auto'])+'</div>';
}
function pFlow(){
 return '<div class="mockdoc" style="max-width:680px;"><h4 style="margin-top:0;">当日の進め方</h4>'
  +pTblHtml(['流れ','内容','時間の目安'],[
   ['開始前','発表の順番と、使う資料（ノート欄に発表メモ入り）を確認する。評価シートを、人数分用意する','5分ほど'],
   ['発表','1人1分（±10秒）。発表者は「結論から申し上げます。」で始める。聞き手は、評価シートに記入する','1人あたり2分ほど'],
   ['質問','聞き手から質問があれば答える。なければ、次の人へ','1人30秒ほど'],
   ['振り返り','自分の評価をもとに、良かった点・改善点を1つずつ書く。評価シートを教員に渡す','最後に数分']],['6em','auto','9em'])
  +'<p style="font-size:13px;margin:10px 0 4px;"><b>聞き手の心構え</b></p><ul style="font-size:13px;margin:0 0 0 18px;padding:0;line-height:1.8;"><li>発表を最後まで、静かに聞く</li><li>評価シートの5項目を見ながら聞き、良かった点を必ず1つ見つける</li><li>改善点は、相手が直せることを1つだけ書く</li></ul></div>';
}
function lesson11Example(){
 const ser=[['北エリア',[320,340,380]],['南エリア',[410,395,370]],['東エリア',[260,250,255]],['西エリア',[180,210,260]]];
 // どのスライドも「タイトルは左上・中身は中央・注は下」にそろえる
 const slide=(title,body,note)=>'<div style="height:100%;display:flex;flex-direction:column;">'
  +'<div style="font-size:22px;font-weight:bold;color:'+PC.navy+';line-height:1.4;">'+title+'</div>'
  +'<div style="flex:1;display:flex;flex-direction:column;justify-content:center;">'+body+'</div>'
  +'<div style="font-size:11px;color:'+PC.gray+';min-height:14px;">'+(note||'')+'</div></div>';
 const cover='<div style="height:100%;display:flex;flex-direction:column;justify-content:center;text-align:center;">'
  +'<div style="font-size:38px;font-weight:bold;color:'+PC.navy+';margin-bottom:14px;">訪問件数の報告</div>'
  +'<div style="font-size:20px;color:'+PC.txt+';margin-bottom:8px;">4～6月　エリア別の分析</div>'
  +'<div style="font-size:14px;color:'+PC.gray+';">提出用資料　報告者：小林 健</div></div>';
 const card=(a,b,c,col,d,up)=>'<div style="flex:1;'+CARD_STYLE+'padding:16px 8px;text-align:center;"><div style="font-size:15px;font-weight:bold;color:'+PC.txt+';">'+a+'</div><div style="font-size:30px;font-weight:bold;color:'+col+';line-height:1.5;">'+(up>0?'▲ ':'▼ ')+b+'</div><div style="font-size:14px;color:'+PC.txt+';">'+c+'</div><div style="font-size:12px;color:'+PC.gray+';margin-top:4px;">'+d+'</div></div>';
 const s2=slide('訪問件数は増加。西エリアが伸び、南エリアは減少','<div style="display:flex;gap:12px;">'
  +card('全体','+8.1%','1,170件 → 1,265件',PC.navy,'4月 → 6月',1)
  +card('西エリア','+44.4%','180件 → 260件',PC.teal,'良い点：3か月連続で増加',1)
  +card('南エリア','-9.8%','410件 → 370件',PC.red,'課題：3か月連続で減少',-1)+'</div>','出典：Excel集計表　単位：件');
 const fact=(a,col,b)=>'<div style="font-size:13px;font-weight:bold;color:'+col+';">'+a+'</div><div style="font-size:12px;color:'+PC.txt+';margin-bottom:10px;">'+b+'</div>';
 const s3=slide('6月に西エリアが東エリアを逆転した','<div style="display:flex;gap:14px;align-items:center;"><div style="flex:1.7;min-width:0;">'+svgTrend(['4月','5月','6月'],ser,'西エリア')+'</div><div style="flex:1;'+CARD_STYLE+'padding:14px 14px 6px;"><div style="font-size:15px;font-weight:bold;color:'+PC.navy+';margin-bottom:8px;">読み取れる事実</div>'
  +fact('西エリア：増加',PC.teal,'180 → 210 → 260件')+fact('南エリア：減少',PC.red,'410 → 395 → 370件')+fact('6月は逆転',PC.txt,'西260件が東255件を上回った')+'</div></div>','');
 const col=(n,h,t,c)=>'<div style="flex:1;'+CARD_STYLE+'padding:14px 12px;text-align:center;"><div style="width:30px;height:30px;border-radius:50%;background:'+c+';color:#fff;line-height:30px;font-weight:bold;margin:0 auto 6px;">'+n+'</div><div style="font-size:15px;font-weight:bold;color:'+c+';margin-bottom:6px;">'+h+'</div><div style="font-size:13px;color:'+PC.txt+';text-align:left;line-height:1.6;">'+t+'</div></div>';
 const s4=slide('良い点を活かし、課題の原因を確認する','<div style="display:flex;gap:12px;align-items:stretch;">'
  +col(1,'良い点','西エリアが約1.4倍に増え、全体も+8.1%と増加した',PC.teal)
  +col(2,'課題','南エリアが3か月連続で減少し、40件減った',PC.red)
  +col(3,'改善案','南エリアの減少の原因を調べる。西エリアの進め方を、ほかのエリアにも活かす。毎月、エリア別に確認する',PC.navy)+'</div>','※改善案は、数字をもとにした推測を含みます。');
 const deck=slideDeck([cover,s2,s3,s4]);
 const cmp='<div class="mockdoc" style="max-width:700px;"><h4 style="margin-top:0;">直す前と直した後</h4>'+pTblHtml(['見直す点','直す前','直した後'],[
  ['色','赤・青・緑・オレンジ・紫など、7色','基本色（紺）・強調色（青緑）・文字色（黒）の3色以内'],
  ['文字の大きさ','本文9pt。文章がぎっしり','タイトル24pt以上、本文14pt以上。言葉を短くする'],
  ['タイトル','「結論」「根拠」だけ','何が言えるかを、1文で書く'],
  ['強調','赤字・太字が10か所以上','1枚につき1か所'],
  ['グラフ','全部の線が同じ太さ。凡例・軸ラベルなし','注目する線だけ太く・濃く。タイトル・軸ラベル・凡例あり']],['9em','auto','auto'])+'</div>';
 return tabView([['直した例（スライド）',deck],['直す前と直した後',cmp],['発表メモの例',memoView()],['数字の読み上げ方',readView()]]);
}
function lesson12Example(){
 const tg=(t,c)=>'<span style="display:inline-block;background:'+c+';color:#fff;border-radius:4px;padding:0 8px;font-size:12px;font-weight:bold;margin-right:6px;">'+t+'</span>';
 const demo='<div class="mockdoc" style="max-width:700px;font-size:13px;line-height:1.9;"><h4 style="margin-top:0;">発表の見本（1分）</h4>'
  +'<p>'+tg('0:00～0:10',PC.navy)+'「結論から申し上げます。4月から6月の訪問件数は、全体で約8パーセント増えました。特に西エリアが、約1.4倍に伸びています。」</p>'
  +'<p>'+tg('0:10～0:40',PC.teal)+'「根拠は、こちらのグラフのとおりです。（濃い線を指して）西エリアは、180件から260件へ増え、6月に東エリアを上回りました。一方、南エリアは、3か月続けて減っています。」</p>'
  +'<p>'+tg('0:40～1:00',PC.red)+'「西エリアの進め方を、ほかのエリアにも活かしたいと考えています。南エリアの減少の原因は、来週までに確認させてください。ご確認をお願いいたします。」</p>'
  +'<p style="font-size:12px;color:#595959;margin:0;">ポイント：結論を最初に言う／グラフを指して数字を2つだけ話す／最後は「お願い」で終わる。</p></div>';
 const cmp='<div class="mockdoc" style="max-width:700px;"><h4 style="margin-top:0;">良い発表と改善したい発表</h4>'+pTblHtml(['見る点','良い発表','改善したい発表'],[
  ['始め方','「結論から申し上げます。」と、結論を最初に言う','調査した経緯から話し始める'],
  ['数字','「約8パーセント増えました」と、話し言葉で言う','「+8.1%」「1,265件」と、表の数字をそのまま読む'],
  ['資料の使い方','グラフを指して、要点だけを話す','スライドの文章を、全部読み上げる'],
  ['話し方','文を短く区切り、聞き手を見て話す','早口で、画面ばかり見ている'],
  ['終わり方','「ご確認をお願いいたします。」で終わる','「以上です…」と、尻すぼみになる'],
  ['時間','1分（±10秒）','30秒で終わる、または2分以上かかる']],['8em','auto','auto'])+'</div>';
 return tabView([['発表の見本（時間つき）',demo],['良い発表と改善したい発表',cmp]]);
}
function completeView(n){
 if(n===15) n=14;
 const views={
 1:'<div class="mockdoc"><h4>自己紹介</h4><p><b>■ 氏名</b></p><p>鈴木　さくら（すずき　さくら）</p><p><b>■ 出身</b></p><p>福岡県福岡市</p><p><b>■ 学んでいること</b></p><ul><li>簿記3級の基礎（仕訳と帳簿のつけ方）</li><li>ビジネス文書の書き方（社内文書・お礼状）</li><li>英会話（電話応対の基本表現）</li></ul><p><b>■ 得意なこと</b></p><ul><li>計画を立てて、期限までに進めること</li><li>初対面の人とも笑顔で話すこと</li><li>図や表を使って分かりやすく伝えること</li></ul><p><b>■ 仕事で頑張りたいこと</b></p><ul><li>まず担当業務の流れを正確に覚えます</li><li>分からないことは早めに確認し、ミスを減らします</li><li>お客様に安心してもらえる対応を身につけます</li></ul></div>',
 2:'<div class="mockdoc"><h4>業務指示整理シート</h4><table class="mocktable"><tr><th>目的</th><td>展示会の来場者の声を把握し、今後の企画に活かすため</td></tr><tr><th>作業内容</th><td>来場者アンケートの結果をWordで整理する（回答数・年代・満足度を表にまとめる）</td></tr><tr><th>期限</th><td><b style="color:#C00000;background:#FFF200;">10月8日 12:00</b>　<b style="color:#C00000;">※時刻まで厳守</b></td></tr><tr><th>提出先</th><td>総務部　高橋主任</td></tr><tr><th>確認事項</th><td><b>集計の対象期間が指示書に記載されていない</b><br>→ 全日程分でよいか確認する</td></tr></table><p><b>上司への質問文：</b>確認ですが、指示書に集計の対象期間の記載がありませんでした。展示会の全日程分を対象とする、ということでよろしいでしょうか。</p></div>',
 3:'<div class="mockdoc"><h4>業務報告書</h4><p>宛先：林課長</p><p><b style="color:#C00000;">結論：本日16時までの完了が難しい状況です。</b></p><p><b>■ 現在の状況</b></p><ul><li>納品書データ60件の登録（本日16時完了予定）</li><li>14時時点で60件中36件まで完了（残り24件）</li></ul><p><b>■ 原因</b></p><ul><li>残り24件のうち9件で、品番の記載が漏れている</li><li>品番が分からないまま登録すると誤りになるため、止めている</li></ul><p><b>■ 対応案</b></p><ul><li>記載が揃っている15件を先に登録する</li><li>品番が不明な9件を一覧にして、担当者へ確認する</li><li>回答が得られ次第、残りを登録し、完了見込みを報告する</li></ul><p><b>■ 相談したいこと</b></p><ul><li>品番の確認先は誰にすればよいか、ご指示をお願いします</li><li>16時を過ぎる場合、期限を延長してよいかご判断をお願いします</li></ul></div>',
 4:'<div class="mockdoc"><h4>電話伝言票</h4><table class="mocktable"><tr><th>受信日時</th><td><b>10月6日　14:20</b></td></tr><tr><th>宛先</th><td>営業部　高田様</td></tr><tr><th>相手会社名</th><td>東西物産</td></tr><tr><th>氏名</th><td>中村様</td></tr><tr><th>電話番号</th><td><b>06-9876-5432</b></td></tr><tr><th>用件</th><td><b style="color:#C00000;background:#FFF200;">10月12日納品予定の注文数量を200個から250個へ変更したい</b></td></tr><tr><th>折返し要否</th><td><b style="color:#C00000;">☑ 要</b>　□ 不要</td></tr><tr><th>受信者</th><td>小林　健</td></tr></table></div>',
 5:tabView([['メール文',mailScreen({to:'（相手のメールアドレス）',cc:'',subject:'10月14日打合せ 日程変更のお願い',attach:'打合せ案内文_10月15日15時.docx',body:'<p style="margin:0 0 8px;">北斗工業株式会社 総務部<br>田島様</p><p style="margin:0 0 8px;">お世話になっております。みらい商事の小林です。<br>10月14日10時にお約束しておりました打合せについて、日程の変更をお願いしたくご連絡いたしました。</p><ul style="margin:0 0 8px 18px;padding:0;"><li><b>変更前：</b>10月14日 10:00</li><li><b>変更後：</b><b style="color:#C00000;background:#FFF200;">10月15日 15:00</b></li><li><b>場所：</b>本社3階 応接室（変更なし）</li></ul><p style="margin:0 0 8px;">こちらの都合によるご変更となり、誠に申し訳ございません。ご確認のうえ、ご返信いただけますと幸いです。案内文を添付いたしますので、あわせてご確認ください。<br>何卒よろしくお願い申し上げます。</p><p style="margin:0;color:#595959;">――――――――――――<br>みらい商事株式会社 営業部<br>小林 健<br>電話：03-5555-0000<br>メール：kobayashi@example.co.jp<br>――――――――――――</p>'})],['案内文（Word）','<div class="mockdoc" style="max-width:680px;font-size:13px;line-height:1.9;"><p style="margin:0;">北斗工業株式会社　総務部　田島様</p><p style="margin:0 0 14px;text-align:right;">みらい商事株式会社 営業部　小林 健</p><div style="text-align:center;font-size:20px;font-weight:bold;margin:16px 0 14px;">打合せのご案内（日程変更）</div><p style="margin:0 0 6px;">打合せの日程を、下記のとおり変更いたします。ご確認のほど、よろしくお願い申し上げます。</p><p style="text-align:center;margin:10px 0;">記</p><table style="width:100%;border-collapse:collapse;"><tr><th style="border:1px solid #7F7F7F;padding:6px 10px;font-size:13px;background:#EDF3FA;width:8.5em;text-align:left;">日時</th><td style="border:1px solid #7F7F7F;padding:6px 10px;font-size:13px;"><b style="color:#C00000;">10月15日 15:00～</b>（変更前：10月14日 10:00）</td></tr><tr><th style="border:1px solid #7F7F7F;padding:6px 10px;font-size:13px;background:#EDF3FA;width:8.5em;text-align:left;">場所</th><td style="border:1px solid #7F7F7F;padding:6px 10px;font-size:13px;">本社3階 応接室</td></tr><tr><th style="border:1px solid #7F7F7F;padding:6px 10px;font-size:13px;background:#EDF3FA;width:8.5em;text-align:left;">内容</th><td style="border:1px solid #7F7F7F;padding:6px 10px;font-size:13px;">新商品のご紹介（内容に変更はありません）</td></tr><tr><th style="border:1px solid #7F7F7F;padding:6px 10px;font-size:13px;background:#EDF3FA;width:8.5em;text-align:left;">問い合わせ先</th><td style="border:1px solid #7F7F7F;padding:6px 10px;font-size:13px;">みらい商事株式会社 営業部 小林 健（電話：03-5555-0000／メール：kobayashi@example.co.jp）</td></tr></table><p style="text-align:right;margin:12px 0 0;">以上</p></div>']]),
 6:'<div class="mockdoc"><h4>店舗別売上集計表（単位：円）</h4><table class="mocktable"><tr><th>店舗</th><th>1月</th><th>2月</th><th>3月</th><th>合計</th><th>平均</th><th>最大</th><th>最小</th></tr><tr><td>大阪店</td><td>520,000</td><td>540,000</td><td>510,000</td><td>1,570,000</td><td>523,333</td><td>540,000</td><td>510,000</td></tr><tr><td>京都店</td><td>310,000</td><td>330,000</td><td>360,000</td><td>1,000,000</td><td>333,333</td><td>360,000</td><td>310,000</td></tr><tr><td>神戸店</td><td>280,000</td><td>260,000</td><td>300,000</td><td>840,000</td><td>280,000</td><td>300,000</td><td>260,000</td></tr><tr><td>奈良店</td><td>190,000</td><td>210,000</td><td>200,000</td><td>600,000</td><td>200,000</td><td>210,000</td><td>190,000</td></tr><tr><th>合計</th><td>1,300,000</td><td>1,340,000</td><td>1,370,000</td><td>4,010,000</td><td></td><td></td><td></td></tr><tr><th>平均</th><td>325,000</td><td>335,000</td><td>342,500</td><td>1,002,500</td><td></td><td></td><td></td></tr><tr><th>最大</th><td>520,000</td><td>540,000</td><td>510,000</td><td>1,570,000</td><td></td><td></td><td></td></tr><tr><th>最小</th><td>190,000</td><td>210,000</td><td>200,000</td><td>600,000</td><td></td><td></td><td></td></tr></table><p>合計は =SUM、平均は =AVERAGE、最大は =MAX、最小は =MIN の関数で求めます。</p></div>',
 7:tabView([['全員を表示（フィルターなし）',lesson7View(false)],['フィルターで「未達」のみ表示',lesson7View(true)]]),
 8:'<div class="mockdoc"><h4>売上分析（単位：万円）</h4><table class="mocktable"><tr><th>商品</th><th>1月</th><th>2月</th><th>3月</th><th>合計</th></tr><tr><td>文具</td><td>80</td><td>85</td><td>92</td><td>257</td></tr><tr><td>雑貨</td><td>120</td><td>110</td><td>95</td><td>325</td></tr><tr><td>食品</td><td>50</td><td>65</td><td>88</td><td>203</td></tr><tr><td>衣料</td><td>140</td><td>142</td><td>138</td><td>420</td></tr></table>'+exampleImg('img/lesson8_chart.png','商品別の月別推移（折れ線）と3か月合計（棒）')+'<p><b>事実①：</b>雑貨は 120 → 110 → 95 と減少（1月比 -20.8%）。4商品で減少幅が最も大きい。</p><p><b>事実②：</b>食品は 50 → 65 → 88 と増加（+76.0%）。増加率が最も大きい。</p><p><b>事実③：</b>月別合計は 390 → 402 → 413 と増加。</p><p><b>考察：</b>雑貨の陳列方法や顧客ニーズを確認する必要があります。</p></div>',
 9:'<div class="mockdoc"><h4>会議議事録</h4><p><b>会議名：</b>新入社員研修の改善会議</p><p><b>日時：</b>10月9日 13:30～14:15</p><p><b>場所：</b>第1会議室</p><p><b>参加者：</b>田中、佐々木、森／記録：小林 健</p><p><b>議題：</b>研修方法の見直し（どの方法を中心にするか）</p><p><b>主な意見：</b></p><ul><li>オンライン研修：予算90,000円。移動時間の削減</li><li>集合研修：予算150,000円。受講者どうしの交流の促進</li><li>動画教材：予算60,000円。繰り返し学習ができる</li></ul><p><b style="color:#C00000;">決定：動画教材を中心に導入する。</b></p><p><b>ToDo：</b></p><table class="mocktable"><tr><th>誰が（担当者）</th><th>何を（作業内容）</th><th>いつまで（期限）</th></tr><tr><td>田中</td><td>動画教材の候補を3つ選ぶ</td><td><b style="color:#C00000;background:#FFF200;">10月23日まで</b></td></tr></table></div>',
 10:slideDeck([
 sCover('売上報告','1～3月　商品別売上の分析','提出用資料　報告者：小林 健'),
 sCards('雑貨の売上が、1月から3月にかけて低下しています',[['雑貨　1月→3月','-20.8%','120万円 → 95万円',PC.red,'4商品で減少幅が最も大きい'],['食品　1月→3月','+76.0%','50万円 → 88万円',PC.teal,'増加率が最も大きい'],['全商品の合計','+5.9%','390万円 → 413万円',PC.navy,'1月 → 3月']],'出典：第8回 売上分析（Excel集計表）　単位：万円'),
 sBasis('根拠',exampleImg('img/lesson10_chart.png','商品別 月別売上の推移（折れ線）'),[['雑貨（赤）：減少',PC.red,'120 → 110 → 95万円'],['食品：増加',PC.teal,'50 → 65 → 88万円'],['文具：増加',PC.gray,'80 → 85 → 92万円'],['衣料：ほぼ横ばい',PC.txt,'140 → 142 → 138万円']]),
 sCols('考察・改善案',[['雑貨の原因を調べる','販売状況・顧客層・陳列方法を確認し、減少の原因を特定する'],['好調な商品を活かす','食品の好調要因を調べ、他商品の販促に活かせるか検討する'],['毎月、推移を見る','4月以降も月別に確認し、雑貨の回復を見る']],'※考察と改善案は、数字をもとにした推測を含みます。','全体は増えているが、雑貨の減少が続くと伸びを抑えるおそれがある。')
 ]),
 11:lesson11Example(),
 12:lesson12Example(),
 13:tabView([
 ['Excel',`<div class="mockdoc"><div style="font-size:18px;font-weight:bold;">Excel：支店別売上集計（1～3月）</div><div style="font-size:11px;color:#595959;margin-bottom:8px;">単位：円　目標＝月間目標（青字：入力値／黒字：関数の結果）</div>`
  +tblHtml(['支店','1月','2月','3月','目標','3か月合計','3月達成率','判定'],[['東支店','260,000','280,000','300,000','290,000','840,000','103.4%','達成'],['西支店','350,000','300,000','240,000','320,000','890,000',{t:'75.0%',r:1},'未達'],['南支店','180,000','210,000','260,000','250,000','650,000','104.0%','達成'],['合計','790,000','790,000','800,000','860,000','2,380,000','93.0%','未達']],{inputs:4,fs:11})
  +exampleImg('img/lesson11_excel.png','支店別の月別推移（折れ線）と3月実績・目標の比較（棒）')
  +`<p style="font-size:12px;">関数：=SUM（合計）、=D5/E5（達成率）、=IF（達成／未達）</p></div>`],
 ['Word',`<div class="mockdoc" style="font-size:13px;">`+wTitle('売上分析報告書')+wMeta('宛先：営業部 上司　報告者：小林 健')+wConc('結論：西支店が3月の目標を80,000円下回り、全体も目標に60,000円届いていません。')
  +wHead('根拠となる数値')+tblHtml(['支店','3月実績','3月目標','達成率','1月比','判定'],[['東支店','300,000','290,000','103.4%','+15.4%','達成'],['西支店','240,000','320,000',{t:'75.0%',r:1},'-31.4%','未達'],['南支店','260,000','250,000','104.0%','+44.4%','達成'],['合計','800,000','860,000','93.0%','+1.3%','未達']])
  +wHead('問題点')+wList(['西支店は1月から3月にかけて減少を続け、3月に未達となった唯一の支店','西支店の目標との差（-80,000円）が、全体の未達の主な要因'])
  +wHead('改善案')+wList(['西支店の来店状況・客層・販促方法を確認する','東・南支店の好調要因を整理し、西支店にも活かす','4月以降も月別に目標との差を確認する'])+`</div>`],
 ['PowerPoint',slideDeck([
  sCover('総合演習 報告資料','1～3月　支店別売上の分析','提出用資料　報告者：小林 健'),
  sCards('西支店が3月の目標を大きく下回り、全体も目標に届いていません',[['西支店　3月達成率','75.0%','240,000円 ／ 目標320,000円',PC.red,'目標より80,000円不足'],['全体　3月達成率','93.0%','800,000円 ／ 目標860,000円',PC.navy,'目標より60,000円不足'],['東・南支店　3月','達成','東 103.4% ／ 南 104.0%',PC.teal,'どちらも目標を上回った']],'出典：Excel集計表　目標は月間目標として3月実績と比較　単位：円'),
  dCenter(exampleImg('img/lesson11_ppt.png','売上分析スライド（折れ線グラフと棒グラフ）').replace('max-width:100%;display:block;','max-width:100%;max-height:250px;display:block;')),
  sCols('問題点と改善案',[['問題点','西支店の売上が減り続け（350,000 → 300,000 → 240,000円、-31.4%）、3月の目標に届いていない（達成率75.0%、80,000円不足）'],['改善案','西支店の来店状況・客層・販促方法を確認し、減少の原因を特定する。東・南支店の好調要因を整理し、西支店にも活かす']],'※改善案は、数字をもとにした推測を含みます。')
 ])]
 ]),
 14:tabView([
 ['Excel',`<div class="mockdoc"><div style="font-size:13px;margin-bottom:6px;"><b>資料No.</b> 例　<b>学籍番号</b> 25100　<b>氏名</b> 山田 太郎</div><div style="font-size:18px;font-weight:bold;">Excel：倉庫別の出荷件数（9月～11月）</div><div style="font-size:11px;color:#595959;margin-bottom:8px;">単位：件　（青字：入力値／黒字：関数の結果）</div>`
  +tblHtml(["倉庫", "9月", "10月", "11月", "11月目標", "3か月合計", "11月達成率", "判定", "9月比"],[["東倉庫", "320", "335", "350", "340", "1,005", "102.9%", "達成", "+9.4%"], ["西倉庫", "410", "380", "350", "400", "1,140", {"t": "87.5%", "r": 1}, "未達", "-14.6%"], ["南倉庫", "250", "270", "300", "280", "820", "107.1%", "達成", "+20.0%"], ["北倉庫", "290", "295", "300", "298", "885", "100.7%", "達成", "+3.4%"], ["合計", "1,270", "1,280", "1,300", "1,318", "3,850", "98.6%", "未達", "+2.4%"]],{inputs:4,fs:11})
  +'<figure style="margin:12px 0;padding:8px;border:2px dashed #e3b93f;border-radius:8px;background:#fffdf3;"><svg viewBox="0 0 520 250" style="width:100%;max-width:520px;display:block;margin:auto;background:#fff;font-family:sans-serif;"><text x="220.0" y="18" font-size="13" font-weight="bold" text-anchor="middle" fill="#262626">倉庫別の月別推移（単位：件）</text><line x1="50" y1="220.0" x2="400" y2="220.0" stroke="#ddd"/><text x="44" y="224.0" font-size="10" text-anchor="end" fill="#595959">0</text><line x1="50" y1="182.0" x2="400" y2="182.0" stroke="#ddd"/><text x="44" y="186.0" font-size="10" text-anchor="end" fill="#595959">100</text><line x1="50" y1="144.0" x2="400" y2="144.0" stroke="#ddd"/><text x="44" y="148.0" font-size="10" text-anchor="end" fill="#595959">200</text><line x1="50" y1="106.0" x2="400" y2="106.0" stroke="#ddd"/><text x="44" y="110.0" font-size="10" text-anchor="end" fill="#595959">300</text><line x1="50" y1="68.0" x2="400" y2="68.0" stroke="#ddd"/><text x="44" y="72.0" font-size="10" text-anchor="end" fill="#595959">400</text><line x1="50" y1="30.0" x2="400" y2="30.0" stroke="#ddd"/><text x="44" y="34.0" font-size="10" text-anchor="end" fill="#595959">500</text><text x="108.3" y="240" font-size="11" text-anchor="middle" fill="#262626">9月</text><text x="225.0" y="240" font-size="11" text-anchor="middle" fill="#262626">10月</text><text x="341.7" y="240" font-size="11" text-anchor="middle" fill="#262626">11月</text><polyline fill="none" stroke="#1F3A5F" stroke-width="2.5" points="108.3,98.4 225.0,92.7 341.7,87.0"/><circle cx="108.3" cy="98.4" r="3.5" fill="#1F3A5F"/><circle cx="225.0" cy="92.7" r="3.5" fill="#1F3A5F"/><circle cx="341.7" cy="87.0" r="3.5" fill="#1F3A5F"/><rect x="414" y="40" width="12" height="4" fill="#1F3A5F"/><text x="430" y="46" font-size="11" fill="#262626">東倉庫</text><polyline fill="none" stroke="#C0392B" stroke-width="2.5" points="108.3,64.2 225.0,75.6 341.7,87.0"/><circle cx="108.3" cy="64.2" r="3.5" fill="#C0392B"/><circle cx="225.0" cy="75.6" r="3.5" fill="#C0392B"/><circle cx="341.7" cy="87.0" r="3.5" fill="#C0392B"/><rect x="414" y="60" width="12" height="4" fill="#C0392B"/><text x="430" y="66" font-size="11" fill="#262626">西倉庫</text><polyline fill="none" stroke="#1B8A8F" stroke-width="2.5" points="108.3,125.0 225.0,117.4 341.7,106.0"/><circle cx="108.3" cy="125.0" r="3.5" fill="#1B8A8F"/><circle cx="225.0" cy="117.4" r="3.5" fill="#1B8A8F"/><circle cx="341.7" cy="106.0" r="3.5" fill="#1B8A8F"/><rect x="414" y="80" width="12" height="4" fill="#1B8A8F"/><text x="430" y="86" font-size="11" fill="#262626">南倉庫</text><polyline fill="none" stroke="#7F7F7F" stroke-width="2.5" points="108.3,109.8 225.0,107.9 341.7,106.0"/><circle cx="108.3" cy="109.8" r="3.5" fill="#7F7F7F"/><circle cx="225.0" cy="107.9" r="3.5" fill="#7F7F7F"/><circle cx="341.7" cy="106.0" r="3.5" fill="#7F7F7F"/><rect x="414" y="100" width="12" height="4" fill="#7F7F7F"/><text x="430" y="106" font-size="11" fill="#262626">北倉庫</text></svg><figcaption style="font-size:13px;color:#8a6d00;text-align:center;margin-top:6px;">※これは例示です。数字・名称は課題とは異なります。（折れ線グラフ）</figcaption></figure>'+'<figure style="margin:12px 0;padding:8px;border:2px dashed #e3b93f;border-radius:8px;background:#fffdf3;"><svg viewBox="0 0 520 250" style="width:100%;max-width:520px;display:block;margin:auto;background:#fff;font-family:sans-serif;"><text x="220.0" y="18" font-size="13" font-weight="bold" text-anchor="middle" fill="#262626">11月の実績と目標（単位：件）</text><line x1="50" y1="220.0" x2="400" y2="220.0" stroke="#ddd"/><text x="44" y="224.0" font-size="10" text-anchor="end" fill="#595959">0</text><line x1="50" y1="182.0" x2="400" y2="182.0" stroke="#ddd"/><text x="44" y="186.0" font-size="10" text-anchor="end" fill="#595959">100</text><line x1="50" y1="144.0" x2="400" y2="144.0" stroke="#ddd"/><text x="44" y="148.0" font-size="10" text-anchor="end" fill="#595959">200</text><line x1="50" y1="106.0" x2="400" y2="106.0" stroke="#ddd"/><text x="44" y="110.0" font-size="10" text-anchor="end" fill="#595959">300</text><line x1="50" y1="68.0" x2="400" y2="68.0" stroke="#ddd"/><text x="44" y="72.0" font-size="10" text-anchor="end" fill="#595959">400</text><line x1="50" y1="30.0" x2="400" y2="30.0" stroke="#ddd"/><text x="44" y="34.0" font-size="10" text-anchor="end" fill="#595959">500</text><rect x="67.5" y="87.0" width="24.2" height="133.0" fill="#1F3A5F"/><rect x="93.8" y="90.8" width="24.2" height="129.2" fill="#A6A6A6"/><text x="93.8" y="240" font-size="11" text-anchor="middle" fill="#262626">東倉庫</text><rect x="155.0" y="87.0" width="24.2" height="133.0" fill="#1F3A5F"/><rect x="181.2" y="68.0" width="24.2" height="152.0" fill="#A6A6A6"/><text x="181.2" y="240" font-size="11" text-anchor="middle" fill="#262626">西倉庫</text><rect x="242.5" y="106.0" width="24.2" height="114.0" fill="#1F3A5F"/><rect x="268.8" y="113.6" width="24.2" height="106.4" fill="#A6A6A6"/><text x="268.8" y="240" font-size="11" text-anchor="middle" fill="#262626">南倉庫</text><rect x="330.0" y="106.0" width="24.2" height="114.0" fill="#1F3A5F"/><rect x="356.2" y="106.8" width="24.2" height="113.2" fill="#A6A6A6"/><text x="356.2" y="240" font-size="11" text-anchor="middle" fill="#262626">北倉庫</text><rect x="414" y="40" width="12" height="10" fill="#1F3A5F"/><text x="430" y="49" font-size="11" fill="#262626">11月実績</text><rect x="414" y="60" width="12" height="10" fill="#A6A6A6"/><text x="430" y="69" font-size="11" fill="#262626">11月目標</text></svg><figcaption style="font-size:13px;color:#8a6d00;text-align:center;margin-top:6px;">※これは例示です。数字・名称は課題とは異なります。（集合縦棒グラフ）</figcaption></figure>'
  +`<p style="font-size:12px;">関数：=SUM（3か月合計・合計）、=D6/E6（達成率）、=IF(G6>=1,"達成","未達")（判定）、=(D6-B6)/B6（9月比）</p></div>`],
 ['Word',`<div class="mockdoc" style="font-size:13px;">`+wMeta('20XX年X月X日')+wMeta("宛先：物流部 松本課長")+wMeta('報告者：資料No.例　25100　山田 太郎')+wTitle("9月～11月　倉庫別の出荷件数の分析報告書")+wConc("結論：西倉庫が11月の目標を50件下回り（達成率87.5%）、全体も目標に18件届いていません。")
  +wHead('根拠となる数値')+tblHtml(["倉庫", "11月実績", "11月目標", "達成率", "9月比", "判定"],[["東倉庫", "350", "340", "102.9%", "+9.4%", "達成"], ["西倉庫", "350", "400", {"t": "87.5%", "r": 1}, "-14.6%", "未達"], ["南倉庫", "300", "280", "107.1%", "+20.0%", "達成"], ["北倉庫", "300", "298", "100.7%", "+3.4%", "達成"], ["合計", "1,300", "1,318", "98.6%", "+2.4%", "未達"]])
  +wHead('問題点')+wList(["西倉庫は9月から11月にかけて減り続け（410→380→350件、-14.6%）、11月に未達となった唯一の倉庫", "西倉庫の目標との差（-50件）が、ほかの倉庫の超過分（合計+32件）を上回り、全体も未達（達成率98.6%）"])+wHead('改善案')+wList(["西倉庫の出荷先・作業体制・人員配置を確認し、減少の原因を調べる", "南倉庫（9月比+20.0%）の伸びた要因を整理し、ほかの倉庫にも共有する", "12月以降も月別に目標との差を確認し、早めに対策を取る"])+`</div>`],
 ['PowerPoint',slideDeck([
  sCover('総合実技試験 報告資料',"資料No.例　9月～11月　倉庫別の出荷件数",'学籍番号：25100　氏名：山田 太郎'),
  sCards("西倉庫が11月の目標を50件下回り（達成率87.5%）、全体も目標に18件届いていません。",[["西倉庫　11月達成率","87.5%","350件 ／ 目標400件",PC.red,"目標より50件不足"],["全体　11月達成率","98.6%","1,300件 ／ 目標1,318件",PC.navy,"目標より18件不足"],["ほかの倉庫",'達成',"東倉庫 102.9%・南倉庫 107.1%・北倉庫 100.7%",PC.teal,'3か所とも目標を上回った']],"出典：Excel集計表　単位：件")+'<div style="text-align:right;font-size:11px;color:#595959;margin-top:-14px;">資料No.例</div>',
  sBasis('分析結果','<figure style="margin:0;padding:6px;border:2px dashed #e3b93f;border-radius:8px;background:#fffdf3;"><svg viewBox="0 0 520 250" style="width:100%;max-width:520px;display:block;margin:auto;background:#fff;font-family:sans-serif;"><text x="220.0" y="18" font-size="13" font-weight="bold" text-anchor="middle" fill="#262626">倉庫別の月別推移（単位：件）</text><line x1="50" y1="220.0" x2="400" y2="220.0" stroke="#ddd"/><text x="44" y="224.0" font-size="10" text-anchor="end" fill="#595959">0</text><line x1="50" y1="182.0" x2="400" y2="182.0" stroke="#ddd"/><text x="44" y="186.0" font-size="10" text-anchor="end" fill="#595959">100</text><line x1="50" y1="144.0" x2="400" y2="144.0" stroke="#ddd"/><text x="44" y="148.0" font-size="10" text-anchor="end" fill="#595959">200</text><line x1="50" y1="106.0" x2="400" y2="106.0" stroke="#ddd"/><text x="44" y="110.0" font-size="10" text-anchor="end" fill="#595959">300</text><line x1="50" y1="68.0" x2="400" y2="68.0" stroke="#ddd"/><text x="44" y="72.0" font-size="10" text-anchor="end" fill="#595959">400</text><line x1="50" y1="30.0" x2="400" y2="30.0" stroke="#ddd"/><text x="44" y="34.0" font-size="10" text-anchor="end" fill="#595959">500</text><text x="108.3" y="240" font-size="11" text-anchor="middle" fill="#262626">9月</text><text x="225.0" y="240" font-size="11" text-anchor="middle" fill="#262626">10月</text><text x="341.7" y="240" font-size="11" text-anchor="middle" fill="#262626">11月</text><polyline fill="none" stroke="#1F3A5F" stroke-width="2.5" points="108.3,98.4 225.0,92.7 341.7,87.0"/><circle cx="108.3" cy="98.4" r="3.5" fill="#1F3A5F"/><circle cx="225.0" cy="92.7" r="3.5" fill="#1F3A5F"/><circle cx="341.7" cy="87.0" r="3.5" fill="#1F3A5F"/><rect x="414" y="40" width="12" height="4" fill="#1F3A5F"/><text x="430" y="46" font-size="11" fill="#262626">東倉庫</text><polyline fill="none" stroke="#C0392B" stroke-width="2.5" points="108.3,64.2 225.0,75.6 341.7,87.0"/><circle cx="108.3" cy="64.2" r="3.5" fill="#C0392B"/><circle cx="225.0" cy="75.6" r="3.5" fill="#C0392B"/><circle cx="341.7" cy="87.0" r="3.5" fill="#C0392B"/><rect x="414" y="60" width="12" height="4" fill="#C0392B"/><text x="430" y="66" font-size="11" fill="#262626">西倉庫</text><polyline fill="none" stroke="#1B8A8F" stroke-width="2.5" points="108.3,125.0 225.0,117.4 341.7,106.0"/><circle cx="108.3" cy="125.0" r="3.5" fill="#1B8A8F"/><circle cx="225.0" cy="117.4" r="3.5" fill="#1B8A8F"/><circle cx="341.7" cy="106.0" r="3.5" fill="#1B8A8F"/><rect x="414" y="80" width="12" height="4" fill="#1B8A8F"/><text x="430" y="86" font-size="11" fill="#262626">南倉庫</text><polyline fill="none" stroke="#7F7F7F" stroke-width="2.5" points="108.3,109.8 225.0,107.9 341.7,106.0"/><circle cx="108.3" cy="109.8" r="3.5" fill="#7F7F7F"/><circle cx="225.0" cy="107.9" r="3.5" fill="#7F7F7F"/><circle cx="341.7" cy="106.0" r="3.5" fill="#7F7F7F"/><rect x="414" y="100" width="12" height="4" fill="#7F7F7F"/><text x="430" y="106" font-size="11" fill="#262626">北倉庫</text></svg><figcaption style="font-size:11px;color:#8a6d00;text-align:center;">※これは例示です。</figcaption></figure>',[["西倉庫：減り続けている",PC.red,"410→380→350件（-14.6%）"],["南倉庫：大きく伸びた",PC.teal,"250→270→300件（+20.0%）"],['全体',PC.navy,"11月達成率 98.6%"]],'資料No.例'),
  sCols('問題点と改善案',[['問題点',"西倉庫は9月から11月にかけて減り続け（410→380→350件、-14.6%）、11月に未達となった唯一の倉庫"],['改善案',"西倉庫の出荷先・作業体制・人員配置を確認し、減少の原因を調べる。南倉庫（9月比+20.0%）の伸びた要因を整理し、ほかの倉庫にも共有する"]],'※改善案は、数字をもとにした推測を含みます。　資料No.例')
 ])]
 ])}; return views[n];
}
const stepDetails={
 13:{label:'PowerPointの見せ方の目安を詳しく',html:[
  '<p>資料だけで内容が伝わるように、次の目安で見直します。全部できなくても、まず「文字の大きさ」を守りましょう。</p>',
  '<h4>A. 文字の大きさ</h4>',
  '<ul><li>タイトルは<b>24pt以上</b>、本文は<b>14pt以上</b>にします。</li><li>文字が入りきらないときは、文字を小さくせず、文を短くします（「〜について」「〜となっております」などを削る）。</li></ul>',
  '<h4>B. 色は3色以内</h4>',
  '<ul><li>基本の色（タイトル・図形）、強調の色（目立たせたい1か所）、文字の色（黒か濃い灰色）の3色にそろえます。</li><li>グラフで注目しない線や棒は、灰色にしてもかまいません。</li></ul>',
  '<h4>C. 強調は1枚につき1か所</h4>',
  '<ul><li>太字・色・囲みのどれか1つで、いちばん伝えたい数字（例：未達の達成率）だけを目立たせます。</li><li>あちこちを強調すると、どこが大事か分からなくなります。</li></ul>',
  '<h4>D. 配置</h4>',
  '<ul><li>タイトルは左上、中身は中央にまとめ、スライドの端まで詰めこみません。</li><li>グラフを貼ったら、グラフのタイトルと単位が読める大きさか確認します。</li></ul>',
  '<div class="bad">本文を10ptにして、長い文章を全部入れた</div>',
  '<div class="good">本文は14pt以上にして、結論と数字だけを短く書く</div>'
 ].join('')},
 11:{label:'見せ方の直し方を詳しく',html:[
  '<h4>A. 色を3色にそろえる</h4>',
  '<ol>',
  '<li>資料で使われている色を数えます。タイトル・強調・グラフ・文字の色を、順に見ます。</li>',
  '<li>基本色（タイトル・図形）、強調色（注目する1か所）、文字色（黒か濃い灰色）の3色を決めます。</li>',
  '<li>決めた色以外を、［ホーム］の［フォントの色］や、［図形の書式］の［図形の塗りつぶし］で直します。グラフの注目しない線は、灰色にしてかまいません。</li>',
  '</ol>',
  '<h4>B. 文字の大きさを整える</h4>',
  '<ul>',
  '<li>直したい文字を選び、［ホーム］のフォントサイズで変えます。</li>',
  '<li>目安は、<b>タイトル24pt以上、本文14pt以上</b>です（出典などの注は小さくてかまいません）。</li>',
  '<li>文字が入りきらないときは、文字を小さくせず、<b>言葉を減らします</b>。</li>',
  '</ul>',
  '<h4>C. 強調は1枚につき1か所</h4>',
  '<p>太字・色・囲みのどれか1つを使い、見てほしい場所を1か所だけにします。</p>',
  '<h4>D. グラフを直す</h4>',
  '<ul>',
  '<li><b>注目する線：</b>線を右クリック→［データ系列の書式設定］→［塗りつぶしと線］で、太さ4pt前後・濃い色にします。ほかの線は、2pt以下の灰色にします。</li>',
  '<li><b>縦軸：</b>縦軸の数字を右クリック→［軸の書式設定］で、最小値を0にします。途中から始めると、差が大きく見えてしまいます。</li>',
  '<li><b>タイトル・軸ラベル・凡例：</b>第8回の「グラフを詳しく」と同じ手順で整えます。</li>',
  '</ul>',
  '<h4>E. よくある直し方</h4>',
  '<div class="bad">文字を小さくして、全部の文章を入れた</div>',
  '<div class="good">言葉を減らして、短い文にする。細かい内容は資料に書かない</div>',
  '<div class="bad">強調があちこちにあり、どこを見ればよいか分からない</div>',
  '<div class="good">1枚につき1か所に絞る</div>',
  '<div class="bad">グラフの色と、文章の強調の色が違う</div>',
  '<div class="good">同じ色にそろえる（注目する線の色＝文章の強調色）</div>',
  '<h4>F. 見せ方のチェック</h4>',
  '<ul>',
  '<li>色が3色以内で、文字の大きさの基準を満たしている</li>',
  '<li>強調は1枚につき1か所で、グラフは注目する線だけが目立っている</li>',
  '<li>数字と結論が、集計データと一致している（内容は変えていない）</li>',
  '<li>表紙の「資料No.」が残っている</li>',
  '</ul>',
  '<div class="tipBox"><b>補足：</b>直す前に、元の資料を別名で保存しておくと、やり直したいときに戻れます。</div>'
 ].join('')},
 '11b':{label:'発表の準備（ノート欄・スライドショー）を詳しく',html:[
  '<h4>A. ノート欄に発表メモを書く</h4>',
  '<ol>',
  '<li>画面の下にある［ノート］をクリックします（出ていないときは、［表示］→［ノート］）。</li>',
  '<li>表示された「ノートを入力」の欄に、そのスライドで話す内容を書きます。</li>',
  '<li>書く内容は、<b>結論（1～2文）→根拠（数字2つ）→お願い（1文）</b>の順です。全体で300字前後にします。</li>',
  '<li>最後のスライドのノート欄に、想定される質問1つと、その答えも書きます。</li>',
  '</ol>',
  '<h4>B. 数字を話し言葉にする</h4>',
  '<ul>',
  '<li>「+13.0%」は「約13パーセント増えました」、「115件 → 130件」は「115件から130件へ」と書きます。</li>',
  '<li>不良率などの%の変化は、「パーセント」ではなく「ポイント」で言います（例：0.9ポイント上がりました）。</li>',
  '<li>完成例の「数字の読み上げ方」「発表メモの例」も見てください。</li>',
  '</ul>',
  '<h4>C. スライドショーで練習する</h4>',
  '<ul>',
  '<li><b>最初から：</b>［スライドショー］→［最初から］、またはF5キー</li>',
  '<li><b>今のスライドから：</b>Shift+F5</li>',
  '<li><b>次へ／前へ：</b>Enterキーか→キーで次へ、←キーで前へ</li>',
  '<li><b>ポインタ：</b>Ctrlキーを押しながら、マウスの左ボタンを押すと、レーザーポインターになります。グラフの強調した線を指すときに使います。</li>',
  '<li><b>終了：</b>Escキー</li>',
  '</ul>',
  '<h4>D. 発表者ツールで確認する</h4>',
  '<p>スライドショー中に右クリックし、［発表者ツールを表示］を選ぶと、ノート欄のメモと経過時間が見えます。練習のときに使うと便利です。本番は、メモを見すぎないようにします。</p>',
  '<h4>E. 時間を測る</h4>',
  '<ul>',
  '<li>スマートフォンのストップウォッチなどで、<b>1分（±10秒）</b>になっているか測ります。</li>',
  '<li>短すぎるときは根拠の説明を足し、長すぎるときは数字を減らします。1分はおよそ300字です。</li>',
  '<li>ひとりで2回以上練習します。声に出して練習するのが大切です。</li>',
  '</ul>',
  '<h4>F. よくある直し方</h4>',
  '<div class="bad">スライドの文章を、全部読み上げてしまう</div>',
  '<div class="good">結論と、数字2つだけを話す。細かい内容は、資料に任せる</div>',
  '<div class="bad">早口で、聞き取りにくい</div>',
  '<div class="good">短い文に区切り、文の終わりで一息つく</div>',
  '<div class="bad">数字だけを言って、意味を言わない</div>',
  '<div class="good">「115件から130件へ、約13パーセント増えました」と、変化まで言う</div>',
  '<h4>G. 提出前のチェック</h4>',
  '<ul>',
  '<li>各スライドのノート欄に、発表メモが書いてある（全体で300字前後）</li>',
  '<li>最後のノート欄に、想定される質問と答えが書いてある</li>',
  '<li>ひとりで、1分（±10秒）で話せることを確認した</li>',
  '<li>ファイル名が、指定のとおりになっている</li>',
  '</ul>',
  '<div class="tipBox"><b>補足：</b>質問されて答えられないときは、推測で答えず、「確認して、後ほどご回答いたします。」と伝えます。</div>'
 ].join('')},
 7:{label:'条件付き書式を詳しく',html:[
  '<h4>A. 条件付き書式とは</h4>',
  '<p>セルの値が条件に当てはまったときだけ、自動で色や太字をつける機能です。「未達」の行を目で探さなくても、すぐに見つけられます。あとから数値を変えて判定が変わると、色も自動で変わります。</p>',
  '<p>ここでは、次の2つの方法を紹介します。まず方法1でできれば十分です。方法2は、行全体に色をつけたいときに使います。</p>',
  '<h4>B. 方法1：判定の列だけに色をつける</h4>',
  '<ol>',
  '<li>色をつけたい「判定」の列のデータ部分を選択します。<b>見出し（「判定」の文字）は含めません。</b></li>',
  '<li>［ホーム］→［条件付き書式］→［セルの強調表示ルール］→［指定の値に等しい］を選びます。</li>',
  '<li>左の欄に「未達」と入力します。</li>',
  '<li>右の「書式」の▼から、「濃い赤の文字、明るい赤の背景」などを選び、［OK］を押します。</li>',
  '</ol>',
  '<h4>C. 方法2：行全体に色をつける（数式を使う）</h4>',
  '<ol>',
  '<li>表のデータ部分（担当者から判定まで）を選択します。<b>見出し行は含めません。</b></li>',
  '<li>［ホーム］→［条件付き書式］→［新しいルール］を選びます。</li>',
  '<li>「ルールの種類を選択してください」で、［数式を使用して、書式設定するセルを決定］を選びます。</li>',
  '<li>「次の数式を満たす場合に値を書式設定」の欄に、数式を入力します。例：データが2行目から始まり、判定が D 列にある場合は <b>=$D2="未達"</b></li>',
  '<li>［書式］を押し、［フォント］で太字と赤い文字、［塗りつぶし］で薄い赤を選び、［OK］を2回押します。</li>',
  '</ol>',
  '<div class="tipBox"><b>数式の読み方：</b>「$D2」の<b>$</b>は、列をD列に固定する印です。これで、各行の「判定」を見て、その行全体の色を決められます。「2」は、選択した範囲の<b>先頭の行の番号</b>です。選択の先頭が3行目なら「$D3」にします。</div>',
  '<h4>D. 設定を確かめる・直す</h4>',
  '<ul>',
  '<li><b>確かめる：</b>未達の行（またはセル）だけに色がつき、達成には色がついていないことを見ます。</li>',
  '<li><b>試す：</b>実績の数値を一時的に変えてみて、判定と色が一緒に変わるか確認します。確認したら、数値を元に戻します。</li>',
  '<li><b>直す：</b>［ホーム］→［条件付き書式］→［ルールの管理］を開き、「書式ルールの表示」を［このワークシート］にします。ルールを選んで［ルールの編集］で数式や色を直せます。いらないルールは［ルールの削除］で消せます。</li>',
  '</ul>',
  '<h4>E. よくある直し方</h4>',
  '<div class="bad">全部の行に色がついてしまった</div>',
  '<div class="good">数式の先頭の行番号が、選択した範囲の先頭の行と合っているか、「$D」の$が付いているか確認する</div>',
  '<div class="bad">どの行にも色がつかない</div>',
  '<div class="good">数式の先頭に「=」があるか、「未達」の前後の「"」が半角になっているか、判定の列の文字（未達）と一致しているか確認する</div>',
  '<div class="bad">見出し行にも色がついてしまった</div>',
  '<div class="good">［ルールの管理］で「適用先」を開き、見出し行を除いた範囲に直す</div>',
  '<h4>F. 提出前のチェック</h4>',
  '<ul>',
  '<li>「未達」だけが目立ち、「達成」には色がついていない</li>',
  '<li>色だけでなく、判定の列に「未達」の文字も入っている（白黒で印刷しても分かる）</li>',
  '<li>元のデータを削除したり、書き換えたままにしたりしていない</li>',
  '</ul>',
  '<div class="tipBox"><b>補足：</b>条件付き書式は、フィルターとは別の機能です。色をつけても行は隠れません。「未達」だけを表示したいときは、これまでの手順どおり［データ］→［フィルター］を使います。</div>'
 ].join('')},
 8:{label:'グラフを詳しく',html:[
 '<h4>A. グラフを作る</h4>',
 '<ol>',
 '<li>見出し行を含めて、表の範囲（商品名と4月〜6月）を選択します。折れ線グラフのときは「合計」の列を含めません。</li>',
 '<li>［挿入］→［グラフ］から、時間の変化は「マーカー付き折れ線」、大きさの比較は「集合縦棒」を選びます。</li>',
 '<li>線が月ごとではなく、商品ごとになっているか確認します。逆になっていたら、［グラフのデザイン］→［行/列の切り替え］を押します。</li>',
 '</ol>',
 '<h4>B. グラフの要素を整える</h4>',
 '<p>グラフをクリックすると右上に出る［＋］（グラフ要素）で、次の項目を設定します。</p>',
 '<ul>',
 '<li><b>グラフタイトル：</b>タイトルをクリックして書き換えます。例：「商品別 月別売上の推移（単位：万円）」</li>',
 '<li><b>軸ラベル：</b>［軸ラベル］にチェックを入れ、縦軸に「売上（万円）」、横軸に「月」と入力します。</li>',
 '<li><b>凡例：</b>グラフの下または右に表示します。</li>',
 '<li><b>データラベル：</b>数値を見せたいときに追加します。線が重なって読みにくいときは、強調したい線だけにします。</li>',
 '</ul>',
 '<h4>C. 見た目を調整する</h4>',
 '<ul>',
 '<li><b>文字の大きさ：</b>変えたい文字をクリックし、［ホーム］のフォントサイズで変更します。目安は、タイトル14〜16pt、軸と凡例12pt前後です。</li>',
 '<li><b>線の色・太さ：</b>線を右クリックして［データ系列の書式設定］を開き、［塗りつぶしと線］で色と幅を変えます。強調したい1本だけを太く（4pt前後）、他は細く（2pt前後）します。</li>',
 '<li><b>縦軸の範囲：</b>縦軸の数字を右クリックして［軸の書式設定］を開き、［軸のオプション］で最小値・最大値・間隔を決めます。最大値は、データの最大値より少し大きくします（例：最大が160なら180）。</li>',
 '</ul>',
 '<h4>D. 大きさと位置を整える</h4>',
 '<ul>',
 '<li>グラフの枠をドラッグして、表と重ならない位置に動かします。</li>',
 '<li>枠の角をドラッグして、文字が読める大きさに調整します。</li>',
 '</ul>',
 '<h4>E. よくある直し方</h4>',
 '<div class="bad">タイトルが大きすぎて2行に折れている</div>',
 '<div class="good">タイトルをクリックし、［ホーム］で14〜16pt程度に小さくする</div>',
 '<div class="bad">全部の線が同じ太さで、どれを見ればよいか分からない</div>',
 '<div class="good">注目する線だけを太く・目立つ色にし、他は細くする</div>',
 '<div class="bad">縦軸の上限が高すぎて、線が下に寄っている</div>',
 '<div class="good">最大値を、データの最大値より少し大きい値に変える</div>',
 '<h4>F. 提出前のチェック</h4>',
 '<ul>',
 '<li>タイトル・軸ラベル・単位・凡例がそろっている</li>',
 '<li>グラフの数字が、表の数字と一致している</li>',
 '<li>色だけでなく、線の太さやラベルでも区別できる</li>',
 '</ul>',
 '<div class="tipBox"><b>補足：</b>Macでは［＋］ボタンがありません。［グラフのデザイン］→［グラフ要素を追加］から同じ設定ができます。PowerPointに貼るときは、［貼り付け］の▼で［元の書式を保持しデータを埋め込む］を選ぶと、あとから数値を編集できます。</div>'
 ].join('')}
};
function stepDetail(n){
 return [stepDetails[n],stepDetails[n+'b']].filter(Boolean).map(d=>'<button type="button" class="toggleBtn" style="margin-top:12px;margin-right:8px;" onclick="let e=this.nextElementSibling;e.hidden=!e.hidden">'+d.label+'（表示／非表示）</button><div class="exampleBox" hidden>'+d.html+'</div>').join('');
}
/* ===== 練習用資料（画面埋め込み）：第2・3・4・5・9・10・11回 ===== */
function pTalk(title,scene,lines,tail){
 return '<div class="mockdoc"><h4>'+title+'</h4><p style="font-size:13px;color:#595959;">'+scene+'</p>'
  +lines.map(l=>{const me=(l[0]==='あなた');return '<div style="display:flex;gap:10px;margin:7px 0;"><div style="flex:0 0 5.5em;font-weight:bold;color:'+(me?'#245b9e':'#8a5a00')+';">'+l[0]+'</div><div style="flex:1;background:'+(me?'#eef4fb':'#fff8e7')+';border-radius:8px;padding:6px 10px;">'+l[1]+'</div></div>';}).join('')
  +(tail||'')+'</div>';
}
function practiceWrap(html){
 return '<div class="practiceView" style="border:1px solid #ccd6e2;border-radius:10px;padding:14px;background:#f8fafc;margin:10px 0;"><div style="font-size:12px;color:#66758a;margin-bottom:6px;">📄 配布資料（画面表示）</div>'+html+'</div>';
}
function pDoc(title,rows){
 return '<div class="mockdoc"><h4>'+title+'</h4>'+rows.map(r=>'<p><b>'+r[0]+'：</b>'+r[1]+'</p>').join('')+'</div>';
}
function pXl(sheet,head,rows){
 return '<div class="mockdoc" style="max-width:none;"><div style="font-size:12px;color:#595959;margin-bottom:6px;">Excelデータ（シート名：'+sheet+'）</div><table class="mocktable" style="width:auto;min-width:60%;"><tr>'
  +head.map(h=>'<th style="background:#edf3fa;">'+h+'</th>').join('')+'</tr>'
  +rows.map(r=>'<tr>'+r.map(c=>'<td style="text-align:'+(typeof c==='number'?'right':'left')+';">'+(typeof c==='number'?c.toLocaleString('ja-JP'):c)+'</td>').join('')+'</tr>').join('')
  +'</table></div>';
}
function pTpl(slides){
 return slideDeck(slides.map(x=>'<h4>'+x[0]+'</h4>'+(x[1]?'<p>'+x[1]+'</p>':'')))+'<p style="font-size:12px;color:#66758a;text-align:center;">※テンプレートのイメージです。実際のファイルは、下のボタンからダウンロードして使います。</p>';
}
const practiceViews={
 2:pDoc('業務指示書',[['依頼内容','新人研修の参加者一覧をWordで整理してください。'],['期限','9月20日 15:00'],['提出先','営業部 山田課長'],['条件','氏名・部署・参加日を表にまとめる。会場名は指示に書かれていないため確認すること。']]),
 3:pDoc('報連相ケース',[['状況','顧客データ100件の入力作業を本日17時までに完了する予定です。'],['現在','15時時点で70件まで完了しています。'],['問題','30件のデータに確認が必要な項目があり、このままでは17時までの完了が難しい状況です。'],['課題','上司へ結論・状況・原因・対応案・相談事項を報告してください。']]),
 4:pTalk('電話応対ケース','【場面】本日（9月15日）10：30、営業部に電話がかかってきました。あなたが電話を受けます。',[['あなた','お電話ありがとうございます。営業部でございます。'],['相手','ABC商事の佐藤と申します。いつもお世話になっております。営業部の田中さんをお願いします。'],['あなた','いつもお世話になっております。申し訳ございません、田中はただいま席を外しております。'],['相手','そうですか。では、伝言をお願いできますか。9月18日の打合せのことなんですが、14時からの予定を、15時からに変更していただきたいのです。'],['あなた','9月18日の打合せを、14時から15時へのご変更ですね。'],['相手','はい、そうです。できれば、田中さんから折り返しお電話をもらえるとありがたいです。'],['あなた','かしこまりました。折り返しのお電話でございますね。念のため、お電話番号をお願いできますか。'],['相手','03-1234-5678です。'],['あなた','03-1234-5678、ABC商事の佐藤様でいらっしゃいますね。田中に申し伝えます。私、（あなたの名前）が承りました。'],['相手','よろしくお願いします。']],'<p><b>課題：</b>会話から、伝言に必要な内容を読み取り、電話伝言票を作成してください。</p>'),
 5:pDoc('メール作成課題',[['相手','XYZ株式会社 営業部 鈴木様'],['内容','9月25日14時の会議を、9月26日14時へ変更したい。場所は第2会議室。'],['課題','件名・宛名・挨拶・要件・結び・署名を含むメール文と会議案内文を作成してください。']]),
 9:tabView([
  ['会議資料（Excelデータ）',pXl('データ',['施策','予算','見込効果','担当候補'],[['SNS広告',120000,'若年層への認知向上','リー'],['チラシ',80000,'地域顧客への周知','グエン'],['Web広告',150000,'検索流入増加','チャン']])],
  ['議事録課題',pDoc('議事録作成課題',[['会議','秋の広報企画会議'],['日時','9月20日　15：15～16：00'],['場所','第3会議室'],['決定事項','SNS広告を中心に実施する。'],['ToDo','リーさんが10月3日までに広告案を作成する。'],['課題','日時・参加者・議題・主な意見・決定事項・ToDoを整理してください。']])]
 ]),
 10:tabView([
  ['売上データ（Excel）',pXl('データ',['商品','4月','5月','6月'],[['商品A',320000,350000,370000],['商品B',400000,345000,275000],['商品C',220000,260000,310000]])],
  ['PowerPointテンプレート',pTpl([['売上報告','提出用資料'],['結論','ここに結論を入力'],['根拠','Excelのグラフを貼り付け'],['考察・改善案','ここに考察または改善案を入力']])]
 ]),
 12:tabView([
  ['当日の進め方',pFlow()],
  ['評価シート（聞き手が記入）',pEval()],
  ['発表の流れ（1分）',pTime()],
  ['質問への答え方',pQA()]
 ]),
 13:tabView([
  ['業務指示書',pDoc('総合演習 業務指示書',[['目的','売上データを分析し、上司向け報告資料一式を作成する。'],['成果物','Excel集計・Word報告書（A4 1ページ）・PowerPoint報告資料（3～5枚）'],['注意','3つの成果物で数値と結論を一致させ、指定ファイル名で保存する。']])],
  ['総合演習データ（Excel）',pXl('データ',['商品','4月','5月','6月','6月目標','3か月合計','6月達成率','判定','4月比'],[['商品A',300000,330000,360000,340000,'','','',''],['商品B',420000,350000,290000,380000,'','','',''],['商品C',210000,250000,300000,280000,'','','',''],['合計','','','','','','','','']])],
  ['Wordテンプレート',wordTplView('営業部 上司',null,'商品',['4月','5月','6月'],['商品A','商品B','商品C'])],
  ['PowerPointテンプレート',slideDeck(['<div style="height:100%;display:flex;flex-direction:column;justify-content:center;text-align:center;"><h4 style="font-size:24px;">総合演習 報告資料</h4><p>4月～6月　商品別の売上</p><p>提出用資料</p></div>'].concat(tplSlides(['結論','売上分析','問題点と改善案'])))+'<p style="font-size:12px;color:#66758a;text-align:center;">※テンプレートのイメージです。実際のファイルは、下のボタンからダウンロードして使います。</p>']
 ]),
 1:pDoc('自己紹介 作成用',[['氏名','<span style="display:inline-block;min-width:14em;border-bottom:1px solid #777;">&nbsp;</span>'],['出身','<span style="display:inline-block;min-width:14em;border-bottom:1px solid #777;">&nbsp;</span>'],['学んでいること','<span style="display:inline-block;min-width:14em;border-bottom:1px solid #777;">&nbsp;</span>'],['得意なこと','<span style="display:inline-block;min-width:14em;border-bottom:1px solid #777;">&nbsp;</span>'],['仕事で頑張りたいこと','<span style="display:inline-block;min-width:14em;border-bottom:1px solid #777;">&nbsp;</span>']]),
 6:pXl('データ',['店舗','4月','5月','6月'],[['東京店',420000,450000,470000],['千葉店',360000,390000,350000],['埼玉店',310000,340000,380000],['神奈川店',400000,410000,430000]]),
 7:pXl('データ',['担当者','実績','目標'],[['リー',9,10],['グエン',15,12],['チャン',8,8],['ラマ',6,10],['キム',13,12],['アリ',7,9]]),
 8:pXl('データ',['商品','4月','5月','6月'],[['商品A',120,135,145],['商品B',160,145,110],['商品C',90,105,130],['商品D',75,82,88]])
};
const practiceIntro={
 2:'業務指示書は画面に表示されています。内容を確認しながら、下の操作手順に沿ってWordで作業します。（ダウンロードは不要です）',
 3:'ケース文は画面に表示されています。内容を確認しながら、下の操作手順に沿ってWordで作業します。（ダウンロードは不要です）',
 4:'電話の会話は画面に表示されています。会話の内容から伝言に必要な事項を読み取りながら、下の操作手順に沿ってWordで作業します。（ダウンロードは不要です）',
 5:'メール作成課題は画面に表示されています。内容を確認しながら、下の操作手順に沿ってWordで作業します。（ダウンロードは不要です）',
 9:'会議資料の表と議事録課題は、下のタブを切り替えて画面で確認できます。内容を確認しながら、下の操作手順に沿ってWordで作業します。（ダウンロードは不要です）',
 1:'自己紹介の作成用ファイルは、画面でも確認できます。作業用のWordファイルは、下のボタンからダウンロードしてください。',
 6:'データは画面でも確認できます。作業用のExcelファイルは、下のボタンからダウンロードしてください。',
 7:'データは画面でも確認できます。作業用のExcelファイルは、下のボタンからダウンロードしてください。',
 8:'データは画面でも確認できます。作業用のExcelファイルは、下のボタンからダウンロードしてください。',
 10:'売上データとPowerPointテンプレートは、下のタブを切り替えて画面で確認できます。作業用のExcelとPowerPointテンプレートは、下のボタンからダウンロードしてください。',
 12:'Extra①で仕上げた資料（ノート欄に発表メモ入り）を使います。当日の進め方・評価シート・発表の流れ・質問への答え方は、下のタブを切り替えて画面で確認できます。全員の前で1人ずつ発表し、聞き手は評価シートに記入します。（ダウンロードは不要です）',
 13:'業務指示書・総合演習データ・Wordテンプレート・PowerPointテンプレートは、下のタブを切り替えて画面で確認できます。作業用のExcel・Word・PowerPointのテンプレートは、下のボタンからダウンロードしてください。'
};
function practiceStep(n){
 if(n===11) return before11Step();
 if(n===14) return exam14Step();
 if(n===15) return mockStep();
 const dl=sampleFiles[n]||[];
 const links='<div class="downloadGrid">'+dl.map(f=>'<a href="'+f[0]+'" download>⬇ '+f[1]+'</a>').join('')+'</div>';
 if(!practiceViews[n]){
  return '<div class="step"><h3>7. 練習用ファイル</h3><p>ファイルをダウンロードして、下の操作手順を見ながら実際に作業します。</p>'+links+'</div>';
 }
 return '<div class="step"><h3>7. 練習用資料</h3><p>'+practiceIntro[n]+'</p>'+practiceWrap(practiceViews[n])+(dl.length?'<p style="margin-top:12px;">ダウンロードするファイル：</p>'+links:'')+'</div>';
}

const baseShowLesson=showLesson;
showLesson=function(n){if(n===14&&!EXAM_OPEN){showHome();return;}baseShowLesson(n); const actions=document.querySelector('.actions'); const wrap=document.createElement('div');
 wrap.innerHTML=`<div class="step"><h3>6. 例題・仕事での考え方</h3><div class="exampleBox">${examples[n]}</div></div>
 ${practiceStep(n)}
 <div class="step"><h3>8. 操作手順（この順番で進める）</h3><ol class="operationSteps">${v3Steps[n].map((v,i)=>`<li><span class="stepNo">${i+1}</span><span>${v}</span></li>`).join('')}</ol><div class="tipBox"><b>困ったとき：</b> 分からない操作は勝手に飛ばさず、まず課題の目的を確認し、必要なら教員へ質問してください。</div>${stepDetail(n)}</div>
 
 <div class="step"><h3>9. 完成イメージ</h3><p>まず自分で作成してから確認しましょう。完成例は答えを丸暗記するためではなく、レイアウトや情報整理を比較するためのものです。</p><button class="toggleBtn" onclick="let e=this.nextElementSibling;e.hidden=!e.hidden">完成例を見る／隠す</button><div class="completeView" hidden>${exampleNotice(n)}${completeView(n)}</div></div>${advBlock(n)}${extraBlock(n)}`;
 actions.parentNode.insertBefore(wrap,actions);
};


/* ===== 第11回「改善前の資料」：6つの資料から1つが割り当てられる ===== */
const before11={
 A:{"theme": "支店別の来店客数", "who": "営業部 木下部長", "unit": "人", "head": ["項目", "10月", "11月", "12月", "増減（10月→12月）"], "rows": [["駅前店", "1,200", "1,180", "1,090", "-9.2%"], ["郊外店", "800", "860", "940", "+17.5%"], ["駅南店", "650", "660", "655", "+0.8%"], ["モール店", "900", "1,050", "1,320", "+46.7%"]], "tot": ["合計", "3,550", "3,750", "4,005", "+12.8%"]},
 B:{"theme": "部署別の残業時間", "who": "総務部 中島部長", "unit": "時間", "head": ["項目", "4月", "5月", "6月", "増減（4月→6月）"], "rows": [["営業部", "420", "435", "470", "+11.9%"], ["開発部", "380", "360", "310", "-18.4%"], ["経理部", "150", "210", "260", "+73.3%"], ["総務部", "90", "85", "80", "-11.1%"]], "tot": ["合計", "1,040", "1,090", "1,120", "+7.7%"]},
 C:{"theme": "製品別の問い合わせ件数", "who": "サポート課 原田課長", "unit": "件", "head": ["項目", "1月", "2月", "3月", "増減（1月→3月）"], "rows": [["製品A", "240", "255", "260", "+8.3%"], ["製品B", "180", "150", "120", "-33.3%"], ["製品C", "90", "140", "215", "+138.9%"], ["製品D", "60", "58", "62", "+3.3%"]], "tot": ["合計", "570", "603", "657", "+15.3%"]},
 D:{"theme": "SNS別のフォロワー増加数", "who": "広報課 川口課長", "unit": "人", "head": ["項目", "7月", "8月", "9月", "増減（7月→9月）"], "rows": [["Instagram", "320", "360", "450", "+40.6%"], ["X", "210", "190", "170", "-19.0%"], ["YouTube", "90", "130", "200", "+122.2%"], ["LINE", "400", "410", "405", "+1.3%"]], "tot": ["合計", "1,020", "1,090", "1,225", "+20.1%"]},
 E:{"theme": "工場ライン別の不良率", "who": "製造部 村上部長", "unit": "%（不良率）", "head": ["項目", "4月", "5月", "6月", "増減（4月→6月）"], "rows": [["第1ライン", "2.4", "2.1", "1.8", "-0.6pt"], ["第2ライン", "1.9", "2.2", "2.8", "+0.9pt"], ["第3ライン", "3.0", "2.9", "3.0", "±0.0pt"], ["第4ライン", "1.5", "1.4", "1.2", "-0.3pt"]], "tot": ["4ライン平均（単純平均）", "2.2", "2.2", "2.2", "±0.0pt"]},
 F:{"theme": "研修別の受講者数", "who": "人事課 小野課長", "unit": "人", "head": ["項目", "10月", "11月", "12月", "増減（10月→12月）"], "rows": [["ビジネスマナー", "60", "58", "55", "-8.3%"], ["Excel基礎", "40", "55", "80", "+100.0%"], ["英会話", "35", "36", "34", "-2.9%"], ["プレゼン", "20", "28", "41", "+105.0%"]], "tot": ["合計", "155", "177", "210", "+35.5%"]}
};
function before11Pick(){
 const ids=Object.keys(before11);
 let id=null;
 try{id=localStorage.getItem('bc_before11');}catch(e){}
 if(!id||!before11[id]){
  id=ids[Math.floor(Math.random()*ids.length)];
  try{localStorage.setItem('bc_before11',id);}catch(e){}
 }
 return id;
}
function before11Table(d){
 const B='border:1px solid #7F7F7F;padding:5px 10px;font-size:13px;';
 return '<div class="mockdoc" style="max-width:none;margin-top:12px;padding:16px;"><div style="font-size:12px;color:#595959;margin-bottom:6px;">集計データ（Excel）　シート名：集計　単位：'+d.unit+'</div><table style="border-collapse:collapse;"><tr>'
  +d.head.map(h=>'<th style="'+B+'background:#1F4E79;color:#fff;text-align:center;">'+h+'</th>').join('')+'</tr>'
  +d.rows.map(r=>'<tr>'+r.map((c,i)=>'<td style="'+B+(i?'text-align:right;':'')+'">'+c+'</td>').join('')+'</tr>').join('')
  +'<tr>'+d.tot.map((c,i)=>'<td style="'+B+'background:#DEEAF6;font-weight:bold;'+(i?'text-align:right;':'')+'">'+c+'</td>').join('')+'</tr></table></div>';
}
function before11Block(){
 const id=before11Pick(), d=before11[id];
 const slides=[1,2,3,4].map(i=>'<div class="deckSlide"'+(i>1?' hidden':'')+'><img src="img/extra1_before_'+id+'_'+i+'.jpg" alt="資料No.'+id+'　'+i+'枚目" style="width:100%;display:block;border:1px solid #aaa;"></div>').join('');
 return '<div style="background:#fff8df;border-left:5px solid #e3b93f;padding:12px 14px;border-radius:6px;margin:10px 0;">'
  +'<b>あなたの資料は「資料No.'+id+'」です。</b>（題材：'+d.theme+'／'+d.who+'からの依頼）<br>'
  +'<span style="font-size:13px;">※あなたに割り当てられた資料です。ほかの人と題材や数字が違っていても、問題ありません。表紙の「資料No.」は消さないでください。</span></div>'
  +'<div class="deck" data-i="0" style="max-width:700px;margin:auto;">'+slides
  +'<div class="deckNav"><button type="button" onclick="moveDeck(this,-1)">◀ 前へ</button><span class="deckCount">1 / 4</span><button type="button" onclick="moveDeck(this,1)">次へ ▶</button></div></div>'
  +before11Table(d)
  +'<div class="downloadGrid" style="margin-top:12px;"><a href="samples/extra1_before_'+id+'.pptx" download>⬇ 改善前の資料（資料No.'+id+'）</a><a href="samples/extra1_data_'+id+'.xlsx" download>⬇ 集計データ（Excel）</a></div>';
}
function before11Step(){
 return '<div class="step"><h3>7. 練習用資料</h3><p>あなたに割り当てられた「改善前の資料」と「集計データ」を、下のボタンからダウンロードして使います。内容は、下の画面でも確認できます。</p>'+before11Block()+'<p style="margin:16px 0 4px;"><b>発表の準備に使う資料</b>（発表メモを書くときに見ます）</p>'+tabView([['発表の流れ（1分）',pTime()],['質問への答え方',pQA()]])+'</div>';
}

/* ===== 第14回 総合実技試験：学籍番号で資料No.（A〜F）が決まる ===== */
function exam14Id(num){
 if(!/^\d{5}$/.test(num)) return null;
 const n=Number(num);
 if(n<25000||n>25099) return null;
 return 'ABCDEF'[(n-25000)%6];
}
function exam14Num(){
 let v='';
 try{v=localStorage.getItem('bc_exam14')||'';}catch(e){}
 return exam14Id(v)?v:'';
}
function exam14Set(){
 const box=document.getElementById('exam14Input');
 const v=box.value.replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xFEE0)).trim();
 if(!exam14Id(v)){
  document.getElementById('exam14Msg').textContent='学籍番号（5けたの数字）を確かめて、もう一度入力してください。';
  return;
 }
 try{localStorage.setItem('bc_exam14',v);}catch(e){}
 showLesson(14);
 const t=document.getElementById('exam14Box'); if(t) window.scrollTo(0,t.getBoundingClientRect().top+window.scrollY-120);
}
function exam14Reset(){
 try{localStorage.removeItem('bc_exam14');}catch(e){}
 showLesson(14);
 const t=document.getElementById('exam14Box'); if(t) window.scrollTo(0,t.getBoundingClientRect().top+window.scrollY-120);
}
function exam14Doc(id){ return examDoc(exam14[id],'総合実技試験　業務指示書（資料No.'+id+'）','25000_山田太郎_試験集計.xlsx'); }
function examDoc(d,title,ex){
 const ol=a=>'<ol style="margin:4px 0 8px 20px;padding:0;">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
 return '<div class="mockdoc" style="max-width:none;"><h4>'+title+'</h4>'
  +d.info.map(r=>'<p><b>'+r[0]+'：</b>'+r[1]+'</p>').join('')
  +'<p><b>■ Excel（集計・分析・グラフ）</b></p>'+ol(d.excel)
  +'<p><b>■ Word（報告書）</b></p>'+ol(d.word)
  +'<p><b>■ PowerPoint（提出用の報告資料）</b></p>'+ol(d.ppt)
  +'<p><b>■ 時間の目安</b></p>'+ol(d.time)
  +'<p><b>■ ここまでできれば合格ライン</b></p>'+ol(d.minimum)
  +'<p><b>■ '+(d.submitTitle||'提出物（3つ）とファイル名')+'</b></p>'+ol(d.submit)+'<p style="font-size:13px;color:#595959;margin-left:20px;">例：'+ex+'</p>'
  +'<p><b>■ 最終確認</b></p>'+ol(d.final)+(d.adv?'<p><b>■ 発展課題（全部終わった人だけ）</b></p>'+ol(d.adv):'')+'</div>';
}
function exam14Xl(id){ return examXl(exam14[id],id); }
function examXl(d,id){
 const B='border:1px solid #7F7F7F;padding:4px 10px;font-size:13px;';
 return '<div class="mockdoc" style="max-width:none;"><div style="font-size:12px;color:#595959;margin-bottom:6px;">Excelデータ（シート名：データ）</div>'
  +'<table style="border-collapse:collapse;margin-bottom:6px;">'
  +'<tr><th style="'+B+'background:#D9E1F2;">資料No.</th><td style="'+B+'color:#C00000;font-weight:bold;text-align:center;">'+id+'</td><td style="padding-left:10px;font-size:13px;">題材：'+d.period+'の'+d.theme+'（単位：'+d.unit+'）</td></tr>'
  +'<tr><th style="'+B+'background:#D9E1F2;">学籍番号</th><td style="'+B+'background:#FFFF00;min-width:7em;"></td><td style="padding-left:10px;font-size:12px;color:#595959;">← 黄色のセルに、自分の学籍番号と氏名を入力します</td></tr>'
  +'<tr><th style="'+B+'background:#D9E1F2;">氏名</th><td style="'+B+'background:#FFFF00;"></td><td></td></tr></table>'
  +pXl('データ',d.heads||[d.item].concat(d.months,[d.months[2]+'目標','3か月合計',d.months[2]+'達成率','判定',d.months[0]+'比']),d.rows.map(r=>r.concat(['','','',''])).concat([['合計'].concat(Array((d.heads?d.heads.length:9)-1).fill(''))])).replace('<div class="mockdoc" style="max-width:none;"><div style="font-size:12px;color:#595959;margin-bottom:6px;">Excelデータ（シート名：データ）</div>','');
}
function exam14Tpl(id){ return examTpl(exam14[id],id,'総合実技試験 報告資料'); }
function examTpl(d,id,cover){
 const tag='<div style="flex:1;"></div><div style="text-align:right;font-size:11px;color:#595959;">資料No.'+id+'</div>';
 return slideDeck([
  '<div style="height:100%;display:flex;flex-direction:column;justify-content:center;text-align:center;"><h4 style="font-size:24px;">'+cover+'</h4><p>資料No.'+id+'　'+d.period+'　'+d.theme+'</p><p>学籍番号：（ここに入力）　氏名：（ここに入力）</p></div>'
 ].concat(tplSlides(['結論',d.chart||'分析結果','問題点と改善案'],tag)))
 +'<p style="font-size:12px;color:#66758a;text-align:center;">※テンプレートのイメージです。実際のファイルは、下のボタンからダウンロードして使います。</p>';
}
function tplSlides(titles,tag){
 const PPT_GUIDE=['【書くこと】未達の項目とその達成率、全体の達成率を書く（この灰色の文字は消してから書く）','【書くこと】Excelで作ったグラフを貼り、グラフから読み取れることを1～2行書く','【書くこと】問題点を1つ以上、改善案を1つ以上書く'];
 return titles.map((t,i)=>'<div style="height:100%;display:flex;flex-direction:column;"><h4>'+t+'</h4><p style="color:#808080;font-size:13px;">・'+PPT_GUIDE[i]+'</p>'+(tag||'')+'</div>');
}
function wordTplView(who,no,item,months,names){
 const f=t=>'<span style="color:#808080;border-bottom:1px dotted #808080;">'+t+'</span>';
 const h=t=>'<div style="font-weight:bold;color:#1F4E79;margin:12px 0 4px;">■ '+t+'</div>';
 const B='border:1px solid #7F7F7F;padding:3px 8px;font-size:12px;';
 const tbl='<table style="border-collapse:collapse;width:100%;"><tr>'+[item,months[2]+'実績',months[2]+'目標','達成率',months[0]+'比','判定'].map(x=>'<th style="'+B+'background:#1F4E79;color:#fff;">'+x+'</th>').join('')+'</tr>'
  +names.concat(['合計']).map(n=>'<tr><td style="'+B+'">'+n+'</td>'+('<td style="'+B+'"></td>').repeat(5)+'</tr>').join('')+'</table>';
 return '<div class="mockdoc"><div style="text-align:right;font-size:13px;line-height:1.8;">日付：'+f('（ここに入力：例 12月10日）')+'<br>宛先：'+who+'<br>報告者：'+(no?'資料No.'+no+'　':'')+'学籍番号 '+f('（ここに入力）')+'　氏名 '+f('（ここに入力）')+'</div>'
  +'<div style="text-align:center;font-size:20px;font-weight:bold;margin:12px 0;">'+f('（ここにタイトルを入力）')+'</div>'
  +h('結論')+f('（未達の項目と数字を入れて、1～2文で書く）')+h('根拠となる数値')+tbl
  +h('問題点')+'・'+f('（1つ以上、数字を入れて書く）')+h('改善案')+'・'+f('（1つ以上書く）')+'</div>'
  +'<p style="font-size:12px;color:#66758a;text-align:center;">※テンプレートのイメージです。灰色の文字をクリックして入力します。表の空いているセルには、Excelで求めた数字を入れます。実際のファイルは、下のボタンからダウンロードして使います。</p>';
}
function exam14Step(){
 const num=exam14Num();
 let html='<div class="step" id="exam14Box"><h3>7. 練習用資料（試験の資料）</h3>';
 if(!num){
  return html+'<p>試験の問題は、学籍番号ごとに決まっています。自分の学籍番号を入力して、「問題を表示する」を押してください。</p>'
   +'<div style="background:#fff8df;border-left:5px solid #e3b93f;padding:12px 14px;border-radius:6px;margin:10px 0;">'
   +'<label><b>学籍番号：</b><input id="exam14Input" type="text" inputmode="numeric" maxlength="5" placeholder="例：25000" style="font-size:16px;padding:4px 8px;width:8em;margin:0 8px;" onkeydown="if(event.key===\'Enter\')exam14Set()"></label>'
   +'<button type="button" class="toggleBtn" onclick="exam14Set()">問題を表示する</button>'
   +'<div id="exam14Msg" style="color:#C00000;font-size:13px;margin-top:6px;"></div>'
   +'<div style="font-size:13px;margin-top:6px;">※必ず自分の学籍番号を入力してください。ほかの番号の問題で作った成果物は、採点できません。</div></div></div>';
 }
 const id=exam14Id(num), d=exam14[id];
 return html+'<div style="background:#fff8df;border-left:5px solid #e3b93f;padding:12px 14px;border-radius:6px;margin:10px 0;">'
  +'<b>学籍番号 '+num+' のあなたの問題は「資料No.'+id+'」です。</b>（題材：'+d.period+'の'+d.theme+'／'+d.who+'からの依頼）<br>'
  +'<span style="font-size:13px;">※ほかの人と題材や数字が違っていても、問題ありません。3つのファイルすべてに「資料No.」「学籍番号」「氏名」を入れてください。</span><br>'
  +'<button type="button" style="margin-top:6px;font-size:12px;background:none;border:none;color:#2E75B6;text-decoration:underline;cursor:pointer;padding:0;" onclick="exam14Reset()">学籍番号を入力し直す</button></div>'
  +'<p>試験指示書・試験データ・Wordテンプレート・PowerPointテンプレートは、下のタブを切り替えて画面で確認できます。作業用のファイルは、下のボタンからダウンロードしてください。</p>'
  +practiceWrap(tabView([['試験指示書',exam14Doc(id)],['試験データ（Excel）',exam14Xl(id)],['Wordテンプレート',wordTplView(d.who,id,d.item,d.months,d.rows.map(r=>r[0]))],['PowerPointテンプレート',exam14Tpl(id)]]))
  +'<p style="margin-top:12px;">ダウンロードするファイル：</p><div class="downloadGrid">'
  +'<a href="exam/13_exam_instruction_'+id+'.docx" download>⬇ 試験指示書（資料No.'+id+'）</a>'
  +'<a href="exam/13_exam_data_'+id+'.xlsx" download>⬇ 試験データ（Excel）</a>'
  +'<a href="exam/13_exam_report_'+id+'.docx" download>⬇ Wordテンプレート</a>'
  +'<a href="exam/13_exam_template_'+id+'.pptx" download>⬇ PowerPointテンプレート</a></div></div>';
}

/* ===== 総合演習②：試験と同じ形の練習（1種類） ===== */
const mock15={"no": "練習", "title": "総合演習②　業務指示書（本番と同じ形の練習）", "cover": "総合演習② 報告資料", "theme": "地区別の売上", "period": "2月～4月", "who": "営業部 中村課長", "item": "地区", "unit": "円", "months": ["2月", "3月", "4月"], "rows": [["北地区", 450000, 470000, 500000, 480000], ["東地区", 520000, 505000, 480000, 530000], ["西地区", 380000, 400000, 425000, 410000], ["南地区", 610000, 600000, 625000, 620000]], "files": {"instr": "12_mock_instruction.docx", "data": "12_mock_data.xlsx", "report": "12_mock_report.docx", "tpl": "12_mock_template.pptx"}, "info": [["依頼者", "営業部 中村課長"], ["依頼内容", "2月～4月の地区別の売上を分析し、提出用の報告書類一式（Excel・Word・PowerPoint）を作成してください。発表は行いません。資料だけで内容が伝わるように作ります。"], ["使うファイル", "12_mock_data.xlsx（データ）、12_mock_report.docx（Wordテンプレート）、12_mock_template.pptx（PowerPointテンプレート）"]], "excel": ["黄色のセルに、自分の学籍番号と氏名を入力する", "表の見出し（3か月合計・4月達成率・判定・2月比）と「合計」の行は、用意してある。空いているセルに関数を入れる", "3か月合計と「合計」の行は、SUM関数で求める", "4月達成率＝4月の実績÷4月目標（％・小数第1位の表示は設定済み）", "判定は、IF関数で、達成率が100%以上なら「達成」、それ以外は「未達」と表示する（合計の行も）", "2月比＝（4月の実績－2月の実績）÷2月の実績（％の表示は設定済み）", "グラフを2つ作る：①月別の推移（折れ線）　②4月の実績と目標の比較（集合縦棒）"], "word": ["配布されたWordテンプレート（12_mock_report.docx）を使う。右上の日付・学籍番号・氏名と、タイトルの欄に入力する（資料No.と宛先は記入済み）", "「結論」には、未達の項目と数字を入れて、1～2文で書く", "「根拠となる数値」の表の空いているセルに、Excelで求めた数字を入れる", "「問題点」「改善案」を、それぞれ1つ以上、箇条書きで書く", "A4・1ページにまとめる"], "ppt": ["配布されたテンプレート（4枚）を使う：表紙・結論・分析結果・問題点と改善案", "表紙の「学籍番号」「氏名」を、自分のものに書き換える（「資料No.」は消さない）", "各スライドの灰色の【書くこと】を読み、その文字を消して内容を書く", "「分析結果」には、Excelで作ったグラフを1つ以上貼る", "2枚目以降の右下にある「資料No.」は、消さない"], "time": ["Excel：20分", "Word：15分", "PowerPoint：15分", "見直し・保存・提出：10分（合計60分）"], "minimum": ["3つのファイルすべてに、資料No.・学籍番号・氏名が入っている", "Excelの空いているセルに、関数がすべて入っている", "Wordの「結論」に、未達の項目と達成率が書いてある", "PowerPointの「結論」スライドに、未達の項目と達成率が書いてある", "指定のファイル名で、3つとも提出している"], "submit": ["学籍番号_氏名_総合演習2集計.xlsx", "学籍番号_氏名_総合演習2報告書.docx", "学籍番号_氏名_総合演習2報告資料.pptx"], "final": ["3つのファイルで、数値・名称・結論が一致している", "3つのファイルすべてに、資料No.・学籍番号・氏名が入っている", "ファイル名・保存形式・提出物の数（3つ）を確認する", "不明点は、勝手に判断せず、教員に質問する"], "adv": ["Excel：表の右に「目標との差」（実績－目標）の列を数式で追加し、条件付き書式で「未達」の行に色を付ける（第7回の復習）", "Word：改善案に「いつまでに・何を・どれだけ」を入れ、数字の目標がある書き方に直す（例：「5月末までに、訪問件数を月20件から30件に増やす」）", "PowerPoint：見せ方の目安（タイトル24pt以上・本文14pt以上・色は3色以内・強調は1枚1か所）で、4枚を見直す"]};
function mockStep(){
 const d=mock15, f=d.files;
 return '<div class="step"><h3>7. 練習用資料</h3>'
  +'<div style="background:#fff8df;border-left:5px solid #e3b93f;padding:12px 14px;border-radius:6px;margin:10px 0;"><b>試験と同じ形の練習です。</b>時間を計って、60分を目安に進めます。資料No.の欄には「練習」と入っています。試験では、ここに自分の資料No.が入ります（消さないでください）。</div>'
  +'<p>業務指示書・データ・Wordテンプレート・PowerPointテンプレートは、下のタブを切り替えて画面で確認できます。作業用のファイルは、下のボタンからダウンロードしてください。</p>'
  +practiceWrap(tabView([['業務指示書',examDoc(d,d.title,'25000_山田太郎_総合演習2集計.xlsx')],['データ（Excel）',examXl(d,d.no)],['Wordテンプレート',wordTplView(d.who,d.no,d.item,d.months,d.rows.map(r=>r[0]))],['PowerPointテンプレート',examTpl(d,d.no,d.cover)]]))
  +'<p style="margin-top:12px;">ダウンロードするファイル：</p><div class="downloadGrid">'
  +'<a href="samples/'+f.instr+'" download>⬇ 業務指示書</a>'
  +'<a href="samples/'+f.data+'" download>⬇ データ（Excel）</a>'
  +'<a href="samples/'+f.report+'" download>⬇ Wordテンプレート</a>'
  +'<a href="samples/'+f.tpl+'" download>⬇ PowerPointテンプレート</a></div></div>';
}
/* ===== 発展課題（早く終わった人だけ）：総合演習①② ===== */
const advTasks={
 13:['Excel：表の右に「目標との差」（6月の実績－6月目標）の列を数式で追加し、条件付き書式で「未達」の行に色を付ける（第7回の復習）','Word：改善案に「いつまでに・何を・どれだけ」を入れ、数字の目標がある書き方に直す（例：「7月末までに、商品Bの店頭での紹介を週1回から週3回に増やす」）','PowerPoint：「PowerPointの見せ方の目安」（タイトル24pt以上・本文14pt以上・色は3色以内・強調は1枚1か所）で、4枚を見直す'],
 15:mock15.adv
};
function advBlock(n){
 const a=advTasks[n]; if(!a) return '';
 return '<div class="step"><h3>10. 発展課題（全部終わった人だけ）</h3><p>提出前チェックまで終わり、時間が余った人だけが取り組みます。同じデータとファイルを使って、仕上げの練習をします。</p><ol>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ol></div>';
}

/* ===== 総合演習①②の追加練習（ケース2）：期間が3か月ではないデータ ===== */
const case2={"c1": {"no": null, "theme": "カテゴリ別の売上", "period": "7月～12月", "who": "販売部 上司", "item": "カテゴリ", "unit": "円", "periods": ["7月", "8月", "9月", "10月", "11月", "12月"], "heads": ["カテゴリ", "7月", "8月", "9月", "10月", "11月", "12月", "12月目標", "6か月合計", "12月達成率", "判定", "7月比"], "rows": [["飲料", 400000, 420000, 450000, 470000, 460000, 480000, 460000], ["菓子", 390000, 380000, 370000, 350000, 340000, 310000, 360000], ["日用品", 250000, 255000, 265000, 270000, 280000, 305000, 300000]], "files": {"data": "11_integrated_data_2.xlsx", "report": "11_integrated_report_2.docx", "tpl": "11_integrated_template_2.pptx"}, "submit": ["カテゴリ別売上集計.xlsx", "カテゴリ別売上報告書.docx", "カテゴリ別売上報告資料.pptx"], "cover": "総合演習 報告資料", "chart": "売上分析"}, "c2": {"no": "練習2", "theme": "工場別の生産台数", "period": "第1四半期～第4四半期", "who": "製造部 石井課長", "item": "工場", "unit": "台", "periods": ["第1四半期", "第2四半期", "第3四半期", "第4四半期"], "heads": ["工場", "第1四半期", "第2四半期", "第3四半期", "第4四半期", "第4四半期目標", "年間合計", "第4四半期達成率", "判定", "第1四半期比"], "rows": [["第1工場", 3600, 3750, 3800, 3930, 3900], ["第2工場", 2940, 3030, 3100, 3180, 3120], ["第3工場", 3450, 3300, 3150, 3060, 3450], ["第4工場", 2580, 2700, 2760, 2850, 2760]], "files": {"instr": "12_mock_instruction_2.docx", "data": "12_mock_data_2.xlsx", "report": "12_mock_report_2.docx", "tpl": "12_mock_template_2.pptx"}, "submit": ["学籍番号_氏名_生産集計.xlsx", "学籍番号_氏名_生産報告書.docx", "学籍番号_氏名_生産報告資料.pptx"], "cover": "総合演習② 報告資料（追加練習）", "chart": "分析結果", "title": "総合演習②　追加練習（ケース2）　業務指示書", "info": [["依頼者", "製造部 石井課長"], ["依頼内容", "第1四半期～第4四半期の工場別の生産台数を分析し、報告書類一式（Excel・Word・PowerPoint）を作成してください。今回は、月ではなく四半期（3か月ごと）でまとめたデータです。"], ["使うファイル", "12_mock_data_2.xlsx（データ）、12_mock_report_2.docx（Wordテンプレート）、12_mock_template_2.pptx（PowerPointテンプレート）"]], "excel": ["黄色のセルに、自分の学籍番号と氏名を入力する", "表の見出し（年間合計・第4四半期達成率・判定・第1四半期比）と「合計」の行は、用意してある。空いているセルに関数を入れる", "年間合計と「合計」の行は、SUM関数で求める", "第4四半期達成率＝第4四半期の実績÷第4四半期目標（％・小数第1位）", "判定は、IF関数で、達成率が100%以上なら「達成」、それ以外は「未達」と表示する（合計の行も）", "第1四半期比＝（第4四半期の実績－第1四半期の実績）÷第1四半期の実績（％）", "グラフを2つ作る：①四半期ごとの推移（折れ線）　②第4四半期の実績と目標の比較（集合縦棒）"], "word": ["配布されたWordテンプレート（12_mock_report_2.docx）を使う。右上の日付・学籍番号・氏名と、タイトルの欄に入力する", "「結論」には、未達の項目と数字を入れて、1～2文で書く", "「根拠となる数値」の表の空いているセルに、Excelで求めた数字を入れる", "「問題点」「改善案」を、それぞれ1つ以上、箇条書きで書く", "A4・1ページにまとめる"], "ppt": ["配布されたテンプレート（4枚）を使う：表紙・結論・分析結果・問題点と改善案", "表紙の「学籍番号」「氏名」を、自分のものに書き換える（「資料No.」は消さない）", "各スライドの灰色の【書くこと】を読み、その文字を消して内容を書く", "「分析結果」には、Excelで作ったグラフを1つ以上貼る"], "time": ["Excel：20分", "Word：15分", "PowerPoint：15分", "見直し：10分（合計60分）"], "minimum": ["3つのファイルすべてに、資料No.・学籍番号・氏名が入っている", "Excelの空いているセルに、関数がすべて入っている", "Wordと PowerPointの「結論」に、未達の項目と達成率が書いてある"], "final": ["3つのファイルで、数値・名称・結論が一致している", "ファイル名・保存形式を確認する"], "submitTitle": "保存するファイル（3つ）とファイル名"}};
function case2Files(c){return [['samples/'+c.files.data,'追加練習用Excel'],['samples/'+c.files.report,'Wordテンプレート'],['samples/'+c.files.tpl,'PowerPointテンプレート']].concat(c.files.instr?[['samples/'+c.files.instr,'業務指示書']]:[]);}
function case2Tpl(c,tag){
 return slideDeck(['<div style="height:100%;display:flex;flex-direction:column;justify-content:center;text-align:center;"><h4 style="font-size:24px;">'+c.cover+'</h4><p>'+(c.no?'資料No.'+c.no+'　':'')+c.period+'　'+c.theme+'</p><p>'+(c.no?'学籍番号：（ここに入力）　氏名：（ここに入力）':'提出用資料')+'</p></div>'].concat(tplSlides(['結論',c.chart,'問題点と改善案'],tag)))+'<p style="font-size:12px;color:#66758a;text-align:center;">※テンプレートのイメージです。実際のファイルは、下のボタンからダウンロードして使います。</p>';
}
function case2Html(c){
 const p=c.periods, first=p[0], last=p[p.length-1], names=c.rows.map(r=>r[0]);
 const xl=c.no?examXl(c,c.no):pXl('データ',c.heads,c.rows.map(r=>r.concat(['','','',''])).concat([['合計'].concat(Array(c.heads.length-1).fill(''))]));
 const doc=c.title?examDoc(c,c.title,'25000_山田太郎_'+c.submit[0]):pDoc('追加練習　業務指示書',[['依頼者',c.who],['依頼内容',c.period+'の'+c.theme+'を分析し、報告書類一式（Excel・Word・PowerPoint）を作成してください。今回は、6か月分のデータです。'],['Excel',c.tot+'・'+last+'達成率・判定・'+first+'比を関数で求め、グラフを2つ（'+c.item+'別の推移の折れ線、'+last+'の実績と目標の集合縦棒）作る'],['Word','テンプレートを使い、日付・学籍番号・氏名・タイトルを入力して、結論・根拠の表・問題点・改善案（各1つ以上）を書く（A4 1ページ）'],['PowerPoint','テンプレート（4枚）を使い、灰色の【書くこと】に沿って書く'],['ファイル名',c.submit.map(x=>'学籍番号_氏名_'+x).join('<br>')]]);
 return tabView([['業務指示書',doc],['データ（Excel）',xl],['Wordテンプレート',wordTplView(c.who,c.no,c.item,[first,'',last],names)],['PowerPointテンプレート',case2Tpl(c,c.no?'<div style="flex:1;"></div><div style="text-align:right;font-size:11px;color:#595959;">資料No.'+c.no+'</div>':'')]]);
}
case2.c1.tot='6か月合計';
extraPractice[13]={title:'追加練習（ケース2）',intro:'時間が余った人だけが取り組む、追加の練習問題です。今回は、6か月分のデータです。基本の課題と同じ手順で、Excel・Word・PowerPointの3つを作成してください。',files:case2Files(case2.c1),html:case2Html(case2.c1)};
extraPractice[15]={title:'追加練習（ケース2）',intro:'時間が余った人だけが取り組む、追加の練習問題です。今回は、月ではなく四半期（3か月ごと）でまとめたデータです。試験と同じ形で、Excel・Word・PowerPointの3つを作成してください。',files:case2Files(case2.c2),html:case2Html(case2.c2)};

/* 完成例のコピー防止（全回共通） */
['copy','cut','contextmenu','selectstart','dragstart'].forEach(function(t){
 document.addEventListener(t,function(e){
  var el=e.target&&e.target.nodeType===1?e.target:(e.target&&e.target.parentElement);
  if(el&&el.closest&&el.closest('.completeView')) e.preventDefault();
 });
});
