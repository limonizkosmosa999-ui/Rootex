export type DemoCompany = {
  name: string;
  type: "Супермаркет" | "Ресторан" | "Оптовик" | "Магазин";
  cities: string[];
};

export type DemoFarmer = {
  name: string;
  region: string;
  groups: Array<"Зерновые" | "Овощи" | "Фрукты" | "Молочная" | "Мясная">;
  products: string[];
};

export type DemoLogistics = {
  name: string;
  coverage: string;
  transport: string;
  phone: string;
};

export const demoCompanies: DemoCompany[] = [
  { name: "Globus", type: "Супермаркет", cities: ["Бишкек", "Ош"] },
  { name: "Народный", type: "Супермаркет", cities: ["Бишкек"] },
  { name: "Фрунзе", type: "Магазин", cities: ["Бишкек"] },
  { name: "Asia Mall Food Court (закуп)", type: "Ресторан", cities: ["Бишкек"] },
  { name: "Империя Пиццы (закуп)", type: "Ресторан", cities: ["Бишкек"] },
];

export const demoFarmers: DemoFarmer[] = [
  {
    name: "Айбек Т. — ФХ “Кара‑Буура”",
    region: "Таласская обл.",
    groups: ["Зерновые"],
    products: ["Пшеница", "Ячмень"],
  },
  {
    name: "Бакыт А. — ФХ “Ысык‑Көл”",
    region: "Иссык‑Кульская обл.",
    groups: ["Овощи", "Фрукты"],
    products: ["Картофель", "Морковь", "Яблоки"],
  },
  {
    name: "Нуржан К. — Тепличный комплекс",
    region: "Чуйская обл.",
    groups: ["Овощи"],
    products: ["Томаты", "Огурцы", "Зелень"],
  },
];

export const demoLogistics: DemoLogistics[] = [
  { name: "KG Logistics Express", coverage: "Бишкек ↔ Чуй / Иссык‑Куль", transport: "Рефрижератор", phone: "+996 555 12 34 56" },
  { name: "Ош Транс Сервис", coverage: "Ош / Джалал‑Абад", transport: "Тент / борт", phone: "+996 700 98 76 54" },
  { name: "Silk Road Cargo", coverage: "КР ↔ КЗ", transport: "Фура 20т", phone: "+996 777 11 22 33" },
];

export const demoBuyerRequests = [
  { id: "demo_req_1", userId: "demo_buyer_1", product: "Картофель", quantity: 1000, location: "Бишкек, Свердловский р‑н", createdAtLabel: "15 мин назад", responsesCount: 3 },
  { id: "demo_req_2", userId: "demo_buyer_2", product: "Томаты", quantity: 300, location: "Ош, центр", createdAtLabel: "2 часа назад", responsesCount: 1 },
  { id: "demo_req_3", userId: "demo_buyer_3", product: "Яблоки", quantity: 2000, location: "Кара‑Балта", createdAtLabel: "вчера", responsesCount: 5 },
];

export const demoListings = [
  { id: "demo_list_1", userId: "demo_farmer_1", name: "Картофель (сорт Гала)", price: 25, quantity: 8000, category: "Овощи", createdAtLabel: "сегодня" },
  { id: "demo_list_2", userId: "demo_farmer_2", name: "Томаты тепличные", price: 90, quantity: 600, category: "Овощи", createdAtLabel: "1 день назад" },
  { id: "demo_list_3", userId: "demo_farmer_3", name: "Яблоки (Голден)", price: 55, quantity: 3500, category: "Фрукты", createdAtLabel: "3 дня назад" },
];

export const demoChats = [
  {
    id: "demo_chat_1",
    toUserId: "Globus (закуп)",
    text: "Здравствуйте! Интересует картофель 1т, сможете поставить до пятницы?",
    when: "1 час назад",
  },
  {
    id: "demo_chat_2",
    toUserId: "KG Logistics Express",
    text: "Сколько будет стоить доставка 800 кг из Канта в Бишкек?",
    when: "вчера",
  },
  {
    id: "demo_chat_3",
    toUserId: "Ресторан (закуп)",
    text: "Нужны томаты 100 кг, цена и условия?",
    when: "2 дня назад",
  },
];

