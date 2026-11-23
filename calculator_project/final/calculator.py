import json
import os

DATA_FILE = "expenses.json"

# Strategy: one place for all discounts (was duplicated if/elif in 2 places)
DISCOUNTS = {"student": 0.10, "vip": 0.20}


class StorageError(Exception):
    pass


def add_expense(expenses, title, amount, category):
    # Mitigation R1: validate input
    if not title.strip() or not category.strip():
        raise ValueError("Title and category must not be empty")
    if amount <= 0:
        raise ValueError("Amount must be greater than 0")
    expenses.append({"title": title.strip(), "amount": amount, "category": category.strip()})


def total(expenses):
    return sum(e["amount"] for e in expenses)


def by_category(expenses):
    result = {}
    for e in expenses:
        result[e["category"]] = result.get(e["category"], 0) + e["amount"]
    return result


def get_discount(customer_type):
    return DISCOUNTS.get(customer_type, 0.0)


def total_with_discount(expenses, customer_type):
    return total(expenses) * (1 - get_discount(customer_type))


def load(path=DATA_FILE):
    if not os.path.exists(path):
        return []
    # Mitigation R2: corrupted file gives a clear error instead of a crash
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except json.JSONDecodeError as exc:
        raise StorageError(f"File {path} is corrupted: {exc}") from exc


def save(expenses, path=DATA_FILE):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(expenses, f)


def main():
    try:
        expenses = load()
    except StorageError as exc:
        # Do not continue: saving would overwrite the user's data
        print("Error:", exc)
        return
    while True:
        print("\n1) Add  2) Total  3) By category  4) Discount  5) Exit")
        choice = input("> ")
        if choice == "1":
            try:
                title = input("Title: ")
                amount = float(input("Amount: "))
                category = input("Category: ")
                add_expense(expenses, title, amount, category)
            except ValueError as exc:
                print("Error:", exc)
                continue
            save(expenses)
        elif choice == "2":
            print("Total:", total(expenses))
        elif choice == "3":
            print(by_category(expenses))
        elif choice == "4":
            customer_type = input("student / vip / regular: ")
            print(f"Discount {round(get_discount(customer_type) * 100)}%")
            print("Total:", total_with_discount(expenses, customer_type))
        elif choice == "5":
            break


if __name__ == "__main__":
    main()
