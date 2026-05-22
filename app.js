// --- Hardcoded Sample Books Data ---
const BOOKS = [
  {
    id: 1,
    title: "데미안",
    author: "헤르만 헤세",
    description: "알을 깨고 나오는 새의 투쟁처럼, 스스로의 내면을 향해 나아가는 소년 싱클레어의 성장기. 선과 악, 나 자신의 양면성을 마주하며 진정한 나를 깨달아가는 과정을 그립니다.",
    totalPages: 240,
    coverStyle: "theme-demian"
  },
  {
    id: 2,
    title: "어린 왕자",
    author: "앙투안 드 생텍쥐페리",
    description: "사막에 불시착한 비행사가 만난 신비로운 소년, 어린 왕자가 전하는 삶과 관계의 소중한 의미. 아이의 맑은 눈을 통해 어른들의 허식과 소유욕을 조용히 성찰하게 합니다.",
    totalPages: 120,
    coverStyle: "theme-prince"
  },
  {
    id: 3,
    title: "오만과 편견",
    author: "제인 오스틴",
    description: "첫인상의 편견과 자부심의 오만 속에서 피어나는 두 남녀의 진실된 사랑 이야기. 19세기 영국 시골 사회의 위선과 결혼 제도에 대한 예리한 풍자가 돋보이는 고전입니다.",
    totalPages: 450,
    coverStyle: "theme-pride"
  },
  {
    id: 4,
    title: "변신",
    author: "프란츠 카프카",
    description: "어느 날 아침 거대한 벌레로 변해버린 가장 그레고르 잠자를 통해 그려내는 현대인의 고독과 실존의 위기. 도구화된 인간 관계와 현대 사회의 비정함을 적나라하게 보여줍니다.",
    totalPages: 90,
    coverStyle: "theme-metamorphosis"
  },
  {
    id: 5,
    title: "사람은 무엇으로 사는가",
    author: "레프 톨스토이",
    description: "하늘에서 벌을 받아 지상으로 온 천사 미하일을 통해 톨스토이가 던지는 인간 존재에 대한 근원적인 질문. 인간의 마음속에는 무엇이 있고, 사람에게 주어지지 않은 것은 무엇이며, 사람은 무엇으로 사는가에 대한 답을 찾아갑니다.",
    totalPages: 180,
    coverStyle: "theme-tolstoy"
  }
];

