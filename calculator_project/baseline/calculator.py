import json
import os

DATA_FILE = "expenses.json"


def add_expense(expenses, title, amount, category):
    expenses.append({"title": title, "amount": amount, "category": category})


def total(expenses):
    return sum(e["amount"] for e in expenses)


def by_category(expenses):
    result = {}
    for e in expenses:
        result[e["category"]] = result.get(e["category"], 0) + e["amount"]
    return result


def total_with_discount(expenses, customer_type):
    t = total(expenses)
    if customer_type == "student":
        return t * 0.9
    elif customer_type == "vip":
        return t * 0.8
    else:
        return t


def load(path=DATA_FILE):
    if not os.path.exists(path):
        return []
    with open(path) as f:
        return json.load(f)


def save(expenses, path=DATA_FILE):
    with open(path, "w") as f:
        json.dump(expenses, f)


def main():
    expenses = load()
    while True:
        print("\n1) Add  2) Total  3) By category  4) Discount  5) Exit")
        choice = input("> ")
        if choice == "1":
            title = input("Title: ")
            amount = float(input("Amount: "))
            category = input("Category: ")
            add_expense(expenses, title, amount, category)
            save(expenses)
        elif choice == "2":
            print("Total:", total(expenses))
        elif choice == "3":
            print(by_category(expenses))
        elif choice == "4":
            customer_type = input("student / vip / regular: ")
            if customer_type == "student":
                print("Discount 10%")
            elif customer_type == "vip":
                print("Discount 20%")
            else:
                print("Discount 0%")
            print("Total:", total_with_discount(expenses, customer_type))
        elif choice == "5":
            break


if __name__ == "__main__":
    main()
