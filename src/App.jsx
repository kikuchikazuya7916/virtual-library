// コミットなう
// npm run dev
import { useState } from "react";
import { Reorder } from "framer-motion";
import "./styles.css";

const books = {
  literature: {
    japanese: [
      {
        id: 1,
        title: "吾輩は猫である",
        author: "夏目漱石",
        description: "猫の視点から人間社会を描いた文学作品",
        color: "#5b2630",
        image: "/images/covers/wagahai.png",
        pages: ["aaaaa", "bbbbb", "ccccc", "ddddd", "eeeee", "fffff"],
      },
      {
        id: 2,
        title: "走れメロス",
        author: "太宰治",
        description: "友情と信頼をテーマにした短編小説",
        color: "#244536",
        image: "/images/covers/merosu.png",
        pages: ["1", "2", "3", "4", "5", "6", "7"],
      },
      {
        id: 3,
        title: "桃太郎",
        author: "作者不詳",
        description: "桃から生まれた桃太郎の昔話",
        color: "#293b5a",
        pages: [
          "むかしむかし、あるところにおじいさんとおばあさんがいました。",
          "ある日、おばあさんが川で大きな桃を見つけました。\\n\\n桃を持ち帰ると、中から元気な男の子が現れました。",
          "男の子は桃太郎と名付けられました。\\n\\nやがて、鬼退治に出かけることになりました。",
          "桃太郎は仲間たちと力を合わせて、鬼退治に向かいました。",
        ],
      },
      {
        id: 4,
        title: "こころ",
        author: "夏目漱石",
        description:
          "先生と私の関係を通して、人間の孤独や心の葛藤を描いた小説。",
        color: "#493b32",
        pages: [
          "私はその人を常に先生と呼んでいた。",
          "先生と出会ったのは、鎌倉の海岸だった。",
          "先生はどこか不思議な雰囲気を持った人だった。",
          "私は先生のことをもっと知りたいと思うようになった。",
        ],
      },
    ],
    foreign: [
      {
        id: 1,
        title: "星の王子さま",
        author: "サン＝テグジュペリ",
        description: "大切なものや人とのつながりについて考えさせてくれる物語。",
        color: "#365477",
        image: "hosinoouzisama.png",
        pages: [
          "ある日、ひとりの飛行士が砂漠に不時着しました。",
          "そこに現れたのは、小さな星からやってきた不思議な少年でした。",
          "少年は自分の星や、そこで出会った大切な存在について語り始めました。",
          "飛行士は少年との会話を通して、大切なことに気づいていきます。",
        ],
      },
      {
        id: 2,
        title: "不思議の国のアリス",
        author: "ルイス・キャロル",
        description: "不思議な世界に迷い込んだ少女の冒険物語。",
        color: "#65436f",
        pages: [
          "アリスはある日、白いウサギを見かけました。",
          "ウサギを追いかけているうちに、不思議な穴へ落ちてしまいました。",
          "そこには、見たこともない奇妙な生き物たちが暮らしていました。",
          "アリスの不思議な冒険が始まります。",
        ],
      },
    ],
    poetry: [
      {
        id: 1,
        title: "詩の世界",
        author: "サンプル著者",
        description: "言葉の響きや情景を楽しむ詩の入門書。",
        color: "#68466f",
        pages: [
          "静かな夜、窓の外には月が浮かんでいた。",
          "風が木々を揺らし、遠くから虫の声が聞こえる。",
          "何気ない景色の中にも、たくさんの物語が隠れている。",
          "言葉にすることで、いつもの風景が少し違って見える。",
        ],
      },
      {
        id: 2,
        title: "短編集の小箱",
        author: "サンプル著者",
        description: "短い物語を集めた読みやすい短編集。",
        color: "#80513f",
        pages: [
          "小さな町の片隅に、古い時計屋がありました。",
          "店主は毎日、止まった時計を修理していました。",
          "ある日、不思議な懐中時計が店に持ち込まれました。",
          "その時計には、誰も知らない秘密が隠されていました。",
        ],
      },
    ],
  },
  history: {
    japanese: [
      {
        id: 1,
        title: "日本の歴史",
        author: "サンプル著者",
        description: "日本の歴史を学ぶための入門書。",
        color: "#49345f",
        pages: [
          "日本の歴史を学んでみよう。",
          "古代から現代まで、さまざまな出来事があった。",
          "歴史を知ることは、現在を理解する手がかりになる。",
          "過去の出来事から、多くのことを学ぶことができる。",
        ],
      },
    ],
    world: [
      {
        id: 1,
        title: "世界の文明",
        author: "サンプル著者",
        description: "世界各地で発展した古代文明について学ぶ本。",
        color: "#80613b",
        pages: [
          "人類は長い時間をかけて、さまざまな文明を築いてきた。",
          "古代エジプトでは、ナイル川の周辺で豊かな文化が発展した。",
          "メソポタミアでは、文字や都市が生まれた。",
          "古代文明の遺産は、現在の社会にも影響を与えている。",
        ],
      },
      {
        id: 2,
        title: "世界の歴史",
        author: "サンプル著者",
        description: "世界の歴史の流れを大まかに学ぶ入門書。",
        color: "#594a35",
        pages: [
          "世界では、地域ごとに異なる歴史が築かれてきた。",
          "交易によって、人や物、文化が遠くの地域へ伝わった。",
          "時代とともに、社会の仕組みや暮らしも変化してきた。",
          "歴史を比べることで、世界のつながりが見えてくる。",
        ],
      },
    ],
    materials: [
      {
        id: 1,
        title: "古代の記録",
        author: "サンプル著者",
        description: "古代の人々が残した記録や資料について学ぶ本。",
        color: "#76523c",
        pages: [
          "昔の人々は、出来事をさまざまな方法で記録していた。",
          "石や粘土、木簡などに文字が刻まれた。",
          "記録は、当時の生活や社会を知る手がかりになる。",
          "資料を読み比べることで、新しい発見につながる。",
        ],
      },
      {
        id: 2,
        title: "歴史を読み解く",
        author: "サンプル著者",
        description: "歴史資料から過去の出来事を考える入門書。",
        color: "#493d32",
        pages: [
          "歴史を調べるときには、さまざまな資料を使う。",
          "絵や写真、手紙なども大切な歴史資料になる。",
          "資料が作られた時代や目的を考えることが重要だ。",
          "複数の資料を比べることで、過去の姿に近づける。",
        ],
      },
    ],
  },
  science: {
    astronomy: [
      {
        id: 1,
        title: "宇宙のふしぎ",
        author: "サンプル著者",
        description: "宇宙や天文学について学ぶ入門書。",
        color: "#244536",
        pages: [
          "夜空を見上げると、たくさんの星が見える。",
          "地球は太陽の周りを回っている。",
          "宇宙には、まだ解明されていない謎がたくさんある。",
          "科学は、その謎を少しずつ解き明かしていく。",
        ],
      },
    ],
    nature: [
      {
        id: 1,
        title: "地球と生命",
        author: "サンプル著者",
        description: "地球の環境と、そこに生きる生命について学ぶ本。",
        color: "#35634b",
        pages: [
          "地球には、海や森、砂漠など多様な環境がある。",
          "生き物は、それぞれの環境に適応して暮らしている。",
          "植物や動物は、互いに関わりながら生態系を作っている。",
          "地球の環境を守ることは、生命を守ることにつながる。",
        ],
      },
      {
        id: 2,
        title: "自然のしくみ",
        author: "サンプル著者",
        description: "身近な自然現象のしくみを学ぶ入門書。",
        color: "#54704a",
        pages: [
          "空には雲が浮かび、雨が降ることがある。",
          "水は蒸発し、雲になり、やがて雨や雪となって地上に戻る。",
          "この水の循環は、地球の環境を支えている。",
          "自然の中では、さまざまな現象がつながっている。",
        ],
      },
    ],
    technology: [
      {
        id: 1,
        title: "テクノロジー入門",
        author: "サンプル著者",
        description: "コンピューターや通信技術の基本を学ぶ本。",
        color: "#365477",
        pages: [
          "コンピューターは、情報を処理するための機械である。",
          "プログラムによって、さまざまな動作を実行できる。",
          "インターネットによって、世界中の情報を共有できる。",
          "技術は、私たちの暮らしを少しずつ変えている。",
        ],
      },
      {
        id: 2,
        title: "未来の技術",
        author: "サンプル著者",
        description: "AIやロボットなど、これからの技術について考える本。",
        color: "#46516f",
        pages: [
          "科学技術は、さまざまな分野で進歩している。",
          "AIは、大量の情報からパターンを学習できる。",
          "ロボットは、人間の作業を支援する場面で活用されている。",
          "未来の技術が社会をどう変えるか、考えてみよう。",
        ],
      },
    ],
  },
};