// --- Default Seed Comments Data ---
const DEFAULT_COMMENTS = [
  {
    id: "c1",
    bookId: 1, // 데미안
    pageNumber: 12,
    displayName: "싱클레어",
    commentType: "감상",
    optionalQuote: "내 속에서 스스로 솟아 나오려는 것. 그것을 살아 보려 했다. 왜 그것이 그토록 어려웠을까.",
    body: "싱클레어가 자신을 찾아가는 첫걸음이 느껴지는 멋진 구절입니다. 내면의 목소리에 귀 기울이고 솔직하게 산다는 것은 어른이 된 지금도 여전히 참 어려운 과제인 것 같아요. 내 안의 갈등을 외면하지 않는 것이 성장의 시작이겠죠.",
    spoilerLevel: "스포일러 없음",
    createdAt: "2026-05-19 14:22"
  },
  {
    id: "c2",
    bookId: 1, // 데미안
    pageNumber: 120,
    displayName: "알데바란",
    commentType: "해석",
    optionalQuote: "새는 알에서 나오려고 투쟁한다. 알은 세계이다. 태어나려는 자는 하나의 세계를 깨뜨려야 한다. 새는 신을 향해 날아간다. 그 신의 이름은 아프락사스다.",
    body: "데미안을 대표하는 가장 유명한 명문장이죠. 여기서 '세계'는 기존의 규범, 부모님의 품, 혹은 스스로 만든 편견과 안락한 한계를 상징한다고 봅니다. 아프락사스는 선과 악이 공존하는 신인데, 진정한 자아에 도달하기 위해서는 이분법적인 선악 구도를 넘어서 자신만의 온전한 주체성을 획득해야 함을 비유적으로 표현한 것 같습니다.",
    spoilerLevel: "스포일러 없음",
    createdAt: "2026-05-20 09:15"
  },
  {
    id: "c3",
    bookId: 1, // 데미안
    pageNumber: 235,
    displayName: "책벌레",
    commentType: "질문",
    optionalQuote: "그는 나와 완전히 닮아 있었다. 그는 나의 친구였고 나의 인도자였다.",
    body: "결국 데미안은 싱클레어 내면의 이상적인 자아가 투영된 존재였을까요? 마지막 입맞춤을 기점으로 데미안은 사라지고 싱클레어가 그와 완전히 닮아지는데, 이는 멘토였던 타자(데미안)를 마침내 내재화하여 완벽한 개성화를 이루었다는 뜻으로 읽힙니다. 결말부에 나타난 싱클레어와 데미안의 일치감에 대해 다들 어떻게 생각하시나요?",
    spoilerLevel: "결말 스포일러",
    createdAt: "2026-05-21 11:30"
  },
  {
    id: "c4",
    bookId: 2, // 어린 왕자
    pageNumber: 45,
    displayName: "소행성B612",
    commentType: "감상",
    optionalQuote: "비밀을 가르쳐줄게. 아주 간단한 거야. 오직 마음으로만 보아야 잘 보인다는 거야. 가장 중요한 것은 눈에 보이지 않아.",
    body: "여우가 남긴 이 대사는 두고두고 몇 번을 읽어도 눈물이 나네요. 어린 왕자가 장미를 보살핀 시간(길들임)이 있었기에 그 장미가 세상에서 유일한 존재가 된 것처럼, 우리 일상에서도 눈에 보이는 조건이나 수치보다 보이지 않는 책임과 마음의 깊이가 진정으로 소중하다는 걸 잊고 사는 것 같습니다.",
    spoilerLevel: "스포일러 없음",
    createdAt: "2026-05-18 20:05"
  },
  {
    id: "c5",
    bookId: 2, // 어린 왕자
    pageNumber: 115,
    displayName: "밤하늘의별",
    commentType: "내 경험",
    optionalQuote: "그가 쓰러졌을 때는 소리조차 나지 않았다. 모래가 그의 소리를 삼켜버렸기 때문이다.",
    body: "어린 왕자가 지구에서의 여행을 마치고 자신의 소중한 꽃을 책임지기 위해 육신을 두고 떠나는 서글픈 마지막 대목입니다. 어릴 때 읽었을 때는 단순히 슬픈 이야기라고만 생각했는데, 나이가 들어서 다시 읽어보니 유한한 삶 속에서 무언가를 영원히 사랑하기 위해 치러야 하는 숭고한 희생과 이별의 아픔을 담아낸 깊은 성찰의 책이었다는 걸 느꼈습니다.",
    spoilerLevel: "결말 스포일러",
    createdAt: "2026-05-21 16:40"
  },
  {
    id: "c6",
    bookId: 4, // 변신
    pageNumber: 1,
    displayName: "직장인A",
    commentType: "감상",
    optionalQuote: "어느 날 아침 그레고르 잠자가 불안한 꿈에서 깨어났을 때, 그는 침대 속에서 한 마리의 거대한 갑충으로 변해 있는 자신을 발견했다.",
    body: "첫 문장의 황당하면서도 압도적인 묘사가 충격적입니다. 가장 골 때리는 건, 몸이 징그러운 벌레로 변했음에도 그레고르가 제일 먼저 하는 걱정이 '아 출근 늦었네, 기차 놓쳤다, 지배인이 화내겠지'라는 점이에요. 스스로의 실존적 불행보다 사회적 의무에 짓눌려 있는 현대인의 노예 같은 자화상 같아서 웃프면서도 소름 돋았습니다.",
    spoilerLevel: "스포일러 없음",
    createdAt: "2026-05-19 18:30"
  },
  {
    id: "c7",
    bookId: 4, // 변신
    pageNumber: 88,
    displayName: "실존주의",
    commentType: "해석",
    optionalQuote: "그리하여 세 식구는 기차를 타고 교외로 나갔다. 그들의 가슴은 새로운 희망으로 부풀어 올랐다.",
    body: "그레고르가 방 안에서 처참하게 쓸쓸한 죽음을 맞이한 직후, 부모와 누이동생은 슬퍼하기보다는 기다렸다는 듯 짐을 덜어 홀가분해합니다. 그리고 누이 그레테의 육체적 성장을 확인하며 새로운 혼처를 구하려는 활기찬 미래 계획을 짜죠. 카프카는 인간관계의 차가운 유용성과, 가족이란 울타리조차도 쓸모(경제적 능력)를 다하면 얼마나 냉정하게 대상을 배제할 수 있는지 극단적으로 폭로합니다. 읽고 나면 씁쓸하기 짝이 없습니다.",
    spoilerLevel: "결말 스포일러",
    createdAt: "2026-05-20 22:10"
  },
  {
    id: "c8",
    bookId: 5, // 사람은 무엇으로 사는가
    pageNumber: 35,
    displayName: "따뜻한겨울",
    commentType: "밑줄 이유",
    optionalQuote: "사람의 마음속에는 사랑이 있다.",
    body: "구두수선공 시몬 부부가 길에서 얼어 죽어가던 이방인(천사 미하일)을 보고, 처음에는 가난 때문에 거절하려다 결국 불쌍히 여겨 마지막 빵을 나눠주고 따뜻한 옷을 대접하는 대목입니다. '사람의 마음에는 무엇이 있는가'에 대한 첫 번째 답이 밝혀지는 순간인데, 톨스토이가 말하는 사랑은 거창한 구호가 아니라 곤경에 처한 타인을 향해 본능적으로 내미는 온정이라는 걸 다시 한번 배웁니다.",
    spoilerLevel: "스포일러 없음",
    createdAt: "2026-05-20 15:45"
  }
];

