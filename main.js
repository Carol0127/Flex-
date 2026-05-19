const blogs = [
  {
    image: "https://github.com/hexschool/2022-web-layout-training/blob/main/2026-web-camp/blog_1.png?raw=true",
    alt: "blog-1",
    categories: ["UIUX 設計", "網頁設計", "前端技術"],
    title: "網頁裡的微互動藝術：利用 CSS 與 JS 動畫為諮詢網站注入靈魂並提升用戶轉化率",
    date: "Oct 16, 2022",
    views: 110,
    shares: 2,
  },
  {
    image: "https://github.com/hexschool/2022-web-layout-training/blob/main/2026-web-camp/blog_2.png?raw=true",
    alt: "blog-2",
    categories: ["UIUX 設計", "設計規範", "前端技術"],
    title: "10年職人手記：如何運用 Figma 與 Storybook 打造美感與邏輯兼具的企業級設計系統",
    date: "Oct 16, 2022",
    views: 110,
    shares: 2,
  },
  {
    image: "https://github.com/hexschool/2022-web-layout-training/blob/main/2026-web-camp/blog_3.png?raw=true",
    alt: "blog-3",
    categories: ["品牌設計", "平面設計", "UIUX 設計"],
    title: "從平面識別到數位體驗：以「植感生活」為例，探討跨媒體品牌視覺在網頁上的精準轉譯",
    date: "Oct 16, 2022",
    views: 110,
    shares: 2,
  },
  {
    image: "https://github.com/hexschool/2022-web-layout-training/blob/main/2026-web-camp/blog_4.png?raw=true",
    alt: "blog-4",
    categories: ["UIUX 設計", "前端技術", "AI 趨勢應用"],
    title: "當 AI 遇上介面設計：資深設計師如何利用生成式工具重塑前端開發工作流與視覺想像力",
    date: "Oct 16, 2022",
    views: 110,
    shares: 2,
  },
  {
    image: "https://github.com/hexschool/2022-web-layout-training/blob/main/2026-web-camp/blog_5.png?raw=true",
    alt: "blog-5",
    categories: ["前端技術", "後端架構", "AI 趨勢應用"],
    title: "揭開金融 App 的設計密碼：如何優化 Open Bank API 的複雜數據呈現與後端串接安全性",
    date: "Oct 16, 2022",
    views: 110,
    shares: 2,
  },
];

const blogsListData = [
  "全部",
  "品牌設計",
  "平面設計",
  "UIUX 設計",
  "網頁設計",
  "設計規範",
  "前端技術",
  "後端架構",
  "AI 趨勢應用",
];

const blogsList = document.querySelector("#blogs-list");
const blogsContent = document.querySelector("#blogs-content");

const renderBlogs = (blogsArray) => {
  if (blogsArray.length === 0) {
    blogsContent.innerHTML = `<p class="body-m" style="text-align:center; padding: 40px 0;">目前沒有相關分類的文章。</p>`;
    return;
  }

  blogsContent.innerHTML = blogsArray
    .map((blog) => {
      return `<a href="#" class="blogs-content-intro">
                 <div class="blog-img-wrapper">
                    <img src="${blog.image}" alt="${blog.alt}" class="blog-img"/>
                  </div>
              <div class="blog-intro">
                <ul class="blogs-content-cat body-m">
                ${blog.categories.map((category) => `<li>${category}</li>`).join("")}
              </ul>
                <h2 class="heading-s mb-3">${blog.title}</h2>
                <div class="display-flex justify-content-between ">
                  <p class="body-s">${blog.date}</p>
                  <div class="display-flex">
                    <p class="body-s blog-icon mr-3"><span class="material-symbols-outlined mr-1">share</span>${blog.views} views</p>
                    <p class="body-s blog-icon"><span class="material-symbols-outlined mr-1">visibility</span>${blog.shares} shares</p>
                  </div>
                </div>
              </div>
            </a>`;
    })
    .join("");
};

const init = () => {
  blogsList.innerHTML = blogsListData
    .map((list, index) => {
      const activeClass = index === 0 ? "active" : "";
      return `<li class="heading-xxs ${activeClass}"><a href="#">${list}</a></li>`;
    })
    .join("");

  renderBlogs(blogs);
};

init();

blogsList.addEventListener("click", (e) => {
  e.preventDefault();

  if (e.target.tagName !== "A") return;

  const selectedCategory = e.target.textContent;

  const currentActiveLi = blogsList.querySelector("li.active");
  if (currentActiveLi) {
    currentActiveLi.classList.remove("active");
  }
  e.target.parentElement.classList.add("active");

  if (selectedCategory === "全部") {
    renderBlogs(blogs);
  } else {
    const filteredBlogs = blogs.filter((blog) => blog.categories.includes(selectedCategory));
    renderBlogs(filteredBlogs);
  }
});
