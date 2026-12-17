"use strict";

document.addEventListener("DOMContentLoaded", function () {
    let btn = document.getElementById("calc"),
        product = document.getElementById("product"),
        quantity = document.getElementById("quantity"),
        result = document.getElementById("result");

    btn.addEventListener("click", function () {
        let text = quantity.value,
            reg = /^[0-9]+$/;

        if (!reg.test(text)) {
            result.textContent = "Ошибка: введите только целое положительное число!";
            return;
        }

        let count = parseInt(text, 10),
            price = parseInt(product.value, 10),
            total = price * count;

        result.textContent = "Стоимость заказа: " + total + " руб.";
    });
});