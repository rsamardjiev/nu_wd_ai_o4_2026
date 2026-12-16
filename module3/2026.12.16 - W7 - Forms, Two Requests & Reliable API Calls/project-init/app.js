const groupId = document.getElementById("groupId");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const groupData = document.getElementById("groupData");
const groupSection = document.getElementById("groupSection");

let currentGroup = 1;

function getGroupById(id = currentGroup) {
  return questionnaire[id - 1];
}

function renderGroup(id = currentGroup) {
  currentGroup = id;
  groupId.textContent = currentGroup;
  groupSection.innerHTML = "";

  const group = getGroupById(id);
  console.log(group);
  //   groupData.textContent = JSON.stringify(getGroupById(id), null, 4);
  const groupName = group.name;
  const h3 = document.createElement("h3");
  h3.textContent = groupName;

  groupSection.append(h3);

  const ul = document.createElement("ul");

  group.questions.forEach(function (question) {
    console.log(question);
    const li = document.createElement("li");
    li.textContent = question.question;
    const ulAnswers = document.createElement("ul");

    question.answers.forEach(function (answer) {
      const li = document.createElement("li");
      li.textContent = answer.answer;
      ulAnswers.append(li);

      li.addEventListener("click", function () {
        console.log({
            [question.id]: answer
        });
      });
    });
    li.append(ulAnswers);
    ul.appendChild(li);
  });

  groupSection.append(ul);
}

renderGroup();

prevBtn.addEventListener("click", function () {
  renderGroup(currentGroup - 1);
});

nextBtn.addEventListener("click", function () {
  renderGroup(currentGroup + 1);
});