// --- Local Storage Management ---
function getComments() {
  const commentsJSON = localStorage.getItem("page_sai_comments");
  if (!commentsJSON) {
    localStorage.setItem("page_sai_comments", JSON.stringify(DEFAULT_COMMENTS));
    return DEFAULT_COMMENTS;
  }
  try {
    return JSON.parse(commentsJSON);
  } catch (e) {
    console.error("Failed to parse comments from localStorage", e);
    return DEFAULT_COMMENTS;
  }
}

function saveComment(comment) {
  const comments = getComments();
  // Generate unique simple ID
  comment.id = "c_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
  comments.push(comment);
  localStorage.setItem("page_sai_comments", JSON.stringify(comments));
}

// --- Date Formatter ---
function formatCurrentDate() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

// --- Main App Logic & SPA Router ---
class PageSaiApp {
  constructor() {
    this.appContainer = document.getElementById("app");
    
    // View element references
    this.views = {
      home: document.getElementById("home-view"),
      bookDetail: document.getElementById("book-detail-view"),
      pageComments: document.getElementById("page-comments-view")
    };
    
    // Cache nav active links
    this.navLinks = {
      home: document.getElementById("nav-home"),
      books: document.getElementById("nav-books")
    };

    // Bind event listeners
    window.addEventListener("hashchange", () => this.handleRoute());
    window.addEventListener("load", () => this.handleRoute());

    this.setupCommentForm();
  }

  // Active view toggling
  switchView(activeKey) {
    Object.keys(this.views).forEach(key => {
      if (key === activeKey) {
        this.views[key].classList.add("active");
      } else {
        this.views[key].classList.remove("active");
      }
    });

    // Reset scroll to top on page navigation
    window.scrollTo(0, 0);

    // Update Nav Bar highlights
    const hash = window.location.hash;
    if (hash === "" || hash === "#home") {
      this.navLinks.home.classList.add("active");
      this.navLinks.books.classList.remove("active");
    } else if (hash === "#books") {
      this.navLinks.home.classList.remove("active");
      this.navLinks.books.classList.add("active");
    } else {
      this.navLinks.home.classList.remove("active");
      this.navLinks.books.classList.remove("active");
    }
  }

