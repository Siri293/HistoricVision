current_monument = None


def set_current_monument(name: str):
    global current_monument
    current_monument = name


def get_current_monument():
    return current_monument