const profileTitle = document.querySelector(".profile h3");
const profileContent = document.querySelector(".profile p");
profileTitle.textContent = questions.find((q) => q.id === 1).title;
profileContent.innerText = questions.find((q) => q.id === 1).content;

const nav = document.querySelector("nav");
nav.addEventListener("click", (event) => {
  const navBtn = event.target.closest(".nav-btn");
  if (!navBtn) return;
  showContent(navBtn.dataset.id);
  condenseProfile();
});

const others = document.querySelector(".others");

function renderList(id, content) {
  const list = document.createElement("dl");
  const fragment = document.createDocumentFragment();

  if (id === 2) {
    const fullStar = "●";
    const emptyStar = "○";

    content.forEach((el) => {
      const subTitle = document.createElement("dt");
      subTitle.append(
        `${el.category}: ${fullStar.repeat(el.proficiency)}${emptyStar.repeat(6 - el.proficiency)}`,
      );
      const subContent = document.createElement("dd");
      subContent.append(el.skills.join(", "));
      fragment.append(subTitle, subContent);
    });
  }

  if (id === 3) {
    content.forEach((el) => {
      const subTitle = document.createElement("dt");
      subTitle.append(`${el.category}：`);
      const subContent = document.createElement("dd");
      subContent.append(el.points.join("\n"));
      fragment.append(subTitle, subContent);
    });
  }
  list.appendChild(fragment);
  return list;
}

function showContent(id) {
  const title = document.querySelector(".others h3");
  const content = document.querySelector(".others-content");

  const targetObj = questions.find((q) => Number(id) === q.id);
  const targetType = targetObj.type;
  const targetContent = targetObj.content;

  title.textContent = targetObj.title;

  if (targetType === "text") {
    content.innerText = targetContent;
  }

  if (targetType === "list") {
    content.innerText = "";
    const listNode = renderList(Number(id), targetContent);
    content.appendChild(listNode);
  }

  others.replaceChildren(title, content);
  others.scrollTop = 0;
}

const answer = document.querySelector(".answer");
const backBtn = document.querySelector(".back-btn");
backBtn.addEventListener("click", showFullProfile);

function condenseProfile() {
  answer.classList.add("shrink");
  profileContent.classList.add("fade");

  profileTitle.classList.add("hide");
  profileContent.innerText = questions
    .find((q) => q.id === 1)
    .content.slice(-58, -1);

  backBtn.classList.add("show");
}

function showFullProfile() {
  answer.classList.remove("shrink");
  profileContent.classList.remove("fade");

  profileTitle.classList.remove("hide");
  profileContent.innerText = questions.find((q) => q.id === 1).content;
  backBtn.classList.remove("show");

  const title = document.querySelector(".others h3");
  const content = document.querySelector(".others-content");
  title.textContent = "";
  content.innerText = "";
}
