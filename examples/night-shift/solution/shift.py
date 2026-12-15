def minutes_between(start: str, end: str) -> int:
    start_h, start_m = map(int, start.split(":"))
    end_h, end_m = map(int, end.split(":"))
    start_minutes = start_h * 60 + start_m
    end_minutes = end_h * 60 + end_m
    return (end_minutes - start_minutes) % 1440
