'use strict';

const shoppingList = [
  {
    name: 'milk',
    quantity: 2,
    price: 30,
    isBought: true
  },
  {
    name: 'butter',
    quantity: 3,
    price: 90,
    isBought: false
  },

  {
    name: 'sausage',
    quantity: 1,
    price: 120,
    isBought: true
  },
  {
    name: 'bread',
    quantity: 5,
    price: 35,
    isBought: false
  }
];

/*
1.Створи масив «Список покупок». Кожен елемент масиву є об'єктом, який містить назву продукту, кількість і куплений він чи ні, ціну за одиницю товару, сума. Написати кілька функцій для роботи з таким масивом:
Виводити весь список на екран таким чином, щоб спочатку йшли продукти, що ще не придбані, а потім - ті, що вже придбали.
Покупка продукту. Функція приймає назву продукту і відзначає його як придбаний.
*/

const showShoppigList = (arr) => {
  return [...arr].sort((a, b) => a.isBought - b.isBought);
};

const buyProduct = (arr, productName) => {
  return arr.map((item) =>
    item.name === productName ? { ...item, isBought: true } : item
  );
};

// console.log(showShoppigList(shoppingList));
// console.log(buyProduct(shoppingList, 'butter'));
// console.log(shoppingList);

/*
2.Видалення продукту зі списку (видалення повинно проводитися шляхом створення нового масиву, в якому продукт, що ми шукаємо, буде відсутнім)
Додавання покупки в список. Враховуй, що при додаванні покупки з уже існуючим в списку продуктом, необхідно збільшувати кількість в існуючій покупці, а не додавати нову. При цьому також повинна змінитися сума, наприклад, якщо ціна за одиницю 12, а кількості товарів стало 2, то сума буде 24.
 */

const deleteProduct = (arr, product) => {
  return arr.filter((item) => item.name !== product.name);
};
const milk = {
  name: 'milk',
  quantity: 1,
  price: 30
};
// console.log(deleteProduct(shoppingList, milk))

const addProduct = (arr, product) => {
  return arr.some((item) => item.name === product.name)
    ? arr.map((item) =>
        item.name === product.name
          ? { ...item, quantity: item.quantity + product.quantity }
          : item
      )
    : [
        ...arr,
        {
          name: product.name,
          quantity: product.quantity,
          price: product.price,
          isBought: false
        }
      ];
};
const meat = {
  name: 'meat',
  quantity: 2,
  price: 200
};
// console.log(addProduct(shoppingList, milk));

/* 
3.Підрахунок суми всіх продуктів (враховуючи кількість кожного) в списку.
Підрахунок суми всіх (не) придбаних продуктів.
Показання продуктів в залежності від суми, (від більшого до меншого / від меншого до більшого, в залежності від параметра функції, який вона приймає)
*/

const countTotalPrice = (arr, bought = true) => {
  return arr
    .filter((item) => item.isBought === bought)
    .reduce((acc, item) => acc + item.price * item.quantity, 0);
};
console.log(countTotalPrice(shoppingList));

// --------------------------------------------

let arrFoods_2 = [
  {
    name: 'bread',
    amount: 2,
    isBought: false
  },
  {
    name: 'milk',
    amount: 3,
    isBought: true
  },
  {
    name: 'beer',
    amount: 2,
    isBought: false
  }
];

const btnAddFood = document.getElementById('btn_amount');
const blockAmount = document.getElementById('amount');
const nameFood = document.getElementById('name-food');
const amountFood = document.getElementById('amount-food');
const boughtStatus = document.getElementById('bought-food');

function checkAmountFood() {
  let nameFoodValue = nameFood.value;
  let amountFoodValue = amountFood.value;
  let boughtStatus = false;

  arrFoods_2.push({
    name: nameFoodValue,
    amount: amountFoodValue,
    isBought: boughtStatus
  });

  blockAmount.innerHTML = '';
  
  for (let title of arrFoods_2) {
    blockAmount.insertAdjacentHTML(
      'beforeEnd',
      `<p>${title.name}: ${title.amount} <input type='checkbox'></p>`
    );

    // let inputBoughtStatus = document.createElement('input');
    // console.log(inputBoughtStatus);
  }

  nameFood.value = '';
  amountFood.value = '';
}

btnAddFood.addEventListener('click', checkAmountFood);

// ---------------------- ДЗ -----------------------------
// При натискані на кнопку , поля інпутів повинні очищатися від тексту.
