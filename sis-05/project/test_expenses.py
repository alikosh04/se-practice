import unittest
from expenses import add_expense, total, category_total


class ExpenseTests(unittest.TestCase):
    def test_add_expense(self):
        entries = []
        add_expense(entries, "food", 1200)
        self.assertEqual(entries, [("food", 1200)])

    def test_total(self):
        self.assertEqual(total([("food", 1200), ("travel", 800)]), 2000)

    def test_category_total(self):
        self.assertEqual(category_total([("food", 1200), ("travel", 800)], "food"), 1200)


if __name__ == "__main__":
    unittest.main()
