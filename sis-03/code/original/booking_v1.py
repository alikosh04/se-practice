def can_book(start, end, now, blocked, existing):
    if type(start) is not int or type(end) is not int:
        return False
    if not 0 <= start < end <= 1440:
        return False
    if start <= now or end - start > 120:
        return False
    if blocked:
        return False
    return all(end <= left or start >= right for left, right in existing)
