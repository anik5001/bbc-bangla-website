const categoryContainer = document.getElementById("categoryContainer");
const newsContainer = document.getElementById("newsContainer");

const bookmarkContainer = document.getElementById("bookmarkContainer");

let bookmarks = [];

const categoryLoad = () => {
  fetch("https://news-api-fs.vercel.app/api/categories")
    .then((res) => res.json())
    .then((data) => {
      // console.log(data.categories);
      displayCategory(data.categories);
    });
};

const displayCategory = (categories) => {
  categories.forEach((category) => {
    // console.log(category.title);
    categoryContainer.innerHTML += `
      <li id="${category.id}" class=" text-lg hover:border-b-4 hover:border-red-500 border-red-500 w-fit">${category.title}</li>
    `;
  });
  document.getElementById("main").classList.add("border-b-4");
  categoryContainer.addEventListener("click", (e) => {
    const allLi = document.querySelectorAll("li");
    allLi.forEach((li) => {
      li.classList.remove("border-b-4");
    });
    // console.log(allLi);
    if (e.target.localName === "li") {
      // console.log(e.target);
      showLoading();
      e.target.classList.add("border-b-4");
      loadNewsByCategory(e.target.id);
    }
  });
};
const loadNewsByCategory = (categoryId) => {
  fetch(`https://news-api-fs.vercel.app/api/categories/${categoryId}`)
    .then((res) => res.json())
    .then((data) => {
      // console.log(data.articles);
      showNewsByCategory(data.articles);
    })
    .catch((err) => {
      errorMessage();
      // alert("something went wrong");
    });
};

const showNewsByCategory = (articles) => {
  // console.log(articles);
  if (articles.length === 0) {
    showEmptyMessage();
    return;
  }

  newsContainer.innerHTML = "";
  articles.forEach((article) => {
    newsContainer.innerHTML += `
     <div class="border border-gray-200 shadow-sm w-fit p-10 space-y-5">
       <div>
     <img src="${article.image.srcset[5].url}"/>
       </div>
     <h1 id="${article.id}" class="font-bold">${article.title}</h1>
      <div>
     <p>${article.time}</p>
     </div>
    <div class="flex justify-between">
     <button id="bookmark-btn" class="btn bg-red-600 text-white">Bookmark</button>
      <button onclick="modal.showModal()" id="details-btn" class="btn bg-red-600 text-white">Details</button>
    </div>

     </div>
    
   `;
  });
};

newsContainer.addEventListener("click", (e) => {
  if (e.target.innerText === "Bookmark") {
    handleBookmarks(e);
    // bookmarkContainer.innerHTML += `
    // <div class="mt-3 border border-gray-100 bg-red-300 p-2 rounded-sm">
    //    <h1 class="font-bold">${title}</h1>
    // </div>
    // `;
    // console.log("click btn");
  }
  if (e.target.innerText === "Details") {
    showDetails(e);
  }
});

const handleBookmarks = (e) => {
  const title = e.target.parentNode.parentNode.children[1].innerText;
  // console.log(title);

  const id = e.target.parentNode.parentNode.children[1].id;

  bookmarks.push({
    title: title,
    id: id,
  });
  showBookmarkContainer(bookmarks);
};

const showBookmarkContainer = (bookmarks) => {
  bookmarkContainer.innerHTML = "";
  bookmarks.forEach((bookmark) => {
    bookmarkContainer.innerHTML += `
    
     <div class="mt-3 border border-gray-100 bg-red-300 p-2 rounded-sm">
       <h1 class="font-bold">${bookmark.title}</h1>
       <button onclick="handleDeleteBookmarks('${bookmark.id}')" class="btn btn-primary text-white">Delete</button>
     </div>
    `;
    // console.log(bookmark);
  });
};
const handleDeleteBookmarks = (bookmarkId) => {
  const filteredBookmark = bookmarks.filter(
    (bookmarks) => bookmarks.id !== bookmarkId
  );
  bookmarks = filteredBookmark;
  showBookmarkContainer(bookmarks);

  console.log(filteredBookmark);
};

const showDetails = (e) => {
  const id = e.target.parentNode.parentNode.children[1].id;
  fetch(`https://news-api-fs.vercel.app/api/news/${id}`)
    .then((res) => res.json())
    .then((data) => {
      // console.log(data.article);

      document.getElementById("modal-container").innerHTML = `
      <h3 >${data.article.title}</h3>
      <img src="${data.article.images[0].url}"/>
      <p>${data.article.content.join("")}</p>
    
      `;
    });
};

const showLoading = () => {
  newsContainer.innerHTML = `
  <div class="flex justify-center items-center">
        <span class="loading loading-spinner text-error "></span>
      </div>
  `;
};
const errorMessage = () => {
  newsContainer.innerHTML = `
  <div class="flex justify-center items-center">
        <span >Internal Error Found</span>
      </div>
  `;
};
const showEmptyMessage = () => {
  newsContainer.innerHTML = `
  <div class="flex justify-center items-center">
        <span >No News found for the category</span>
      </div>
  `;
};
categoryLoad();
loadNewsByCategory("main");
