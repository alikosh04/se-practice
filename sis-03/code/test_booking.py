import unittest
from booking import can_book


class BookingTests(unittest.TestCase):
    def test_required_cases(self):
        base = [(600, 660)]
        cases = [
            (660, 720, 540, False, base, True),
            (630, 690, 540, False, base, False),
            (660, 720, 540, True, base, False),
            (720, 840, 540, False, base, True),
            (720, 841, 540, False, base, False),
            (540, 570, 540, False, base, False),
            (720, 660, 540, False, base, False),
            (1380, 1440, 540, False, base, True),
            (1380, 1441, 540, False, base, False),
            (720, 780, 540, False, base + [(700, 760)], False),
        ]
        for start, end, now, blocked, existing, expected in cases:
            with self.subTest(start=start, end=end, blocked=blocked):
                self.assertIs(can_book(start, end, now, blocked, existing), expected)

    def test_zero_length(self):
        self.assertIs(can_book(700, 700, 540, False, []), False)

    def test_negative_start(self):
        self.assertIs(can_book(-1, 60, 0, False, []), False)

    def test_past(self):
        self.assertIs(can_book(500, 530, 540, False, []), False)

    def test_one_minute_future(self):
        self.assertIs(can_book(541, 542, 540, False, []), True)

    def test_blocked_empty(self):
        self.assertIs(can_book(700, 730, 540, True, []), False)

    def test_touches_left_edge(self):
        self.assertIs(can_book(570, 600, 540, False, [(600, 660)]), True)

    def test_inside_booking(self):
        self.assertIs(can_book(620, 640, 540, False, [(600, 660)]), False)

    def test_contains_booking(self):
        self.assertIs(can_book(570, 690, 540, False, [(600, 660)]), False)

    def test_identical(self):
        self.assertIs(can_book(600, 660, 540, False, [(600, 660)]), False)

    def test_overlaps_start(self):
        self.assertIs(can_book(570, 630, 540, False, [(600, 660)]), False)

    def test_gap_between_bookings(self):
        self.assertIs(can_book(660, 720, 540, False, [(600, 660), (720, 780)]), True)

    def test_unsorted_bookings(self):
        self.assertIs(can_book(620, 650, 540, False, [(900, 960), (600, 660)]), False)

    def test_repeated_and_unchanged(self):
        existing = [(900, 960), (600, 660)]
        snapshot = existing[:]
        for _ in range(2):
            self.assertIs(can_book(660, 720, 540, False, existing), True)
            self.assertEqual(existing, snapshot)
        self.assertIs(can_book(630, 690, 540, False, existing), False)
        self.assertEqual(existing, snapshot)

    def test_empty_unchanged(self):
        existing = []
        self.assertIs(can_book(600, 660, 540, False, existing), True)
        self.assertEqual(existing, [])

    def test_non_integer(self):
        self.assertIs(can_book(660.5, 720, 540, False, []), False)


if __name__ == '__main__':
    unittest.main()
