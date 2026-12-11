import { useState } from "react";
import "./styles.css";

const books = {
  literature: [
    {
      id: 1,
      title: "吾輩は猫である",
      author: "夏目漱石",
      description: "猫の視点から人間社会を描いた文学作品",
      color: "#5b2630",
      pages: ["aaaaa", "bbbbb", "ccccc", "ddddd", "eeeee", "fffff"],
    },
    {
      id: 2,
      title: "走れメロス",
      author: "太宰治",
      description: "友情と信頼をテーマにした短編小説",
      color: "#244536",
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
      title: "サンプル",
      author: "作者不詳",
      description: "追加予定",
      color: "#70452b",
    },
  ],
  history: [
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
    {
      id: 4,
      title: "サンプル",
      author: "作者不詳",
      description: "追加予定",
      color: "#70452b",
    },
  ],
  science: [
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
    {
      id: 4,
      title: "サンプル",
      author: "作者不詳",
      description: "追加予定",
      color: "#70452b",
    },
  ],
};

function App() {
  // 現在表示している画面を管理
  const [currentArea, setCurrentArea] = useState("title");
  const [selectedBook, setSelectedBook] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

  const currentBooks = books[currentArea] || [];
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
            <button className=".wood-sign" onClick={() => goTo("literature")}>
              文学書架
            </button>

            <button className=".wood-sign" onClick={() => goTo("history")}>
              歴史書架
            </button>

            <button className=".wood-sign" onClick={() => goTo("science")}>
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

          <button className="wood-sign" onClick={() => goTo("mainHall")}>
            戻る
          </button>
        </section>
      )}

      {/* 本の詳細表示 */}
      {selectedBook && (
        <div className="book-overlay" onClick={() => setSelectedBook(null)}>
          <div
            className="book-detail"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setSelectedBook(null)}
            >
              戻る
            </button>

            <p className="subtitle">BOOK INFOMATION</p>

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
          </div>
        </div>
      )}

      {/* 読書画面 */}
      {currentArea === "reader" && selectedBook && (
        <section className="screen reader-screen">
          <p className="subtitle">READING MODE</p>
          <h1>{selectedBook.title}</h1>

          <div className="open-book">
            {/* 左ページ */}
            <div className="book-page" key={currentPage}>
              <p>{selectedBook.pages[currentPage]}</p>

              <span>{currentPage + 1}</span>
            </div>

            {/* 右ページ */}
            <div className="book-page" key={currentPage + 1}>
              <p>{selectedBook.pages[currentPage + 1]}</p>

              <span>{currentPage + 2}</span>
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
