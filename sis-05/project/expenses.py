"""Tiny expense tracker using integer cents."""


def add_expense(entries, category, cents):
    if type(cents) is not int:
        raise ValueError("amount must be integer cents")
    if cents <= 0:
        raise ValueError("amount must be positive")
    if not isinstance(category, str) or not category.strip():
        raise ValueError("category must be nonblank text")
    entries.append((category, cents))


def total(entries):
    return sum(cents for _, cents in entries)


def category_total(entries, category):
    return sum(cents for name, cents in entries if name == category)


def main():
    entries = []
    add_expense(entries, "food", 1200)
    add_expense(entries, "travel", 800)
    print(f"Total: {total(entries)} cents")
    print(f"Food: {category_total(entries, 'food')} cents")


if __name__ == "__main__":
    main()
