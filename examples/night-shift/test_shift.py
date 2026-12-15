import unittest

from shift import minutes_between


class ShiftTests(unittest.TestCase):
    def test_daytime(self):
        self.assertEqual(minutes_between("09:00", "17:30"), 510)

    def test_cross_midnight(self):
        self.assertEqual(minutes_between("23:50", "00:10"), 20)

    def test_same_time(self):
        self.assertEqual(minutes_between("08:00", "08:00"), 0)


if __name__ == "__main__":
    unittest.main()
