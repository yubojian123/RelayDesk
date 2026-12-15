"""Compare four preset implementations using the same local unittest suite."""

import io
import unittest
from unittest.mock import patch

import test_shift
from shift import minutes_between as original
from solution.shift import minutes_between as modulo


def inclusive(start, end):
    delta = original(start, end)
    return delta + 1440 if delta <= 0 else delta


def strict(start, end):
    delta = original(start, end)
    return delta + 1440 if delta < 0 else delta


def main():
    versions = [
        ("Original", original, ["test_cross_midnight"]),
        ("Condition <=", inclusive, ["test_same_time"]),
        ("Modulo 1440", modulo, []),
        ("Condition <", strict, []),
    ]
    print("Night shift | 23:50 -> 00:10 = 20 min | 08:00 -> 08:00 = 0 min\n")
    print(f"{'Version':<18}{'Passed':<10}Failed test")
    print("-" * 48)
    verified = True
    for name, candidate, expected in versions:
        report = io.StringIO()
        suite = unittest.defaultTestLoader.loadTestsFromTestCase(test_shift.ShiftTests)
        with patch.object(test_shift, "minutes_between", candidate):
            result = unittest.TextTestRunner(stream=report, verbosity=2).run(suite)
        failed = [case.id().split(".")[-1] for case, _ in result.failures]
        incomplete = result.errors or result.skipped or result.expectedFailures or result.unexpectedSuccesses
        passed = "ERROR" if incomplete else f"{result.testsRun - len(failed)}/{result.testsRun}"
        print(f"{name:<18}{passed:<10}{', '.join(failed) or '-'}")
        if incomplete or result.testsRun != 3 or failed != expected:
            verified = False
            print(report.getvalue())

    print("\nAll 12 outcomes match expectations." if verified else "\nUnexpected test results.")
    return 0 if verified else 1


if __name__ == "__main__":
    raise SystemExit(main())
