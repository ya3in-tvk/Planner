// ===== تنظیمات =====
const days = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];
const slotsCount = 8; // ۸ بازه دو ساعته (۸ تا ۲۴)
const STORAGE_KEY = "weeklySchedule_v1";

// ===== عناصر =====
const tableBody = document.getElementById("tableBody");
const clearBtn = document.getElementById("clearBtn");

// ===== بارگذاری داده‌ها =====
let schedule = {};
try {
  schedule = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
} catch (e) {
  schedule = {};
}

// ===== ذخیره‌سازی =====
function saveSchedule() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(schedule));
}

// ===== ساخت جدول =====
function buildTable() {
  tableBody.innerHTML = "";

  days.forEach((day, dayIndex) => {
    const row = document.createElement("tr");

    // سلول نام روز
    const dayCell = document.createElement("td");
    dayCell.textContent = day;
    row.appendChild(dayCell);

    // سلول‌های ساعتی
    for (let s = 0; s < slotsCount; s++) {
      const key = `${dayIndex}-${s}`;
      const cell = document.createElement("td");
      cell.setAttribute("contenteditable", "true");
      cell.dataset.key = key;
      cell.textContent = schedule[key] || "";

      // جلوگیری از ورود HTML و فقط متن ساده
      cell.addEventListener("paste", (e) => {
        e.preventDefault();
        const text = (e.clipboardData || window.clipboardData).getData(
          "text/plain",
        );
        document.execCommand("insertText", false, text);
      });

      // ذخیره هنگام خروج از فوکوس
      cell.addEventListener("blur", () => {
        const value = cell.textContent.trim();
        if (value) {
          schedule[key] = value;
        } else {
          delete schedule[key];
        }
        saveSchedule();
      });

      // ذخیره با Enter (بدون خط جدید)
      cell.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          cell.blur(); // باعث ذخیره می‌شود
        }
        if (e.key === "Escape") {
          cell.textContent = schedule[key] || "";
          cell.blur();
        }
      });

      row.appendChild(cell);
    }

    tableBody.appendChild(row);
  });
}

// ===== پاک کردن همه =====
clearBtn.addEventListener("click", () => {
  if (!confirm("آیا از پاک کردن تمام برنامه مطمئن هستید؟")) return;

  schedule = {};
  saveSchedule();

  // پاک کردن محتوای خانه‌ها بدون بازسازی جدول
  document.querySelectorAll('td[contenteditable="true"]').forEach((cell) => {
    cell.textContent = "";
  });
});

// ===== اجرا =====
buildTable();
