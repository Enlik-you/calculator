from calculator import add_expense, by_category, load, save, total, total_with_discount


def sample():
    expenses = []
    add_expense(expenses, "Coffee", 1000, "food")
    add_expense(expenses, "Bus", 200, "transport")
    add_expense(expenses, "Lunch", 2500, "food")
    return expenses


def test_add():
    expenses = []
    add_expense(expenses, "Coffee", 1000, "food")
    assert len(expenses) == 1


def test_total():
    assert total(sample()) == 3700


def test_by_category():
    assert by_category(sample()) == {"food": 3500, "transport": 200}


def test_student_discount():
    assert total_with_discount(sample(), "student") == 3330


def test_save_and_load(tmp_path):
    path = tmp_path / "data.json"
    save(sample(), path)
    assert total(load(path)) == 3700
