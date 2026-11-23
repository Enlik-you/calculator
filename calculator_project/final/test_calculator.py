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


# ---- new tests for the fixes ----
import pytest

from calculator import StorageError


@pytest.mark.parametrize("amount", [0, -500])
def test_rejects_bad_amount(amount):
    with pytest.raises(ValueError):
        add_expense([], "Coffee", amount, "food")


def test_rejects_empty_title():
    with pytest.raises(ValueError):
        add_expense([], "  ", 100, "food")


def test_corrupted_file(tmp_path):
    path = tmp_path / "data.json"
    path.write_text("{broken")
    with pytest.raises(StorageError):
        load(path)


@pytest.mark.parametrize("kind,expected", [("student", 900), ("vip", 800), ("regular", 1000)])
def test_discounts_unchanged(kind, expected):
    expenses = []
    add_expense(expenses, "Item", 1000, "misc")
    assert total_with_discount(expenses, kind) == pytest.approx(expected)