  // Parse location hash and direct to correct renderer
  handleRoute() {
    const hash = window.location.hash || "#home";

    // 1. Home / Books Route
    if (hash === "#home" || hash === "#books") {
      this.switchView("home");
      this.renderHome();
      
      // If navigating directly to #books, scroll to the book list section
      if (hash === "#books") {
        setTimeout(() => {
          const booksSection = document.getElementById("books");
          if (booksSection) {
            booksSection.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      }
      return;
    }

    // 2. Page Comments Route: #book-{bookId}-page-{pageNum}
    const pageRouteMatch = hash.match(/^#book-(\d+)-page-(\d+)$/);
    if (pageRouteMatch) {
      const bookId = parseInt(pageRouteMatch[1], 10);
      const pageNum = parseInt(pageRouteMatch[2], 10);
      
      const book = BOOKS.find(b => b.id === bookId);
      if (book) {
        if (pageNum >= 1 && pageNum <= book.totalPages) {
          this.switchView("pageComments");
          this.renderPageComments(book, pageNum);
          return;
        } else {
          alert(`유효하지 않은 페이지 번호입니다. (1페이지부터 ${book.totalPages}페이지 사이여야 합니다.)`);
        }
      }
      window.location.hash = "#home";
      return;
    }

    // 3. Book Detail Route: #book-{bookId}
    const bookRouteMatch = hash.match(/^#book-(\d+)$/);
    if (bookRouteMatch) {
      const bookId = parseInt(bookRouteMatch[1], 10);
      const book = BOOKS.find(b => b.id === bookId);
      if (book) {
        this.switchView("bookDetail");
        this.renderBookDetail(book);
        return;
      }
      window.location.hash = "#home";
      return;
    }

    // Fallback: Home
    window.location.hash = "#home";
  }

  // --- Rendering Functions ---

  // Render Landing & Book List Grid
  renderHome() {
    const bookListContainer = document.getElementById("book-list-container");
    if (!bookListContainer) return;

    const comments = getComments();

    // Map all books and render cards
    const cardsHtml = BOOKS.map(book => {
      const bookCommentsCount = comments.filter(c => c.bookId === book.id).length;
      
      // Calculate how many distinct pages have reviews
      const distinctPages = [...new Set(comments.filter(c => c.bookId === book.id).map(c => c.pageNumber))];
      const pageCount = distinctPages.length;

      return `
        <article class="book-card" onclick="window.location.hash = '#book-${book.id}'">
          <div class="book-cover ${book.coverStyle}">
            <div class="book-cover-pattern"></div>
            <h3 class="book-cover-title">${book.title}</h3>
            <div class="book-cover-author">
              <span>${book.author}</span>
              <span>📖</span>
            </div>
          </div>
          <div class="book-info">
            <h4 class="book-title">${book.title}</h4>
            <div class="book-author">${book.author}</div>
            <p class="book-desc">${book.description}</p>
            <div class="book-meta">
              <span>총 ${book.totalPages}p</span>
              <span class="comment-count">
                💬 ${bookCommentsCount}개의 생각 (${pageCount}쪽 참여)
              </span>
            </div>
          </div>
        </article>
      `;
    }).join("");

    bookListContainer.innerHTML = cardsHtml;
  }

  // Render Book Detail View
  renderBookDetail(book) {
    const container = document.getElementById("book-detail-container");
    if (!container) return;

    const comments = getComments();
    
    // Find pages that have comments for this book, and count comment density
    const pageActivityMap = {};
    comments.filter(c => c.bookId === book.id).forEach(c => {
      pageActivityMap[c.pageNumber] = (pageActivityMap[c.pageNumber] || 0) + 1;
    });

    const activePagesList = Object.keys(pageActivityMap)
      .map(Number)
      .sort((a, b) => a - b);

    // Build active pages tag list
    let activePagesHtml = "";
    if (activePagesList.length > 0) {
      activePagesHtml = activePagesList.map(pageNum => {
        const count = pageActivityMap[pageNum];
        return `
          <a href="#book-${book.id}-page-${pageNum}" class="active-page-chip">
            <span class="chip-page-num">${pageNum}쪽</span>
            <span class="chip-count">${count}</span>
          </a>
        `;
      }).join("");
    } else {
      activePagesHtml = `<p class="no-activity-msg">아직 남겨진 생각이 없습니다. 첫 번째 발자취를 남겨보세요!</p>`;
    }

    container.innerHTML = `
      <!-- Left side: Cover & Info -->
      <aside class="book-detail-sidebar">
        <div class="book-cover ${book.coverStyle}">
          <div class="book-cover-pattern"></div>
          <h3 class="book-cover-title">${book.title}</h3>
          <div class="book-cover-author">
            <span>${book.author}</span>
            <span>📖</span>
          </div>
        </div>
        <h2>${book.title}</h2>
        <div class="detail-author">${book.author}</div>
        <p class="detail-desc">${book.description}</p>
      </aside>

      <!-- Right side: Page Navigator & Pages with Comments -->
      <div class="book-detail-main">
        <section class="page-navigator">
          <h3>페이지로 이동하기</h3>
          <p>이야기를 나눌 페이지를 선택하고 이동해 보세요. (총 ${book.totalPages}페이지)</p>
          
          <form id="page-nav-form" class="nav-form">
            <div class="page-input-wrapper">
              <input type="number" id="nav-page-number" min="1" max="${book.totalPages}" required placeholder="예: 42">
              <span class="page-unit">쪽</span>
            </div>
            <button type="submit" class="nav-submit-btn">페이지로 이동</button>
          </form>
        </section>

        <section class="active-pages-section">
          <h3>기록이 있는 페이지들</h3>
          <div class="active-pages-grid">
            ${activePagesHtml}
          </div>
        </section>
      </div>
    `;

    // Bind page navigator form submission
    const form = document.getElementById("page-nav-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const pageInput = document.getElementById("nav-page-number");
      const pageNum = parseInt(pageInput.value, 10);
      if (pageNum >= 1 && pageNum <= book.totalPages) {
        window.location.hash = `#book-${book.id}-page-${pageNum}`;
      } else {
        alert(`유효하지 않은 범위입니다. 1에서 ${book.totalPages} 사이의 숫자를 입력해주세요.`);
      }
    });
  }

  // Render Page Comments View & Comments List
  renderPageComments(book, pageNum) {
    const pageInfoContainer = document.getElementById("page-info-header");
    const commentsListContainer = document.getElementById("comments-list");
    const backBtn = document.getElementById("back-to-book-btn");

    if (!pageInfoContainer || !commentsListContainer || !backBtn) return;

    // Set back button link
    backBtn.setAttribute("href", `#book-${book.id}`);

    // Filter comments for current book & page
    const comments = getComments().filter(
      c => c.bookId === book.id && c.pageNumber === pageNum
    );

    // Sort: newest first
    comments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Render page information header
    pageInfoContainer.innerHTML = `
      <div class="page-info-meta">${book.author} — ${book.title} (총 ${book.totalPages}p)</div>
      <h2>${pageNum}페이지의 기록</h2>
      <div class="page-info-meta">이 페이지에 작성된 생각: <strong>${comments.length}개</strong></div>
    `;

    // Render list of comments
    if (comments.length > 0) {
      commentsListContainer.innerHTML = comments.map(comment => {
        const isSpoiler = comment.spoilerLevel && comment.spoilerLevel !== "스포일러 없음";
        
        // Build optional quote segment
        const quoteHtml = comment.optionalQuote
          ? `<blockquote class="comment-quote">“${escapeHtml(comment.optionalQuote)}”</blockquote>`
          : "";

        if (isSpoiler) {
          return `
            <article class="comment-card spoiler-hidden" id="card-${comment.id}">
              <div class="comment-card-header">
                <div class="comment-user-info">
                  <span class="comment-author">${escapeHtml(comment.displayName)}</span>
                  <span class="comment-badge type-${sanitizeClass(comment.commentType)}">${escapeHtml(comment.commentType)}</span>
                </div>
                <time class="comment-date">${comment.createdAt}</time>
              </div>
              
              <!-- Quote segment if available -->
              ${quoteHtml}

              <!-- Blurred comment container with spoiler alert banner -->
              <div class="spoiler-container" id="spoiler-${comment.id}">
                <div class="spoiler-overlay">
                  <div class="spoiler-warning-title">⚠️ 스포일러 주의</div>
                  <div class="spoiler-warning-desc">이 댓글은 <strong>[${escapeHtml(comment.spoilerLevel)}]</strong>을 포함하고 있습니다.</div>
                  <button class="spoiler-reveal-btn" onclick="revealSpoiler('${comment.id}')">그래도 보기</button>
                </div>
                <div class="comment-body">${escapeHtml(comment.body)}</div>
              </div>
            </article>
          `;
        } else {
          return `
            <article class="comment-card">
              <div class="comment-card-header">
                <div class="comment-user-info">
                  <span class="comment-author">${escapeHtml(comment.displayName)}</span>
                  <span class="comment-badge type-${sanitizeClass(comment.commentType)}">${escapeHtml(comment.commentType)}</span>
                </div>
                <time class="comment-date">${comment.createdAt}</time>
              </div>
              ${quoteHtml}
              <div class="comment-body">${escapeHtml(comment.body)}</div>
            </article>
          `;
        }
      }).join("");
    } else {
      commentsListContainer.innerHTML = `
        <div class="empty-comments">
          <div class="empty-comments-icon">✍️</div>
          <h4>첫 한 마디를 적어주세요</h4>
          <p>아직 이 페이지에 생각을 남긴 독자가 없습니다.<br>우측 양식을 통해 첫 번째 독서 발자국을 찍어보세요.</p>
        </div>
      `;
    }
  }

  // Setup Comment Form Handlers
  setupCommentForm() {
    const form = document.getElementById("comment-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Retrieve current route parameters
      const hash = window.location.hash;
      const pageRouteMatch = hash.match(/^#book-(\d+)-page-(\d+)$/);
      if (!pageRouteMatch) {
        alert("이동 경로 오류: 댓글을 쓸 페이지 정보가 유효하지 않습니다.");
        return;
      }

      const bookId = parseInt(pageRouteMatch[1], 10);
      const pageNum = parseInt(pageRouteMatch[2], 10);
      const book = BOOKS.find(b => b.id === bookId);

      if (!book) {
        alert("오류: 존재하지 않는 책입니다.");
        return;
      }

      // Read form data
      const displayNameInput = document.getElementById("form-display-name");
      const commentTypeSelect = document.getElementById("form-comment-type");
      const spoilerLevelSelect = document.getElementById("form-spoiler-level");
      const quoteInput = document.getElementById("form-quote");
      const bodyInput = document.getElementById("form-body");

      const newComment = {
        bookId: book.id,
        pageNumber: pageNum,
        displayName: displayNameInput.value.trim(),
        commentType: commentTypeSelect.value,
        optionalQuote: quoteInput.value.trim(),
        body: bodyInput.value.trim(),
        spoilerLevel: spoilerLevelSelect.value,
        createdAt: formatCurrentDate()
      };

      // Basic validation
      if (!newComment.displayName || !newComment.body) {
        alert("닉네임과 의견 내용은 필수 항목입니다.");
        return;
      }

      // Save to localStorage
      saveComment(newComment);

      // Clear input fields (except nickname, for convenience)
      quoteInput.value = "";
      bodyInput.value = "";
      commentTypeSelect.selectedIndex = 0;
      spoilerLevelSelect.selectedIndex = 0;

      // Re-render
      this.renderPageComments(book, pageNum);
    });
  }
}

// --- Spoiler Toggle Helper ---
// Expose revealSpoiler globally so inline onclick handler can call it
window.revealSpoiler = function(commentId) {
  const card = document.getElementById(`card-${commentId}`);
  const container = document.getElementById(`spoiler-${commentId}`);
  
  if (card && container) {
    card.classList.remove("spoiler-hidden");
    container.classList.add("revealed");
  }
};

// --- String Sanitizer / Helpers ---
function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function sanitizeClass(str) {
  if (!str) return "";
  return str.replace(/\s+/g, '-');
}

// --- Initialize App ---
document.addEventListener("DOMContentLoaded", () => {
  window.app = new PageSaiApp();
});
