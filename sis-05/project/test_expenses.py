import unittest
from expenses import add_expense, total, category_total


class ExpenseTests(unittest.TestCase):
    def test_add_expense(self):
        entries = []
        add_expense(entries, "food", 1200)
        self.assertEqual(entries, [("food", 1200)])

    def test_R1_negative_amount_rejected(self):
        for amount in (-100, -1, 0):
            with self.subTest(amount=amount):
                entries = [("food", 1200)]
                with self.assertRaises(ValueError):
                    add_expense(entries, "food", amount)
                self.assertEqual(entries, [("food", 1200)])

    def test_R1_noninteger_amount_rejected(self):
        for amount in (True, 1.5, "100", None):
            with self.subTest(amount=amount):
                entries = []
                with self.assertRaises(ValueError):
                    add_expense(entries, "food", amount)
                self.assertEqual(entries, [])

    def test_R1_large_positive_amount(self):
        entries = []
        add_expense(entries, "food", 10 ** 18)
        self.assertEqual(total(entries), 10 ** 18)

    def test_R2_blank_category_rejected(self):
        for category in ("", "   ", "\t\n", None, 42):
            with self.subTest(category=category):
                entries = [("food", 1200)]
                with self.assertRaises(ValueError):
                    add_expense(entries, category, 100)
                self.assertEqual(entries, [("food", 1200)])

    def test_R2_valid_unicode_category(self):
        entries = []
        add_expense(entries, "Азық-түлік", 300)
        self.assertEqual(category_total(entries, "Азық-түлік"), 300)

    def test_R2_category_matching_is_exact(self):
        entries = []
        add_expense(entries, "Food", 100)
        add_expense(entries, "food", 200)
        self.assertEqual(category_total(entries, "food"), 200)
        self.assertEqual(category_total(entries, "unknown"), 0)

    def test_total(self):
        self.assertEqual(total([("food", 1200), ("travel", 800)]), 2000)

    def test_category_total(self):
        self.assertEqual(category_total([("food", 1200), ("travel", 800)], "food"), 1200)


if __name__ == "__main__":
    unittest.main()
