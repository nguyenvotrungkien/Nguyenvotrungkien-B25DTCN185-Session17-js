      
const initialTodos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa", done: false },
];

let todos = [];
let editId = null;

// HÀM LƯU VÀO STORAGE
const saveToStorage = (data) => {
  localStorage.setItem("myTodos", JSON.stringify(data));
};

// HÀM RENDER (VẼ GIAO DIỆN)
const render = () => {
  const listElement = document.getElementById("todo-list");
  if (todos.length === 0) {
    listElement.innerHTML = `<p style="text-align:center; padding:20px; color:#999;">Chưa có công việc nào. Hãy thêm mới nhé!</p>`;
    updateStats();
    return;
  }

  listElement.innerHTML = todos
    .map((item) => {
      if (item.id === editId) {
        // Chế độ Sửa
        return `
                <div class="todo-item editing">
                    <input type="text" class="edit-input" id="input-${item.id}" value="${item.task}" 
                           onkeydown="handleKeyEdit(event, ${item.id})">
                    <div class="actions">
                        <button onclick="handleSave(${item.id})" class="btn-action">✅</button>
                        <button onclick="handleCancel()" class="btn-action">❌</button>
                    </div>
                </div>`;
      }
      // Chế độ Xem
      return `
            <div class="todo-item ${item.done ? "done" : ""}">
                <div class="todo-content ${item.done ? "completed" : ""}" onclick="handleToggle(${item.id})">
                    <span>${item.done ? "🟢" : "⚪"} ${item.task}</span>
                </div>
                <div class="actions">
                    <button onclick="handleStartEdit(${item.id})" class="btn-action btn-edit">✏️</button>
                    <button onclick="handleDelete(${item.id})" class="btn-action btn-delete">🗑️</button>
                </div>
            </div>`;
    })
    .join("");
  updateStats();
};

// CÁC HÀM XỬ LÝ SỰ KIỆN
document.getElementById("todoForm").onsubmit = (e) => {
  e.preventDefault();
  const input = document.getElementById("taskInput");
  if (!input.value.trim()) return alert("Nội dung không được để trống!");
  todos.unshift({ id: Date.now(), task: input.value.trim(), done: false });
  input.value = "";
  saveToStorage(todos);
  render();
};

window.handleToggle = (id) => {
  const item = todos.find((t) => t.id === id);
  if (item) {
    item.done = !item.done;
    saveToStorage(todos);
    render();
  }
};

window.handleDelete = (id) => {
  const item = todos.find((t) => t.id === id);
  if (confirm(`Bạn có chắc muốn xóa "${item.task}"?`)) {
    todos = todos.filter((t) => t.id !== id);
    saveToStorage(todos);
    render();
  }
};

window.handleClearAll = () => {
  if (confirm("Xóa sạch toàn bộ danh sách Tết?")) {
    todos = [];
    saveToStorage(todos);
    render();
  }
};

// LOGIC SỬA CÔNG VIỆC
window.handleStartEdit = (id) => {
  editId = id;
  render();
  setTimeout(() => document.getElementById(`input-${id}`).focus(), 10);
};
window.handleCancel = () => {
  editId = null;
  render();
};
window.handleSave = (id) => {
  const newVal = document.getElementById(`input-${id}`).value.trim();
  if (!newVal) return alert("Không được để trống!");
  const item = todos.find((t) => t.id === id);
  item.task = newVal;
  editId = null;
  saveToStorage(todos);
  render();
};
window.handleKeyEdit = (e, id) => {
  if (e.key === "Enter") handleSave(id);
  if (e.key === "Escape") handleCancel();
};

// CẬP NHẬT THỐNG KÊ
const updateStats = () => {
  const completed = todos.filter((t) => t.done).length;
  document.getElementById("totalCount").innerText = todos.length;
  document.getElementById("completedCount").innerText = completed;
  const badge = document.getElementById("badgeContainer");
  badge.innerHTML =
    todos.length > 0 && completed === todos.length
      ? `<div class="completion-badge">✅ Hoàn thành tất cả!</div>`
      : "";
};

// KHỞI CHẠY
const init = () => {
  const saved = localStorage.getItem("myTodos");
  todos = saved ? JSON.parse(saved) : initialTodos;
  if (!saved) saveToStorage(todos);
  render();
};
init();

    