const shelfCategories = {
  literature: {
    japanese: "日本文学",
    foreign: "海外文学",
    poetry: "詩・短編集",
  },
  history: {
    japanese: "日本史",
    world: "世界史",
    materials: "歴史資料",
  },
  science: {
    astronomy: "天文学",
    nature: "自然科学",
    technology: "科学技術",
  },
};

function App() {
  // 現在表示している画面を管理
  const [currentArea, setCurrentArea] = useState("title");
  const [selectedBook, setSelectedBook] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [currentShelf, setCurrentShelf] = useState(null);
  const [bookOrders, setBookOrders] = useState({});

  const currentBooks = currentShelf
    ? books[currentArea]?.[currentShelf] || []
    : [];
  const shelfKey = `${currentArea}-${currentShelf}`;
  const displayBooks = bookOrders[shelfKey] || currentBooks;

  const shelfNames = {
    literature: "文学書架",
    history: "歴史書架",
    science: "科学書架",
  };

  // 画面を切り替える関数
  const goTo = (area) => {
    setCurrentArea(area);
  };

  return (
    <main className="scene" key={currentArea}>
      {/* タイトル画面 */}
      {currentArea === "title" && (
        <section className="screen title-screen">
          <p className="subtitle">A WORLD OF BOOKS</p>
          <h1>VIRTUAL LIBRARY</h1>
          <p>仮想図書館</p>

          <button onClick={() => goTo("entrance")}>図書館に入る</button>
        </section>
      )}

      {/* エントランス */}
      {currentArea === "entrance" && (
        <section className="screen entrance-screen">
          <p className="subtitle">ENTRANCE</p>
          <h1>図書館の入り口</h1>
          <p>図書館へようこそ</p>

          <button onClick={() => goTo("mainHall")}>メインホールへ進む</button>

          <button className="sub-button" onClick={() => goTo("title")}>
            タイトルへ戻る
          </button>
        </section>
      )}

      {/* メインホール */}
      {currentArea === "mainHall" && (
        <section className="screen main-hall-screen">
          <p className="subtitle">MAIN HALL</p>
          <h1>メインホール</h1>
          <p>巨大な図書館の中心へようこそ</p>

          <div className="main-hall-signs">
            <button
              className="wood-sign literature-sign"
              onClick={() => goTo("literature")}
            >
              文学書架
            </button>

            <button
              className="wood-sign history-sign"
              onClick={() => goTo("history")}
            >
              歴史書架
            </button>

            <button
              className="wood-sign science-sign"
              onClick={() => goTo("science")}
            >
              科学書架
            </button>
          </div>

          <button className="sub-button" onClick={() => goTo("entrance")}>
            エントランスに戻る
          </button>
        </section>
      )}

      {/* 書架 */}
      {["literature", "history", "science"].includes(currentArea) && (
        <section className={`screen bookshelf-screen ${currentArea}-screen`}>
          <p className="subtitle">BOOKSHELF</p>
          <h1>{shelfNames[currentArea]}</h1>

          {!currentShelf ? (
            <>
              <p>本棚を選んでください</p>

              <div className="main-hall-signs">
                {Object.entries(shelfCategories[currentArea]).map(
                  ([category, name]) => (
                    <button
                      key={category}
                      className={`wood-sign shelf-sign ${category}-sign`}
                      onClick={() => setCurrentShelf(category)}
                    >
                      {name}
                    </button>
                  )
                )}
              </div>
            </>
          ) : (
            <>
              <h2>{shelfCategories[currentArea][currentShelf]}</h2>
              <p>読みたい本を選んでください</p>

              <div className="books">
                {currentBooks.map((book) => (
                  <div
                    key={book.id}
                    className="book"
                    style={{ backgroundColor: book.color }}
                    onClick={() => setSelectedBook(book)}
                  >
                    {book.title}
                  </div>
                ))}
              </div>

              <button
                className="wood-sign"
                onClick={() => setCurrentShelf(null)}
              >
                本棚一覧へ戻る
              </button>
            </>
          )}

          <button className="wood-sign" onClick={() => goTo("mainHall")}>
            メインホールへ戻る
          </button>
        </section>
      )}

      {/* 本の詳細表示 */}
      {selectedBook && currentArea !== "reader" && (
        <div className="book-overlay" onClick={() => setSelectedBook(null)}>
          <div
            className="book-detail"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="subtitle">BOOK INFOMATION</p>
            {selectedBook.image && (
              <img
                src={selectedBook.image}
                alt={`${selectedBook.title}の表紙`}
                className="book-cover"
              />
            )}
            <h2>{selectedBook.title}</h2>

            <p>著者 : {selectedBook.author}</p>

            <p>{selectedBook.description}</p>

            <button
              onClick={() => {
                // ---------------------------  setCurrentPage();
                goTo("reader");
              }}
            >
              読む
            </button>
            <button
              className="close-button"
              onClick={() => setSelectedBook(null)}
            >
              閉じる
            </button>
          </div>
        </div>
      )}

      {/* 読書画面 */}
      {currentArea === "reader" && selectedBook && (
        <section className="screen reader-screen">
          <p className="subtitle">READING MODE</p>
          <h1>{selectedBook.title}</h1>

          <div className="reading-desk">
            <div className="open-book">
              {/* 左ページ */}
              <div className="book-page" key={currentPage}>
                <p>{selectedBook.pages[currentPage]}</p>

                <span>{currentPage + 1}</span>
              </div>

              {/* 右ページ */}
              <div className="book-page" key={currentPage + 1}>
                {currentPage + 1 < selectedBook.pages.length && (
                  <>
                    <p>{selectedBook.pages[currentPage + 1]}</p>
                    <span>{currentPage + 2}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* ページ操作 */}
          <div className="page-controls">
            <button
              disabled={currentPage === 0}
              onClick={() => setCurrentPage(currentPage - 2)}
            >
              前のページ
            </button>

            <p>
              {currentPage + 1} -
              {Math.min(currentPage + 2, selectedBook.pages.length)}
              {" / "}
              {selectedBook.pages.length} ページ
            </p>

            <button
              disabled={currentPage + 2 >= selectedBook.pages.length}
              onClick={() => {
                setCurrentPage(currentPage + 2);
              }}
            >
              次のページ
            </button>
          </div>

          {/* 本を閉じる */}
          <button className="sub-button" onClick={() => goTo("literature")}>
            戻る
          </button>
        </section>
      )}
    </main>
  );
}

export default App;
