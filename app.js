// 1. Vazifalar ombori
let tasks = [
  { id: 1, task: "Kitob o'qish", completed: false },
  { id: 2, task: "Dars qilish", completed: true }
];

// 2. Yangi vazifa qo'shish funksiyasi
const addTask = (title) => {
  const newTask = { id: Date.now(), task: title, completed: false };
  tasks.push(newTask);
  console.log(`Qo'shildi: ${title}`);
};

// 3. Vazifani bajarilgan deb belgilash
const completeTask = (id) => {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: true } : t);
};

// 4. Vazifani o'chirish
const deleteTask = (id) => {
  tasks = tasks.filter(t => t.id !== id);
};

// 5. Amalga oshirish
addTask("JavaScript o'rganish");
completeTask(1);
deleteTask(2);

// 6. Yakuniy ro'yxatni chiqarish
console.table(tasks);
