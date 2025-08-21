let planner = document.getElementById('planner');
let dayCount = 0;

function addDay() {
  dayCount++;
  let day = document.createElement('div');
  day.className = 'day';
  day.innerHTML = '<h3>Giorno ' + dayCount + '</h3>' +
                  '<div contenteditable="true" class="content"></div>' +
                  '<div class="attachments"></div>' +
                  '<div class="day-actions">' +
                  '<button onclick="attachFile(this)">📎 Allega</button>' +
                  '<button onclick="duplicateDay(this)">Duplica</button>' +
                  '<button onclick="deleteDay(this)">Elimina</button>' +
                  '</div>';
  planner.appendChild(day);
}

function attachFile(btn) {
  let input = document.createElement('input');
  input.type = 'file';
  input.onchange = () => {
    let file = input.files[0];
    if (!file) return;
    let reader = new FileReader();
    reader.onload = (e) => {
      let container = btn.closest('.day').querySelector('.attachments');
      if (file.type.startsWith('image/')) {
        let img = document.createElement('img');
        img.src = e.target.result;
        img.style.maxWidth = '100px';
        img.style.display = 'block';
        container.appendChild(img);
      } else if (file.type === 'application/pdf') {
        let a = document.createElement('a');
        a.href = e.target.result;
        a.textContent = file.name;
        a.target = '_blank';
        container.appendChild(a);
      }
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function duplicateDay(btn) {
  let day = btn.closest('.day');
  let clone = day.cloneNode(true);
  planner.appendChild(clone);
}

function deleteDay(btn) {
  let day = btn.closest('.day');
  day.remove();
}
